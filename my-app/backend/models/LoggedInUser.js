const mongoose = require("mongoose");

const loggedInUserSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  loginTime: { type: Date, default: Date.now },
});

module.exports = mongoose.model("LoggedInUser", loggedInUserSchema);
