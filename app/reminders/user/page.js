import DashboardShell from "../../../components/dashboard-shell";
import ReminderManager from "../../../components/reminder-manager";

export default function UserReminderPage() {
  return (
    <DashboardShell title="User Reminders" subtitle="Personal schedule management">
      <ReminderManager mode="user" />
    </DashboardShell>
  );
}
