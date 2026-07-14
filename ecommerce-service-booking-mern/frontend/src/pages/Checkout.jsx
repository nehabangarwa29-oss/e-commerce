import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { user } = useAuth();
  const { items, clear, total } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: "",
    pincode: "",
    paymentMethod: "Cash on Delivery"
  });

  async function submit(e) {
    e.preventDefault();

    try {
      await api.post("/orders", {
        items: items.map((item) => ({
          product: item.product._id,
          quantity: item.quantity
        })),
        shippingAddress: {
          name: form.name,
          phone: form.phone,
          address: form.address,
          city: form.city,
          pincode: form.pincode
        },
        paymentMethod: form.paymentMethod
      });

      clear();
      toast.success("Order placed successfully");
      navigate("/account");
    } catch (error) {
      toast.error(error.response?.data?.message || "Order failed");
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card checkout-card" onSubmit={submit}>
        <h1>Checkout</h1>
        <label>Name<input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required /></label>
        <label>Phone<input value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} required /></label>
        <label>Address<textarea value={form.address} onChange={(e)=>setForm({...form,address:e.target.value})} required /></label>
        <div className="form-grid">
          <label>City<input value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})} required /></label>
          <label>Pincode<input value={form.pincode} onChange={(e)=>setForm({...form,pincode:e.target.value})} required /></label>
        </div>
        <label>Payment Method
          <select value={form.paymentMethod} onChange={(e)=>setForm({...form,paymentMethod:e.target.value})}>
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Card</option>
          </select>
        </label>
        <div className="checkout-total">Payable: ₹{total + (total >= 2000 ? 0 : 99)}</div>
        <button className="primary-btn">Place Order</button>
      </form>
    </section>
  );
}
