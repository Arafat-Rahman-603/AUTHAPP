"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
      } else {
        router.push("/");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-shell">
      {/* Left panel */}
      <div className="auth-panel">
        <div className="panel-logo">
          <span />
          AuthApp
        </div>
        <div className="panel-content">
          <h2 className="panel-heading">
            Welcome <em>back.</em>
          </h2>
          <ul className="panel-features">
            <li>Secure session via HttpOnly JWT cookie</li>
            <li>Brute-force resistant authentication</li>
            <li>Passwords never stored in plain text</li>
            <li>Email verified accounts only</li>
          </ul>
        </div>
        <div className="panel-footer">© {new Date().getFullYear()} AuthApp. All rights reserved.</div>
      </div>

      {/* Right form */}
      <div className="auth-form-side">
        <div className="auth-card">
          <h1 className="auth-card-title">Sign in</h1>
          <p className="auth-card-subtitle">Enter your credentials to continue.</p>

          {error && <div className="alert alert-error">⚠ {error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input
                className="form-input"
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                className="form-input"
                type="password"
                placeholder="Your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                autoComplete="current-password"
              />
            </div>

            <div className="forgot-link">
              <Link href="/forgot-password">Forgot password?</Link>
            </div>

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? <><span className="spinner" /> Signing in…</> : "Sign in →"}
            </button>
          </form>

          <div className="auth-link-row">
            Don&apos;t have an account? <Link href="/register">Create one</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
