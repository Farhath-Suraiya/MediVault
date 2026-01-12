const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    userId: { type: String, unique: true, required: true },
    name: String,
    password: String,
    loginType: { type: String, enum: ["normal", "google"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
