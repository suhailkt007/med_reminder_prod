const mongoose = require("mongoose");
const { authenticateRequest } = require("../../../lib/auth");
const { connectToDatabase } = require("../../../lib/db");
const { Reminder } = require("../../../lib/models");
const { sendError } = require("../../../lib/api-response");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectToDatabase();
    const sessionUser = authenticateRequest(req);
    const { reminderId } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(reminderId)) {
      return res.status(400).json({ message: "Invalid reminder ID" });
    }

    const reminder = await Reminder.findOneAndUpdate(
      {
        _id: new mongoose.Types.ObjectId(reminderId),
        userId: sessionUser.id,
        taken: false
      },
      {
        taken: true
      },
      {
        new: true
      }
    );

    if (!reminder) {
      return res.status(404).json({ message: "Reminder not found or already marked as taken" });
    }

    return res.status(200).json({
      message: "Reminder marked as taken",
      reminder
    });
  } catch (error) {
    return sendError(res, error, "Failed to mark reminder as taken");
  }
};
