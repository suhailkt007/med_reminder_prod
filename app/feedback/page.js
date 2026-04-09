"use client";

import { useState } from "react";
import DashboardShell from "../../components/dashboard-shell";

export default function FeedbackPage() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name || !feedback) {
      setMessage("Please fill out all fields before submitting.");
      return;
    }

    setMessage(`Thank you for your feedback, ${name}!`);
    setName("");
    setFeedback("");
  }

  return (
    <DashboardShell title="Feedback" subtitle="Help us improve the experience">
      <div className="grid-2">
        <section className="section-card">
          <p className="subtle">We value your feedback</p>
          <h2 style={{ marginBottom: 12 }}>Tell us how the app feels</h2>
          <p className="subtle" style={{ lineHeight: 1.8 }}>
            Share what is working well, where the reminder workflow feels confusing, and what you would like to see next.
          </p>
        </section>

        <section className="section-card">
          {message ? <div className="message-banner">{message}</div> : null}

          <form className="stack" onSubmit={handleSubmit}>
            <label className="field">
              <span>Your name</span>
              <input onChange={(event) => setName(event.target.value)} value={name} />
            </label>

            <label className="field">
              <span>Feedback</span>
              <textarea onChange={(event) => setFeedback(event.target.value)} value={feedback} />
            </label>

            <button className="btn btn-primary" type="submit">
              Submit Feedback
            </button>
          </form>
        </section>
      </div>
    </DashboardShell>
  );
}
