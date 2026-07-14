import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;

  return (
    <article className="product-card">
      <img src={product.image || "https://via.placeholder.com/600x400"} alt={product.name} />
      <div className="card-body">
        <span className="tag">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="price-row">
          <div>
            <strong>₹{price}</strong>
            {product.discountPrice > 0 && <del>₹{product.price}</del>}
          </div>
          <button onClick={() => add(product)} disabled={product.stock <= 0}>
            <ShoppingCart size={17} />
            {product.stock > 0 ? "Add" : "Out of stock"}
          </button>
        </div>
      </div>
    </article>
  );
}
