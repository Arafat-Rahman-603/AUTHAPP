"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface User {
  name: string;
  email: string;
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => { if (d.user) setUser(d.user); })
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.reload();
  }

  if (loading) {
    return (
      <div className="center-shell">
        <span className="spinner" style={{ width: 24, height: 24 }} />
      </div>
    );
  }

  return (
    <div className="center-shell">
      <div className="center-card" style={{ textAlign: "left" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div
            style={{
              width: 36,
              height: 36,
              background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
              borderRadius: 10,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              fontSize: 16,
            }}
          >
            AuthApp
          </span>
        </div>

        {user ? (
          <>
            <p style={{ color: "var(--text-secondary)", fontSize: 13, marginBottom: 4 }}>
              Welcome back 👋
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 26,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              {user.name}
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 32 }}>
              {user.email}
            </p>
            <div
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "16px",
                marginBottom: 24,
                fontSize: 13,
                color: "var(--text-secondary)",
              }}
            >
              ✅ &nbsp;You&apos;re authenticated via a secure HttpOnly JWT cookie stored in MongoDB.
            </div>
            <button className="btn btn-primary" onClick={handleLogout}>
              Sign out
            </button>
          </>
        ) : (
          <>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 26,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              Get started
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 28 }}>
              A complete Next.js auth system with MongoDB &amp; Nodemailer.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Link href="/login" className="btn btn-primary">
                Sign in
              </Link>
              <Link
                href="/register"
                className="btn"
                style={{
                  background: "var(--surface-2)",
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                  width: "100%",
                }}
              >
                Create account
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
