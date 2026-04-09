const bcrypt = require("bcrypt");
const { connectToDatabase } = require("../../lib/db");
const { User } = require("../../lib/models");
const { sendError } = require("../../lib/api-response");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    await connectToDatabase();

    const { username, password, email } = req.body || {};

    if (!username || !password || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    });

    if (existingUser) {
      return res.status(400).json({ message: "Username or email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      password: hashedPassword,
      email
    });

    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    return sendError(res, error, "Registration failed");
  }
};
