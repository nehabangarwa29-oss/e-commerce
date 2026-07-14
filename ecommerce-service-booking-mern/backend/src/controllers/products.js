import { Product } from "../models/Product.js";

export async function listProducts(req, res) {
  const { search = "", category = "", featured = "" } = req.query;

  const query = {
    isActive: true,
    ...(category && { category }),
    ...(featured === "true" && { isFeatured: true }),
    ...(search && {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } }
      ]
    })
  };

  res.json(await Product.find(query).sort({ createdAt: -1 }));
}

export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json(product);
}

export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(product);
}

export async function deleteProduct(req, res) {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
}
