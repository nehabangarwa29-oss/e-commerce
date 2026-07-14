import { LogOut, Menu, ShoppingCart, Store, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { items } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <Store size={22} />
        ShopEase
      </Link>

      <button className="menu-btn" onClick={() => setOpen(true)}>
        <Menu size={21} />
      </button>

      <nav className={open ? "open" : ""}>
        <button className="close-btn" onClick={() => setOpen(false)}>
          <X size={20} />
        </button>

        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/products" onClick={() => setOpen(false)}>Products</NavLink>
        <NavLink to="/services" onClick={() => setOpen(false)}>Services</NavLink>

        {user && <NavLink to="/account" onClick={() => setOpen(false)}>My Account</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>}

        <NavLink to="/cart" className="cart-link" onClick={() => setOpen(false)}>
          <ShoppingCart size={18} />
          Cart ({items.length})
        </NavLink>

        {!user ? (
          <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
        ) : (
          <button className="logout-btn" onClick={logout}>
            <LogOut size={17} /> Logout
          </button>
        )}
      </nav>
    </header>
  );
}
