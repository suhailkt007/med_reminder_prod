const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

function signUserToken(user) {
  return jwt.sign(
    {
      id: user._id,
      username: user.username
    },
    JWT_SECRET,
    {
      expiresIn: "1h"
    }
  );
}

function authenticateRequest(req) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    const error = new Error("Token required");
    error.statusCode = 401;
    throw error;
  }

  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    const authError = new Error("Invalid token");
    authError.statusCode = 403;
    throw authError;
  }
}

module.exports = {
  authenticateRequest,
  signUserToken
};
