import { ArrowRight, BadgeCheck, Truck, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ProductCard from "../components/ProductCard";
import ServiceCard from "../components/ServiceCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/products", { params: { featured: true } }),
      api.get("/services", { params: { featured: true } })
    ]).then(([p, s]) => {
      setProducts(p.data);
      setServices(s.data);
    });
  }, []);

  return (
    <>
      <section className="hero">
        <div>
          <span>SHOP PRODUCTS. BOOK SERVICES.</span>
          <h1>Everything you need, delivered or booked from one place.</h1>
          <p>
            A complete shopping and service-booking experience with secure
            accounts, cart, orders and admin management.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="primary-link">
              Shop products <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="secondary-link">
              Book services
            </Link>
          </div>
        </div>
      </section>

      <section className="benefits">
        <div><Truck /><strong>Fast Delivery</strong><span>Across supported locations</span></div>
        <div><BadgeCheck /><strong>Secure Orders</strong><span>Protected user accounts</span></div>
        <div><Wrench /><strong>Trusted Services</strong><span>Easy online booking</span></div>
      </section>

      <section className="section">
        <div className="section-head">
          <div><span>Featured collection</span><h2>Popular Products</h2></div>
          <Link to="/products">View all</Link>
        </div>
        <div className="card-grid">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div><span>Book professionals</span><h2>Popular Services</h2></div>
          <Link to="/services">View all</Link>
        </div>
        <div className="card-grid">
          {services.map((s) => <ServiceCard key={s._id} service={s} />)}
        </div>
      </section>
    </>
  );
}
