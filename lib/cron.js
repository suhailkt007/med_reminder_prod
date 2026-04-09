const cron = require("node-cron");
const { connectToDatabase } = require("./db");
const { Reminder } = require("./models");
const { emitReminder } = require("./socket-store");

let cronStarted = false;

function startReminderCron() {
  if (cronStarted) {
    return;
  }

  cronStarted = true;

  cron.schedule("0 0 * * *", async () => {
    try {
      await connectToDatabase();
      await Reminder.updateMany({}, { taken: false });
      console.log("Reset reminder statuses for a new day.");
    } catch (error) {
      console.error("Failed to reset reminders:", error);
    }
  });

  cron.schedule("* * * * *", async () => {
    try {
      await connectToDatabase();

      const currentTime = new Date().toTimeString().slice(0, 5);
      const dueReminders = await Reminder.find({ time: currentTime, taken: false }).lean();

      for (const reminder of dueReminders) {
        emitReminder(reminder.userId, {
          medicineName: reminder.medicineName,
          dose: reminder.dose || "N/A",
          time: reminder.time,
          patientName: reminder.patientName || "Patient"
        });
      }
    } catch (error) {
      console.error("Reminder cron failed:", error);
    }
  });
}

module.exports = {
  startReminderCron
};
