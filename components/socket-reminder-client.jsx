"use client";

import { useEffect, useRef, useState } from "react";

function getCurrentTime() {
  return new Date().toTimeString().slice(0, 5);
}

function getReminderKey(reminder) {
  const today = new Date().toISOString().slice(0, 10);
  return `${reminder._id}:${today}:${reminder.time}`;
}

export default function SocketReminderClient() {
  const [reminder, setReminder] = useState(null);
  const [soundStatus, setSoundStatus] = useState("idle");
  const audioRef = useRef(null);
  const seenRemindersRef = useRef(new Set());
  const isFetchingRef = useRef(false);

  useEffect(() => {
    const unlockAudio = () => {
      window.localStorage.setItem("sound-enabled", "true");
      setSoundStatus("enabled");
    };

    const alreadyEnabled = window.localStorage.getItem("sound-enabled") === "true";

    if (alreadyEnabled) {
      setSoundStatus("enabled");
    } else {
      setSoundStatus("pending");
    }

    window.addEventListener("click", unlockAudio, { once: true });
    window.addEventListener("touchstart", unlockAudio, { once: true });

    return () => {
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
  }, []);

  useEffect(() => {
    const token = window.localStorage.getItem("token");

    if (!token) {
      return undefined;
    }

    let cancelled = false;

    async function pollDueReminders() {
      if (cancelled || isFetchingRef.current) {
        return;
      }

      isFetchingRef.current = true;

      try {
        const response = await fetch(`/api/reminders/due?time=${encodeURIComponent(getCurrentTime())}`, {
          headers: {
            Authorization: `Bearer ${token}`
          },
          cache: "no-store"
        });

        const data = await response.json();

        if (!response.ok || cancelled) {
          return;
        }

        const nextReminder = (data.reminders || []).find((item) => !seenRemindersRef.current.has(getReminderKey(item)));

        if (nextReminder) {
          seenRemindersRef.current.add(getReminderKey(nextReminder));
          setReminder(nextReminder);
        }
      } catch (error) {
        console.error("Reminder polling failed:", error);
      } finally {
        isFetchingRef.current = false;
      }
    }

    pollDueReminders();
    const intervalId = window.setInterval(pollDueReminders, 20000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!reminder || !audioRef.current) {
      return;
    }

    if (soundStatus !== "enabled") {
      return;
    }

    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {
      setSoundStatus("blocked");
    });

    if (navigator.vibrate) {
      navigator.vibrate([200, 120, 200]);
    }
  }, [reminder, soundStatus]);

  function closeReminder() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setReminder(null);
  }

  function enableSound() {
    window.localStorage.setItem("sound-enabled", "true");
    setSoundStatus("enabled");
  }

  return (
    <>
      <audio ref={audioRef} preload="auto" src="/ringtone-89218.mp3" />

      {soundStatus !== "enabled" ? (
        <div className="sound-banner">
          <div>
            <strong>Enable reminder sound</strong>
            <p className="subtle">Tap once so your browser allows reminder audio when a popup appears.</p>
          </div>
          <button className="btn btn-secondary" onClick={enableSound} type="button">
            Enable Sound
          </button>
        </div>
      ) : null}

      {reminder ? (
        <div className="modal-backdrop">
          <div className="modal-card">
            <div className="modal-head">
              <h3>Urgent Medicine Reminder</h3>
              <p className="subtle" style={{ color: "rgba(255,255,255,0.78)" }}>
                A scheduled dose is due right now.
              </p>
            </div>

            <div className="modal-body">
              <div className="modal-grid">
                <div className="modal-detail">
                  <strong>Medicine</strong>
                  <p>{reminder.medicineName || "N/A"}</p>
                </div>
                <div className="modal-detail">
                  <strong>Dose</strong>
                  <p>{reminder.dose || "N/A"}</p>
                </div>
                <div className="modal-detail">
                  <strong>Time</strong>
                  <p>{reminder.time || "N/A"}</p>
                </div>
                <div className="modal-detail">
                  <strong>Patient</strong>
                  <p>{reminder.patientName || "Patient"}</p>
                </div>
              </div>

              <button className="btn btn-primary" onClick={closeReminder} type="button">
                Acknowledge
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
