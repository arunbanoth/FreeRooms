import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/authService";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "tenant",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await registerUser(form);
      setMessage("Registration successful! You can now login.");
      // optional: clear form
      // setForm({ name: "", email: "", password: "", phone: "", role: "tenant" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Error registering user");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-title">Register</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="auth-input"
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="auth-input"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <input
            className="auth-input"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <select
            className="auth-select"
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="tenant">Tenant</option>
            <option value="owner">Owner</option>
          </select>

          <button type="submit" className="auth-button">
            Register
          </button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <div className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
}
