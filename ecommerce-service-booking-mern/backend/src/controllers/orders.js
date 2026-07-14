import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";

export async function createOrder(req, res) {
  const { items, shippingAddress, paymentMethod } = req.body;

  if (!items?.length) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const orderItems = [];
  let subtotal = 0;

  for (const item of items) {
    const product = await Product.findById(item.product);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock < item.quantity) {
      return res.status(400).json({
        message: `Insufficient stock for ${product.name}`
      });
    }

    const price = product.discountPrice > 0
      ? product.discountPrice
      : product.price;

    orderItems.push({
      product: product._id,
      name: product.name,
      price,
      quantity: item.quantity
    });

    subtotal += price * item.quantity;
  }

  const shippingFee = subtotal >= 2000 ? 0 : 99;
  const totalAmount = subtotal + shippingFee;

  const order = await Order.create({
    orderNumber: `ORD-${Date.now().toString().slice(-8)}`,
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    subtotal,
    shippingFee,
    totalAmount,
    paymentMethod
  });

  for (const item of orderItems) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.quantity }
    });
  }

  res.status(201).json(order);
}

export async function myOrders(req, res) {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 });
  res.json(orders);
}

export async function listOrders(req, res) {
  const orders = await Order.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });
  res.json(orders);
}

export async function updateOrderStatus(req, res) {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(order);
}
