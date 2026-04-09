"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const INITIAL_FORM = {
  patientName: "",
  medicineName: "",
  time: "",
  dose: "",
  notes: ""
};

export default function ReminderManager({ mode }) {
  const router = useRouter();
  const [form, setForm] = useState(INITIAL_FORM);
  const [reminders, setReminders] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const isWorkerMode = mode === "worker";
  const endpoint = isWorkerMode ? "/api/reminders/nurse" : "/api/reminders";

  const heading = useMemo(
    () =>
      isWorkerMode
        ? {
            title: "Worker reminder board",
            subtitle: "Plan schedules for patients and track completion."
          }
        : {
            title: "User reminder board",
            subtitle: "Manage your own daily medicine routine."
          },
    [isWorkerMode]
  );

  useEffect(() => {
    loadReminders();
  }, [endpoint]);

  async function loadReminders() {
    const token = window.localStorage.getItem("token");

    if (!token) {
      router.replace("/auth");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load reminders");
      }

      setReminders(data.reminders || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const token = window.localStorage.getItem("token");

    if (!token) {
      router.replace("/auth");
      return;
    }

    if (!form.medicineName || !form.time || !form.dose || (isWorkerMode && !form.patientName)) {
      setError("Please complete all required fields.");
      setMessage("");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const reminderPayload = {
        medicineName: form.medicineName,
        patientName: isWorkerMode ? form.patientName : "",
        time: form.time,
        dose: form.dose,
        notes: form.notes
      };

      const response = await fetch("/api/reminders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          isNurse: isWorkerMode,
          reminders: {
            reminders: [reminderPayload]
          }
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save reminder");
      }

      setForm(INITIAL_FORM);
      setMessage("Reminder saved successfully.");
      await loadReminders();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  }

  async function markTaken(reminderId) {
    const token = window.localStorage.getItem("token");

    try {
      const response = await fetch("/api/reminders/mark-taken", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ reminderId })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to mark reminder as taken");
      }

      setMessage("Reminder marked as taken.");
      setError("");
      await loadReminders();
    } catch (markError) {
      setError(markError.message);
    }
  }

  async function deleteReminder(reminderId) {
    const token = window.localStorage.getItem("token");

    try {
      const response = await fetch(`/api/reminders/${reminderId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete reminder");
      }

      setMessage("Reminder deleted.");
      setError("");
      await loadReminders();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  return (
    <div className="panel-grid">
      <section className="panel-card">
        <div className="heading-group" style={{ marginBottom: 18 }}>
          <p className="subtle">{heading.subtitle}</p>
          <h2>{heading.title}</h2>
        </div>

        <div className="helper-grid">
          <div className="helper-card">
            <strong>{isWorkerMode ? "Patient-first" : "Simple setup"}</strong>
            <span className="subtle">
              {isWorkerMode
                ? "Add the patient name so each reminder stays clearly assigned."
                : "Create a personal reminder in a few fields and keep the routine light."}
            </span>
          </div>
          <div className="helper-card">
            <strong>Realtime alerts</strong>
            <span className="subtle">Due reminders will trigger the modal alert while you are signed in.</span>
          </div>
          <div className="helper-card">
            <strong>Daily reset</strong>
            <span className="subtle">Taken reminders reset overnight so tomorrow’s schedule starts fresh.</span>
          </div>
        </div>

        {message ? <div className="message-banner">{message}</div> : null}
        {error ? <div className="message-banner error">{error}</div> : null}

        <form className="stack" onSubmit={handleSubmit}>
          {isWorkerMode ? (
            <label className="field">
              <span>Patient name</span>
              <input
                onChange={(event) => updateField("patientName", event.target.value)}
                placeholder="Patient name"
                value={form.patientName}
              />
            </label>
          ) : null}

          <label className="field">
            <span>Medicine name</span>
            <input
              onChange={(event) => updateField("medicineName", event.target.value)}
              placeholder="Medicine name"
              value={form.medicineName}
            />
          </label>

          <label className="field">
            <span>Time</span>
            <input onChange={(event) => updateField("time", event.target.value)} type="time" value={form.time} />
          </label>

          <label className="field">
            <span>Dose</span>
            <input
              onChange={(event) => updateField("dose", event.target.value)}
              placeholder="1 tablet"
              value={form.dose}
            />
          </label>

          <label className="field">
            <span>Notes</span>
            <input
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="After food, before sleep, with water..."
              value={form.notes}
            />
          </label>

          <button className="btn btn-primary" disabled={saving} type="submit">
            {saving ? "Saving..." : "Submit Reminder"}
          </button>
        </form>
      </section>

      <section className="panel-card">
        <div className="heading-group" style={{ marginBottom: 18 }}>
          <p className="subtle">Scheduled doses</p>
          <h2>Active reminders</h2>
        </div>

        {loading ? (
          <p className="subtle">Loading reminders...</p>
        ) : reminders.length === 0 ? (
          <p className="subtle">No reminders yet. Add one from the form.</p>
        ) : (
          <div className="table-shell">
            <table>
              <thead>
                <tr>
                  {isWorkerMode ? <th>Patient</th> : null}
                  <th>Medicine</th>
                  <th>Time</th>
                  <th>Dose</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reminders.map((reminder) => (
                  <tr key={reminder._id}>
                    {isWorkerMode ? <td>{reminder.patientName || "Patient"}</td> : null}
                    <td>{reminder.medicineName}</td>
                    <td>{reminder.time}</td>
                    <td>{reminder.dose}</td>
                    <td>{reminder.notes || "-"}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn btn-success"
                          onClick={() => markTaken(reminder._id)}
                          type="button"
                        >
                          Taken
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => deleteReminder(reminder._id)}
                          type="button"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
