"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

function getStrength(password: string): { score: number; label: string; color: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const levels = [
    { label: "", color: "transparent" },
    { label: "Weak", color: "#f87171" },
    { label: "Fair", color: "#fbbf24" },
    { label: "Good", color: "#60a5fa" },
    { label: "Strong", color: "#34d399" },
  ];
  return { score, ...levels[score] };
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const strength = getStrength(form.password);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
      } else {
        setSuccess(data.message);
        setTimeout(() => router.push("/login"), 3000);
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
            Security that <em>scales</em> with you.
          </h2>
          <ul className="panel-features">
            <li>Passwords hashed with bcrypt (cost 12)</li>
            <li>Email verification before access</li>
            <li>JWT stored in HttpOnly cookies</li>
            <li>Secure password reset via email</li>
            <li>MongoDB with Mongoose schemas</li>
          </ul>
        </div>
        <div className="panel-footer">© {new Date().getFullYear()} AuthApp. All rights reserved.</div>
      </div>

      {/* Right form */}
      <div className="auth-form-side">
        <div className="auth-card">
          <h1 className="auth-card-title">Create account</h1>
          <p className="auth-card-subtitle">Join us — it only takes a minute.</p>

          {error && <div className="alert alert-error">⚠ {error}</div>}
          {success && <div className="alert alert-success">✓ {success}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">Full name</label>
              <input
                className="form-input"
                type="text"
                placeholder="Jane Smith"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                autoComplete="name"
              />
            </div>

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
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                autoComplete="new-password"
              />
              {form.password.length > 0 && (
                <>
                  <div className="strength-bar">
                    <div
                      className="strength-fill"
                      style={{
                        width: `${(strength.score / 4) * 100}%`,
                        background: strength.color,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11, color: strength.color }}>{strength.label}</span>
                </>
              )}
            </div>

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? <><span className="spinner" /> Creating account…</> : "Create account →"}
            </button>
          </form>

          <div className="auth-link-row">
            Already have an account? <Link href="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
