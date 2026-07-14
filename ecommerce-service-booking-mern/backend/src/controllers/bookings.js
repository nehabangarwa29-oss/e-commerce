import { Booking } from "../models/Booking.js";
import { Service } from "../models/Service.js";

export async function createBooking(req, res) {
  const {
    service: serviceId,
    customerName,
    phone,
    address,
    bookingDate,
    timeSlot,
    paymentMethod,
    note
  } = req.body;

  const service = await Service.findById(serviceId);
  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  const booking = await Booking.create({
    bookingNumber: `BKG-${Date.now().toString().slice(-8)}`,
    user: req.user._id,
    service: service._id,
    customerName,
    phone,
    address,
    bookingDate,
    timeSlot,
    amount: service.price,
    paymentMethod,
    note
  });

  await booking.populate("service", "name price durationMinutes");
  res.status(201).json(booking);
}

export async function myBookings(req, res) {
  const bookings = await Booking.find({ user: req.user._id })
    .populate("service", "name price durationMinutes")
    .sort({ createdAt: -1 });
  res.json(bookings);
}

export async function listBookings(req, res) {
  const bookings = await Booking.find()
    .populate("user", "name email")
    .populate("service", "name price")
    .sort({ createdAt: -1 });
  res.json(bookings);
}

export async function updateBookingStatus(req, res) {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(booking);
}
