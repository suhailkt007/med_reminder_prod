import DashboardShell from "../../../components/dashboard-shell";
import ReminderManager from "../../../components/reminder-manager";

export default function WorkerReminderPage() {
  return (
    <DashboardShell title="Worker Reminders" subtitle="Patient reminder management">
      <ReminderManager mode="worker" />
    </DashboardShell>
  );
}
