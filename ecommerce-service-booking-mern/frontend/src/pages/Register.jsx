import { useState } from "react";
import toast from "react-hot-toast";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: ""
  });

  if (user) return <Navigate to="/" replace />;

  async function submit(e) {
    e.preventDefault();
    try {
      await register(form);
      toast.success("Account created");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>Create Account</h1>
        <label>Name<input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required /></label>
        <label>Email<input type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required /></label>
        <label>Password<input type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} required /></label>
        <label>Phone<input value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} /></label>
        <label>Address<textarea value={form.address} onChange={(e)=>setForm({...form,address:e.target.value})} /></label>
        <button className="primary-btn">Register</button>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}
