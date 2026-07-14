import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Account() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/orders/my"),
      api.get("/bookings/my")
    ]).then(([o, b]) => {
      setOrders(o.data);
      setBookings(b.data);
    });
  }, []);

  return (
    <section className="section page-section">
      <div className="page-title">
        <div><span>Welcome, {user?.name}</span><h1>My Account</h1></div>
      </div>

      <div className="account-grid">
        <section className="account-panel">
          <h2>My Orders</h2>
          {orders.length === 0 && <p>No orders yet.</p>}
          {orders.map((order) => (
            <article className="record-card" key={order._id}>
              <div><strong>{order.orderNumber}</strong><span>{new Date(order.createdAt).toLocaleDateString()}</span></div>
              <div><span>{order.items.length} items</span><strong>₹{order.totalAmount}</strong></div>
              <span className={`status status-${order.orderStatus}`}>{order.orderStatus}</span>
            </article>
          ))}
        </section>

        <section className="account-panel">
          <h2>My Bookings</h2>
          {bookings.length === 0 && <p>No service bookings yet.</p>}
          {bookings.map((booking) => (
            <article className="record-card" key={booking._id}>
              <div><strong>{booking.service?.name}</strong><span>{booking.bookingNumber}</span></div>
              <div><span>{new Date(booking.bookingDate).toLocaleDateString()}</span><strong>₹{booking.amount}</strong></div>
              <span className={`status status-${booking.bookingStatus}`}>{booking.bookingStatus}</span>
            </article>
          ))}
        </section>
      </div>
    </section>
  );
}
