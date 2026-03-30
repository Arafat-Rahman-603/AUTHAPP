"use client";
import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        setSuccess(data.message);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="center-shell">
      <div className="center-card" style={{ textAlign: "left" }}>
        <div
          className="logo-mark"
          style={{
            margin: "0 0 24px",
            background: "linear-gradient(135deg, #f87171, #f97316)",
            fontSize: 20,
          }}
        >
          🔑
        </div>
        <h1 style={{ textAlign: "left", marginBottom: 6 }}>Forgot password?</h1>
        <p style={{ textAlign: "left", marginBottom: 28 }}>
          Enter your email and we&apos;ll send a reset link if an account exists.
        </p>

        {error && <div className="alert alert-error">⚠ {error}</div>}
        {success && <div className="alert alert-success">✓ {success}</div>}

        {!success && (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input
                className="form-input"
                type="email"
                placeholder="jane@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? <><span className="spinner" /> Sending…</> : "Send reset link →"}
            </button>
          </form>
        )}

        <div className="auth-link-row">
          <Link href="/login">← Back to sign in</Link>
        </div>
      </div>
    </div>
  );
}
