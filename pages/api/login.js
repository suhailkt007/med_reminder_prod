const bcrypt = require("bcrypt");
const { connectToDatabase } = require("../../lib/db");
const { signUserToken } = require("../../lib/auth");
const { User } = require("../../lib/models");
const { sendError } = require("../../lib/api-response");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectToDatabase();

    const { username, password } = req.body || {};

    const user = await User.findOne({ username });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = signUserToken(user);

    return res.status(200).json({
      message: "Login successful",
      token,
      userId: user._id
    });
  } catch (error) {
    return sendError(res, error, "Login failed");
  }
};
