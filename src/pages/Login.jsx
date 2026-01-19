import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await new Promise((r) => setTimeout(r, 900));
      console.log(form);
      alert("Login success (mock)");
    } catch {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-bg" />

      <form className="login-glass" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p className="login-subtitle">
          Sign in to continue your journey with Travis
        </p>

        {error && <div className="login-error">{error}</div>}

        <div className="input-group">
          <label>Email address</label>
          <input
            type="email"
            name="email"
            placeholder="you@travel.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="login-options">
          <label className="remember">
            <input type="checkbox" />
            Remember me
          </label>
          <Link to="#" className="forgot">
            Forgot password?
          </Link>
        </div>
        <div className="login-btn-container">
          <button className="login-btn btn-primary" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>
        <p className="login-footer">
          Don’t have an account? <Link to="#">Create one</Link>
        </p>
      </form>
    </div>
  );
}
