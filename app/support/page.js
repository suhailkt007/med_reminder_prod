"use client";

import { useState } from "react";
import DashboardShell from "../../components/dashboard-shell";

export default function SupportPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setMessage("Please fill out all fields before submitting.");
      return;
    }

    setMessage("Your support request has been submitted. We will contact you soon.");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <DashboardShell title="Support" subtitle="Reach the Med Reminder team">
      <div className="grid-2">
        <section className="section-card">
          <p className="subtle">Need help?</p>
          <h2 style={{ marginBottom: 12 }}>Contact the team</h2>
          <p className="subtle" style={{ lineHeight: 1.8 }}>
            If you have any questions or concerns about reminders, login issues, or medicine scheduling, send us a message here.
          </p>
          <div className="stack" style={{ marginTop: 18 }}>
            <span className="pill">support@medicinereminder.com</span>
            <span className="pill">Response window: within 1 business day</span>
          </div>
        </section>

        <section className="section-card">
          {message ? <div className="message-banner">{message}</div> : null}

          <form className="stack" onSubmit={handleSubmit}>
            <label className="field">
              <span>Your name</span>
              <input
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                value={form.name}
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                type="email"
                value={form.email}
              />
            </label>

            <label className="field">
              <span>Message</span>
              <textarea
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                value={form.message}
              />
            </label>

            <button className="btn btn-primary" type="submit">
              Send Message
            </button>
          </form>
        </section>
      </div>
    </DashboardShell>
  );
}
