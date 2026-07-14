import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

function token(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

export async function register(req, res) {
  const { name, email, password, phone, address } = req.body;

  const exists = await User.findOne({ email: email?.toLowerCase() });
  if (exists) return res.status(409).json({ message: "Email already registered" });

  const user = await User.create({ name, email, password, phone, address });

  res.status(201).json({
    token: token(user._id),
    user: user.safe()
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email?.toLowerCase() }).select("+password");

  if (!user || !(await user.comparePassword(password || ""))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({
    token: token(user._id),
    user: user.safe()
  });
}

export function me(req, res) {
  res.json({ user: req.user.safe() });
}
