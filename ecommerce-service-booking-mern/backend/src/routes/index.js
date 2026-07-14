import { Router } from "express";
import { login, me, register } from "../controllers/auth.js";
import * as products from "../controllers/products.js";
import * as services from "../controllers/services.js";
import * as orders from "../controllers/orders.js";
import * as bookings from "../controllers/bookings.js";
import { stats } from "../controllers/admin.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();

router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/auth/me", protect, me);

router.get("/products", products.listProducts);
router.post("/products", protect, adminOnly, products.createProduct);
router.patch("/products/:id", protect, adminOnly, products.updateProduct);
router.delete("/products/:id", protect, adminOnly, products.deleteProduct);

router.get("/services", services.listServices);
router.post("/services", protect, adminOnly, services.createService);
router.patch("/services/:id", protect, adminOnly, services.updateService);
router.delete("/services/:id", protect, adminOnly, services.deleteService);

router.post("/orders", protect, orders.createOrder);
router.get("/orders/my", protect, orders.myOrders);
router.get("/orders", protect, adminOnly, orders.listOrders);
router.patch("/orders/:id/status", protect, adminOnly, orders.updateOrderStatus);

router.post("/bookings", protect, bookings.createBooking);
router.get("/bookings/my", protect, bookings.myBookings);
router.get("/bookings", protect, adminOnly, bookings.listBookings);
router.patch("/bookings/:id/status", protect, adminOnly, bookings.updateBookingStatus);

router.get("/admin/stats", protect, adminOnly, stats);

export default router;
