import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, update, remove, total } = useCart();

  return (
    <section className="section page-section">
      <div className="page-title">
        <div><span>Your shopping bag</span><h1>Cart</h1></div>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <Link to="/products" className="primary-link">Browse products</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => {
              const price = item.product.discountPrice > 0
                ? item.product.discountPrice
                : item.product.price;

              return (
                <article className="cart-item" key={item.product._id}>
                  <img src={item.product.image} alt={item.product.name} />
                  <div className="cart-info">
                    <h3>{item.product.name}</h3>
                    <span>₹{price}</span>
                    <div className="qty">
                      <button onClick={() => update(item.product._id, item.quantity - 1)}><Minus size={15} /></button>
                      <strong>{item.quantity}</strong>
                      <button onClick={() => update(item.product._id, item.quantity + 1)}><Plus size={15} /></button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => remove(item.product._id)}>
                    <Trash2 size={18} />
                  </button>
                </article>
              );
            })}
          </div>

          <aside className="summary">
            <h2>Order Summary</h2>
            <div><span>Subtotal</span><strong>₹{total}</strong></div>
            <div><span>Shipping</span><strong>{total >= 2000 ? "Free" : "₹99"}</strong></div>
            <div className="grand"><span>Total</span><strong>₹{total + (total >= 2000 ? 0 : 99)}</strong></div>
            <Link to="/checkout" className="primary-link full">Proceed to Checkout</Link>
          </aside>
        </div>
      )}
    </section>
  );
}
