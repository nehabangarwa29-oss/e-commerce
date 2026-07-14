import { User } from "../models/User.js";
import { Product } from "../models/Product.js";
import { Service } from "../models/Service.js";
import { Order } from "../models/Order.js";
import { Booking } from "../models/Booking.js";

export async function stats(req, res) {
  const [
    totalUsers,
    totalProducts,
    totalServices,
    totalOrders,
    totalBookings,
    revenueResult,
    recentOrders
  ] = await Promise.all([
    User.countDocuments({ role: "user" }),
    Product.countDocuments(),
    Service.countDocuments(),
    Order.countDocuments(),
    Booking.countDocuments(),
    Order.aggregate([
      { $match: { orderStatus: { $ne: "cancelled" } } },
      { $group: { _id: null, revenue: { $sum: "$totalAmount" } } }
    ]),
    Order.find()
      .populate("user", "name")
      .sort({ createdAt: -1 })
      .limit(5)
  ]);

  res.json({
    totalUsers,
    totalProducts,
    totalServices,
    totalOrders,
    totalBookings,
    revenue: revenueResult[0]?.revenue || 0,
    recentOrders
  });
}
