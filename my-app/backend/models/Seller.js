const mongoose = require("mongoose");

const sellerSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique: true },
  mobile: String,
  gst: String,
  password: String,
});

module.exports = mongoose.model("Seller", sellerSchema);
