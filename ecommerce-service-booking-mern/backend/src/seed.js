import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./config/db.js";
import { User } from "./models/User.js";
import { Product } from "./models/Product.js";
import { Service } from "./models/Service.js";
import { Order } from "./models/Order.js";
import { Booking } from "./models/Booking.js";

await connectDB();

await Promise.all([
  Order.deleteMany({}),
  Booking.deleteMany({}),
  Product.deleteMany({}),
  Service.deleteMany({}),
  User.deleteMany({})
]);

await User.create([
  {
    name: "Shop Admin",
    email: "admin@shopease.com",
    password: "Admin@123",
    role: "admin"
  },
  {
    name: "Demo User",
    email: "user@shopease.com",
    password: "User@123",
    role: "user",
    phone: "9876543210",
    address: "Jaipur, Rajasthan"
  }
]);

await Product.create([
  {
    name: "Wireless Headphones",
    slug: "wireless-headphones",
    description: "Comfortable over-ear headphones with deep bass.",
    category: "Electronics",
    price: 2999,
    discountPrice: 2499,
    stock: 20,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    name: "Smart Watch",
    slug: "smart-watch",
    description: "Fitness tracking smart watch with notifications.",
    category: "Electronics",
    price: 4999,
    discountPrice: 3999,
    stock: 15,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    name: "Office Chair",
    slug: "office-chair",
    description: "Ergonomic office chair with lumbar support.",
    category: "Furniture",
    price: 8999,
    stock: 8,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80"
  }
]);

await Service.create([
  {
    name: "Home Cleaning",
    slug: "home-cleaning",
    description: "Professional home cleaning service.",
    category: "Cleaning",
    price: 1499,
    durationMinutes: 180,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    name: "AC Repair",
    slug: "ac-repair",
    description: "Inspection and repair service for air conditioners.",
    category: "Repair",
    price: 799,
    durationMinutes: 90,
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    name: "Salon at Home",
    slug: "salon-at-home",
    description: "Professional beauty and grooming service at home.",
    category: "Beauty",
    price: 1199,
    durationMinutes: 120,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
  }
]);

console.log("ShopEase demo data seeded successfully.");
console.log("Admin: admin@shopease.com / Admin@123");
console.log("User: user@shopease.com / User@123");
process.exit(0);
