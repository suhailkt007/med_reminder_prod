import DashboardShell from "../../components/dashboard-shell";
import Link from "next/link";
import Image from "next/image";

export default function ReminderModePage() {
  return (
    <DashboardShell
      title="Set Reminder"
      subtitle="Choose a workflow"
      cta={
        <Link className="btn btn-secondary" href="/about">
          Back to overview
        </Link>
      }
    >
      <section className="section-card" style={{ marginBottom: 22 }}>
        <p className="subtle">Select your mode</p>
        <h2 style={{ marginBottom: 10 }}>Choose the right reminder flow for this session.</h2>
        <p className="subtle">Worker mode includes a patient field. User mode is for personal medication schedules.</p>
      </section>

      <section className="role-select">
        <Link className="role-card section-card" href="/reminders/worker">
          <span className="role-tag">Worker mode</span>
          <Image alt="Worker mode" height={260} src="/photos/doctor.jpg" width={560} />
          <div>
            <h3>Manage reminders for patients</h3>
            <p className="subtle">Create schedules with patient names and receive realtime reminder notifications.</p>
          </div>
        </Link>

        <Link className="role-card section-card" href="/reminders/user">
          <span className="role-tag">User mode</span>
          <Image alt="User mode" height={260} src="/photos/Busy Professionals.jpg" width={560} />
          <div>
            <h3>Manage your personal routine</h3>
            <p className="subtle">Track medicine time, dosage, and notes for your own day-to-day schedule.</p>
          </div>
        </Link>
      </section>
    </DashboardShell>
  );
}
