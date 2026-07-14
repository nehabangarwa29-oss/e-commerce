import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api";
import ServiceCard from "../components/ServiceCard";

export default function Services() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      api.get("/services", { params: search ? { search } : {} })
        .then(({ data }) => setServices(data));
    }, 250);

    return () => clearTimeout(t);
  }, [search]);

  return (
    <section className="section page-section">
      <div className="page-title">
        <div><span>Service listing</span><h1>Book Services</h1></div>
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card-grid">
        {services.map((s) => <ServiceCard key={s._id} service={s} />)}
      </div>
    </section>
  );
}
