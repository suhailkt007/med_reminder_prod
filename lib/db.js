const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error("MONGO_URI is not configured.");
}

let cached = global.__medReminderDb;

if (!cached) {
  cached = global.__medReminderDb = { connection: null, promise: null };
}

async function connectToDatabase() {
  if (cached.connection) {
    return cached.connection;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI).then((mongooseInstance) => mongooseInstance);
  }

  cached.connection = await cached.promise;
  return cached.connection;
}

module.exports = {
  connectToDatabase
};
