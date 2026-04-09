const { authenticateRequest } = require("../../../lib/auth");
const { connectToDatabase } = require("../../../lib/db");
const { Reminder } = require("../../../lib/models");
const { sendError } = require("../../../lib/api-response");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectToDatabase();
    const sessionUser = authenticateRequest(req);

    const reminders = await Reminder.find({
      userId: sessionUser.id,
      taken: false,
      isNurse: true
    }).sort({ time: 1, createdAt: -1 });

    return res.status(200).json({ reminders });
  } catch (error) {
    return sendError(res, error, "Failed to fetch reminders");
  }
};
