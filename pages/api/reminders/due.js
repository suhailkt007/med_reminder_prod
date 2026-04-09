const { authenticateRequest } = require("../../../lib/auth");
const { connectToDatabase } = require("../../../lib/db");
const { Reminder } = require("../../../lib/models");
const { sendError } = require("../../../lib/api-response");

function getValidatedTime(value) {
  if (!value || typeof value !== "string") {
    return null;
  }

  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(value) ? value : null;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectToDatabase();
    const sessionUser = authenticateRequest(req);
    const time = getValidatedTime(req.query.time) || new Date().toTimeString().slice(0, 5);

    const reminders = await Reminder.find({
      userId: sessionUser.id,
      taken: false,
      time
    })
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({ reminders, time });
  } catch (error) {
    return sendError(res, error, "Failed to fetch due reminders");
  }
};
