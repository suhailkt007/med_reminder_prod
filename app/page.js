"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const line = "is not something we can buy";

export default function LandingPage() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(line.slice(0, index));

      if (index >= line.length) {
        window.clearInterval(timer);
      }
    }, 80);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="landing">
      <section className="landing-card">
        <p className="pill">Next.js migration complete</p>
        <h1 style={{ fontSize: "clamp(2.6rem, 5vw, 4.8rem)", marginTop: 18, marginBottom: 10 }}>
          GOOD HEALTH
        </h1>
        <h2 style={{ marginTop: 0, fontWeight: 400 }}>{typed}</h2>
        <p style={{ maxWidth: 620, color: "rgba(255,255,255,0.82)", lineHeight: 1.7 }}>
          Stay consistent with medication, support patients, and manage reminders from one connected app with realtime alerts.
        </p>

        <div className="stats-row" style={{ marginTop: 18 }}>
          <span className="stat-chip">Realtime reminder alerts</span>
          <span className="stat-chip">Patient + self-care workflows</span>
          <span className="stat-chip">Next.js frontend and backend</span>
        </div>

        <div className="action-row" style={{ marginTop: 28 }}>
          <Link className="btn btn-primary" href="/auth">
            Get Started
          </Link>
          <Link className="btn btn-secondary" href="/about">
            Explore the platform
          </Link>
        </div>
      </section>
    </main>
  );
}
