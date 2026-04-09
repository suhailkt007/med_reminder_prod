const { connectToDatabase } = require("../../../lib/db");
const { Reminder } = require("../../../lib/models");
const { sendError } = require("../../../lib/api-response");

function isAuthorized(req) {
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret) {
    return true;
  }

  const header = req.headers.authorization || "";
  return header === `Bearer ${cronSecret}`;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (!isAuthorized(req)) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    await connectToDatabase();
    const result = await Reminder.updateMany({}, { taken: false });

    return res.status(200).json({
      message: "Reminders reset successfully",
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    return sendError(res, error, "Failed to reset reminders");
  }
};
