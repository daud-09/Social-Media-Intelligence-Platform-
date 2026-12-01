"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      "Form validated. Account creation will be enabled after database setup."
    );
  }

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #d7deea",
    borderRadius: "9px",
    fontSize: "14px",
    boxSizing: "border-box" as const,
    marginTop: "7px",
    outlineColor: "#2563eb",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px 16px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "#fff",
          padding: "35px",
          borderRadius: "18px",
          boxShadow: "0 12px 35px rgba(15, 35, 70, 0.09)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{ fontSize: "30px" }}>◢</div>
          <h1 style={{ fontSize: "28px", margin: "10px 0", color: "#10213e" }}>
            Create Your Account
          </h1>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: 1.6 }}>
            Join Social Media Intelligence Platform
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <label style={{ fontSize: "13px", fontWeight: 600 }}>
            Full Name
            <input
              style={inputStyle}
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />
          </label>

          <div style={{ height: "18px" }} />

          <label style={{ fontSize: "13px", fontWeight: 600 }}>
            Email Address
            <input
              style={inputStyle}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <div style={{ height: "18px" }} />

          <label style={{ fontSize: "13px", fontWeight: 600 }}>
            Password
            <input
              style={inputStyle}
              type="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>

          <div style={{ height: "18px" }} />

          <label style={{ fontSize: "13px", fontWeight: 600 }}>
            Confirm Password
            <input
              style={inputStyle}
              type="password"
              placeholder="Enter password again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </label>

          {message && (
            <p
              role="status"
              style={{
                color: message.startsWith("Form validated")
                  ? "#166534"
                  : "#b91c1c",
                background: message.startsWith("Form validated")
                  ? "#f0fdf4"
                  : "#fef2f2",
                padding: "11px",
                borderRadius: "8px",
                fontSize: "12px",
                lineHeight: 1.6,
                marginTop: "18px",
              }}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "22px",
              background: "#2456d8",
              color: "white",
              border: "none",
              borderRadius: "9px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Create Account
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            fontSize: "13px",
            marginTop: "24px",
          }}
        >
          Already have an account?{" "}
          <Link
            href="/login"
            style={{ color: "#2456d8", fontWeight: 700, textDecoration: "none" }}
          >
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}