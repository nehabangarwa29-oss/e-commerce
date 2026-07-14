import { useState } from "react";
import toast from "react-hot-toast";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "user@shopease.com",
    password: "User@123"
  });

  if (user) return <Navigate to="/" replace />;

  async function submit(e) {
    e.preventDefault();
    try {
      await login(form);
      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>Login</h1>
        <p>Access your cart, bookings and orders.</p>
        <label>Email<input type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} /></label>
        <label>Password<input type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} /></label>
        <button className="primary-btn">Login</button>
        <p>New user? <Link to="/register">Create account</Link></p>
      </form>
    </section>
  );
}
