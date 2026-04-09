const { authenticateRequest } = require("../../../lib/auth");
const { connectToDatabase } = require("../../../lib/db");
const { Reminder } = require("../../../lib/models");
const { sendError } = require("../../../lib/api-response");

module.exports = async function handler(req, res) {
  try {
    await connectToDatabase();
    const sessionUser = authenticateRequest(req);

    if (req.method === "GET") {
      const reminders = await Reminder.find({
        userId: sessionUser.id,
        taken: false,
        isNurse: false
      }).sort({ time: 1, createdAt: -1 });

      return res.status(200).json({ reminders });
    }

    if (req.method === "POST") {
      const remindersData = req.body?.reminders?.reminders;
      const isNurse = req.body?.isNurse === true;

      if (!Array.isArray(remindersData)) {
        return res.status(400).json({ message: "Invalid reminders format" });
      }

      const savedReminders = await Reminder.insertMany(
        remindersData.map((reminder) => ({
          ...reminder,
          userId: sessionUser.id,
          taken: false,
          isNurse
        }))
      );

      return res.status(201).json({
        message: "Reminders saved",
        reminders: savedReminders
      });
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    return sendError(res, error, "Failed to process reminders");
  }
};
