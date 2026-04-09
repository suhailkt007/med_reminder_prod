const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true }
  },
  {
    timestamps: true
  }
);

const reminderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    medicineName: { type: String, required: true },
    patientName: { type: String, default: "" },
    time: { type: String, required: true },
    dose: { type: String, required: true },
    notes: { type: String, default: "" },
    taken: { type: Boolean, default: false },
    isNurse: { type: Boolean, default: false }
  },
  {
    timestamps: true
  }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);
const Reminder = mongoose.models.Reminder || mongoose.model("Reminder", reminderSchema);

module.exports = {
  Reminder,
  User
};
