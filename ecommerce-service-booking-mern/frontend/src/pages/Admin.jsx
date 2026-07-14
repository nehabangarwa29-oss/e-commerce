import { Boxes, CalendarCheck, IndianRupee, PackageCheck, Plus, Users } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../api";
import Modal from "../components/Modal";

const productEmpty = {
  name: "",
  slug: "",
  description: "",
  category: "",
  price: "",
  discountPrice: 0,
  stock: "",
  image: "",
  isFeatured: false
};

const serviceEmpty = {
  name: "",
  slug: "",
  description: "",
  category: "",
  price: "",
  durationMinutes: 60,
  image: "",
  isFeatured: false
};

export default function Admin() {
  const [tab, setTab] = useState("dashboard");
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [orders, setOrders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(productEmpty);

  async function load() {
    const [s, p, sv, o, b] = await Promise.all([
      api.get("/admin/stats"),
      api.get("/products"),
      api.get("/services"),
      api.get("/orders"),
      api.get("/bookings")
    ]);

    setStats(s.data);
    setProducts(p.data);
    setServices(sv.data);
    setOrders(o.data);
    setBookings(b.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function saveProduct(e) {
    e.preventDefault();
    await api.post("/products", form);
    toast.success("Product created");
    setModal(null);
    load();
  }

  async function saveService(e) {
    e.preventDefault();
    await api.post("/services", form);
    toast.success("Service created");
    setModal(null);
    load();
  }

  async function deleteProduct(id) {
    await api.delete(`/products/${id}`);
    toast.success("Product deleted");
    load();
  }

  async function deleteService(id) {
    await api.delete(`/services/${id}`);
    toast.success("Service deleted");
    load();
  }

  async function updateOrder(id, orderStatus) {
    await api.patch(`/orders/${id}/status`, { orderStatus });
    toast.success("Order updated");
    load();
  }

  async function updateBooking(id, bookingStatus) {
    await api.patch(`/bookings/${id}/status`, { bookingStatus });
    toast.success("Booking updated");
    load();
  }

  if (!stats) return <div className="loader">Loading admin panel...</div>;

  const cards = [
    ["Users", stats.totalUsers, Users],
    ["Products", stats.totalProducts, Boxes],
    ["Services", stats.totalServices, CalendarCheck],
    ["Orders", stats.totalOrders, PackageCheck],
    ["Revenue", `₹${stats.revenue.toLocaleString()}`, IndianRupee]
  ];

  return (
    <section className="section page-section">
      <div className="page-title">
        <div><span>Management console</span><h1>Admin Panel</h1></div>
      </div>

      <div className="admin-tabs">
        {["dashboard", "products", "services", "orders", "bookings"].map((name) => (
          <button key={name} className={tab === name ? "active" : ""} onClick={() => setTab(name)}>
            {name}
          </button>
        ))}
      </div>

      {tab === "dashboard" && (
        <div className="stats-grid">
          {cards.map(([label, value, Icon]) => (
            <article className="stat-card" key={label}>
              <div className="stat-icon"><Icon size={21} /></div>
              <div><span>{label}</span><strong>{value}</strong></div>
            </article>
          ))}
        </div>
      )}

      {tab === "products" && (
        <>
          <button className="primary-btn compact" onClick={() => { setForm(productEmpty); setModal("product"); }}>
            <Plus size={18} /> Add Product
          </button>
          <div className="admin-list">
            {products.map((p) => (
              <article key={p._id}>
                <div><strong>{p.name}</strong><span>{p.category} • Stock {p.stock}</span></div>
                <strong>₹{p.discountPrice || p.price}</strong>
                <button className="danger-btn" onClick={() => deleteProduct(p._id)}>Delete</button>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === "services" && (
        <>
          <button className="primary-btn compact" onClick={() => { setForm(serviceEmpty); setModal("service"); }}>
            <Plus size={18} /> Add Service
          </button>
          <div className="admin-list">
            {services.map((s) => (
              <article key={s._id}>
                <div><strong>{s.name}</strong><span>{s.category} • {s.durationMinutes} min</span></div>
                <strong>₹{s.price}</strong>
                <button className="danger-btn" onClick={() => deleteService(s._id)}>Delete</button>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === "orders" && (
        <div className="admin-list">
          {orders.map((o) => (
            <article key={o._id}>
              <div><strong>{o.orderNumber}</strong><span>{o.user?.name} • ₹{o.totalAmount}</span></div>
              <select value={o.orderStatus} onChange={(e) => updateOrder(o._id, e.target.value)}>
                <option value="placed">Placed</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </article>
          ))}
        </div>
      )}

      {tab === "bookings" && (
        <div className="admin-list">
          {bookings.map((b) => (
            <article key={b._id}>
              <div><strong>{b.bookingNumber}</strong><span>{b.user?.name} • {b.service?.name}</span></div>
              <select value={b.bookingStatus} onChange={(e) => updateBooking(b._id, e.target.value)}>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </article>
          ))}
        </div>
      )}

      {modal === "product" && (
        <Modal title="Add Product" onClose={() => setModal(null)}>
          <form className="modal-form" onSubmit={saveProduct}>
            <div className="form-grid">
              <label>Name<input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required /></label>
              <label>Slug<input value={form.slug} onChange={(e)=>setForm({...form,slug:e.target.value})} required /></label>
            </div>
            <div className="form-grid">
              <label>Category<input value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} required /></label>
              <label>Stock<input type="number" value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} required /></label>
            </div>
            <div className="form-grid">
              <label>Price<input type="number" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} required /></label>
              <label>Discount Price<input type="number" value={form.discountPrice} onChange={(e)=>setForm({...form,discountPrice:e.target.value})} /></label>
            </div>
            <label>Image URL<input value={form.image} onChange={(e)=>setForm({...form,image:e.target.value})} /></label>
            <label>Description<textarea value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></label>
            <button className="primary-btn">Create Product</button>
          </form>
        </Modal>
      )}

      {modal === "service" && (
        <Modal title="Add Service" onClose={() => setModal(null)}>
          <form className="modal-form" onSubmit={saveService}>
            <div className="form-grid">
              <label>Name<input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required /></label>
              <label>Slug<input value={form.slug} onChange={(e)=>setForm({...form,slug:e.target.value})} required /></label>
            </div>
            <div className="form-grid">
              <label>Category<input value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} required /></label>
              <label>Duration<input type="number" value={form.durationMinutes} onChange={(e)=>setForm({...form,durationMinutes:e.target.value})} required /></label>
            </div>
            <label>Price<input type="number" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} required /></label>
            <label>Image URL<input value={form.image} onChange={(e)=>setForm({...form,image:e.target.value})} /></label>
            <label>Description<textarea value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></label>
            <button className="primary-btn">Create Service</button>
          </form>
        </Modal>
      )}
    </section>
  );
}
