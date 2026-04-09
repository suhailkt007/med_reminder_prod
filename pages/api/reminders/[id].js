const mongoose = require("mongoose");
const { authenticateRequest } = require("../../../lib/auth");
const { connectToDatabase } = require("../../../lib/db");
const { Reminder } = require("../../../lib/models");
const { sendError } = require("../../../lib/api-response");

module.exports = async function handler(req, res) {
  if (req.method !== "DELETE") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectToDatabase();
    const sessionUser = authenticateRequest(req);
    const reminderId = req.query.id;

    if (!mongoose.Types.ObjectId.isValid(reminderId)) {
      return res.status(400).json({ message: "Invalid reminder ID" });
    }

    const deletedReminder = await Reminder.findOneAndDelete({
      _id: new mongoose.Types.ObjectId(reminderId),
      userId: sessionUser.id
    });

    if (!deletedReminder) {
      return res.status(404).json({ message: "Reminder not found or already deleted" });
    }

    return res.status(200).json({
      message: "Reminder deleted successfully",
      deletedReminder
    });
  } catch (error) {
    return sendError(res, error, "Failed to delete reminder");
  }
};
