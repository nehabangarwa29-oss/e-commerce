import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../api";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      api.get("/products", { params: search ? { search } : {} })
        .then(({ data }) => setProducts(data));
    }, 250);

    return () => clearTimeout(t);
  }, [search]);

  return (
    <section className="section page-section">
      <div className="page-title">
        <div><span>Product listing</span><h1>Shop Products</h1></div>
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card-grid">
        {products.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>
    </section>
  );
}
