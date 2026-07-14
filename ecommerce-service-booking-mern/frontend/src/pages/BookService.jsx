import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

export default function BookService() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [form, setForm] = useState({
    customerName: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
    bookingDate: "",
    timeSlot: "10:00 AM - 12:00 PM",
    paymentMethod: "Cash",
    note: ""
  });

  useEffect(() => {
    api.get("/services").then(({ data }) => {
      setService(data.find((item) => item._id === id));
    });
  }, [id]);

  async function submit(e) {
    e.preventDefault();

    try {
      await api.post("/bookings", {
        ...form,
        service: id
      });

      toast.success("Service booked successfully");
      navigate("/account");
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    }
  }

  if (!service) return <div className="loader">Loading service...</div>;

  return (
    <section className="auth-page">
      <form className="auth-card checkout-card" onSubmit={submit}>
        <h1>Book {service.name}</h1>
        <p>Amount: ₹{service.price} • Duration: {service.durationMinutes} minutes</p>
        <label>Name<input value={form.customerName} onChange={(e)=>setForm({...form,customerName:e.target.value})} required /></label>
        <label>Phone<input value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} required /></label>
        <label>Address<textarea value={form.address} onChange={(e)=>setForm({...form,address:e.target.value})} required /></label>
        <div className="form-grid">
          <label>Date<input type="date" value={form.bookingDate} onChange={(e)=>setForm({...form,bookingDate:e.target.value})} required /></label>
          <label>Time Slot
            <select value={form.timeSlot} onChange={(e)=>setForm({...form,timeSlot:e.target.value})}>
              <option>10:00 AM - 12:00 PM</option>
              <option>12:00 PM - 02:00 PM</option>
              <option>03:00 PM - 05:00 PM</option>
              <option>05:00 PM - 07:00 PM</option>
            </select>
          </label>
        </div>
        <label>Payment Method
          <select value={form.paymentMethod} onChange={(e)=>setForm({...form,paymentMethod:e.target.value})}>
            <option>Cash</option>
            <option>UPI</option>
            <option>Card</option>
          </select>
        </label>
        <label>Note<textarea value={form.note} onChange={(e)=>setForm({...form,note:e.target.value})} /></label>
        <button className="primary-btn">Confirm Booking</button>
      </form>
    </section>
  );
}
