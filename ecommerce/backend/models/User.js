const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  otp: { type: String, default: null },
  otpExpire: { type: Date, default: null },
  isVerified: { type: Boolean, default: false }
});

module.exports = mongoose.model('User', userSchema);
