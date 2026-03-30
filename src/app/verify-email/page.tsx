"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Verification token is missing.");
      return;
    }
    fetch(`/api/verify-email?token=${token}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.message) {
          setStatus("success");
          setMessage(d.message);
        } else {
          setStatus("error");
          setMessage(d.error || "Verification failed.");
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("Network error. Please try again.");
      });
  }, [token]);

  const icons = { loading: "⏳", success: "✅", error: "❌" };

  return (
    <div className="center-shell">
      <div className="center-card">
        <div className="logo-mark" style={{ fontSize: 24 }}>
          {icons[status]}
        </div>
        <h1>
          {status === "loading" && "Verifying your email…"}
          {status === "success" && "Email verified!"}
          {status === "error" && "Verification failed"}
        </h1>
        <p>{status === "loading" ? "Please wait a moment." : message}</p>

        {status === "success" && (
          <Link href="/login" className="btn btn-primary" style={{ display: "inline-flex" }}>
            Go to sign in →
          </Link>
        )}
        {status === "error" && (
          <Link href="/register" className="btn btn-primary" style={{ display: "inline-flex" }}>
            Back to register
          </Link>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmailContent />
    </Suspense>
  );
}
