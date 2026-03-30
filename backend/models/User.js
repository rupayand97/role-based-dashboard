const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: { type: String, default: "user" },
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin"
  }
});

module.exports = mongoose.model("User", UserSchema);