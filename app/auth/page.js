"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [busy, setBusy] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ username: "", email: "", password: "" });

  async function handleRegister(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(registerForm)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setMessageType("success");
      setMessage(data.message);
      setMode("login");
      setRegisterForm({ username: "", email: "", password: "" });
    } catch (error) {
      setMessageType("");
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginForm)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      window.localStorage.setItem("token", data.token);
      window.localStorage.setItem("userId", data.userId);

      setMessageType("success");
      setMessage(data.message);

      window.setTimeout(() => {
        router.push("/about");
      }, 600);
    } catch (error) {
      setMessageType("");
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-wrap">
      <section className="auth-card">
        <aside className="auth-aside">
          <p className="pill" style={{ background: "rgba(255,255,255,0.12)", color: "#fff" }}>
            Medicine schedule control
          </p>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)", marginTop: 20, marginBottom: 10 }}>
            Log in once, manage reminders everywhere.
          </h1>
          <p style={{ color: "rgba(255,255,255,0.82)", lineHeight: 1.7 }}>
            The frontend and backend now live in one Next.js application, so authentication, reminders, and realtime alerts stay in sync.
          </p>
        </aside>

        <div className="auth-main">
          <div className="tab-row">
            <button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")} type="button">
              Log In
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
              type="button"
            >
              Register
            </button>
          </div>

          <div className={`auth-message${messageType === "success" ? " success" : ""}`}>{message}</div>

          {mode === "login" ? (
            <form className="stack" onSubmit={handleLogin}>
              <label className="field">
                <span>User ID</span>
                <input
                  onChange={(event) => setLoginForm((current) => ({ ...current, username: event.target.value }))}
                  placeholder="Your username"
                  value={loginForm.username}
                />
              </label>

              <label className="field">
                <span>Password</span>
                <input
                  onChange={(event) => setLoginForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Enter password"
                  type="password"
                  value={loginForm.password}
                />
              </label>

              <button className="btn btn-primary" disabled={busy} type="submit">
                {busy ? "Logging in..." : "Log In"}
              </button>
            </form>
          ) : (
            <form className="stack" onSubmit={handleRegister}>
              <label className="field">
                <span>User ID</span>
                <input
                  onChange={(event) =>
                    setRegisterForm((current) => ({ ...current, username: event.target.value }))
                  }
                  placeholder="Choose a username"
                  value={registerForm.username}
                />
              </label>

              <label className="field">
                <span>Email</span>
                <input
                  onChange={(event) => setRegisterForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder="you@example.com"
                  type="email"
                  value={registerForm.email}
                />
              </label>

              <label className="field">
                <span>Password</span>
                <input
                  onChange={(event) =>
                    setRegisterForm((current) => ({ ...current, password: event.target.value }))
                  }
                  placeholder="Create a password"
                  type="password"
                  value={registerForm.password}
                />
              </label>

              <button className="btn btn-primary" disabled={busy} type="submit">
                {busy ? "Creating account..." : "Register"}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
