import { createContext, useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("shopease_cart");
    return saved ? JSON.parse(saved) : [];
  });

  function persist(next) {
    setItems(next);
    localStorage.setItem("shopease_cart", JSON.stringify(next));
  }

  function add(product) {
    const existing = items.find((item) => item.product._id === product._id);

    const next = existing
      ? items.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [...items, { product, quantity: 1 }];

    persist(next);
    toast.success("Added to cart");
  }

  function update(productId, quantity) {
    persist(
      items
        .map((item) =>
          item.product._id === productId
            ? { ...item, quantity: Math.max(1, quantity) }
            : item
        )
    );
  }

  function remove(productId) {
    persist(items.filter((item) => item.product._id !== productId));
  }

  function clear() {
    persist([]);
  }

  const total = useMemo(
    () =>
      items.reduce((sum, item) => {
        const price = item.product.discountPrice > 0
          ? item.product.discountPrice
          : item.product.price;
        return sum + price * item.quantity;
      }, 0),
    [items]
  );

  return (
    <CartContext.Provider value={{ items, add, update, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
