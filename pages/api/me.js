const { authenticateRequest } = require("../../lib/auth");
const { connectToDatabase } = require("../../lib/db");
const { User } = require("../../lib/models");
const { sendError } = require("../../lib/api-response");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectToDatabase();
    const sessionUser = authenticateRequest(req);

    const user = await User.findById(sessionUser.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    return sendError(res, error, "Failed to fetch user");
  }
};
