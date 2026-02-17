const express = require("express");
const bcrypt = require("bcryptjs");
const Seller = require("../models/Seller");

const router = express.Router();

// ✅ Register Seller
router.post("/register", async (req, res) => {
  const { fullName, email, mobile, gst, password } = req.body;
  try {
    const existing = await Seller.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Seller already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newSeller = new Seller({
      fullName,
      email,
      mobile,
      gst,
      password: hashedPassword,
      approved: false,
      blocked: false,
    });

    await newSeller.save();
    res.status(201).json({ message: "Seller registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Login Seller
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const seller = await Seller.findOne({ email });
    if (!seller)
      return res.status(400).json({ message: "Seller not found" });

    const isMatch = await bcrypt.compare(password, seller.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    res.status(200).json({ message: "Login successful", seller: seller.fullName });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all sellers
router.get("/", async (req, res) => {
  try {
    const sellers = await Seller.find();
    res.json(sellers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete seller
router.delete("/:id", async (req, res) => {
  try {
    await Seller.findByIdAndDelete(req.params.id);
    res.json({ message: "Seller deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Toggle Approve/Reject
router.put("/approve/:id", async (req, res) => {
  try {
    const seller = await Seller.findById(req.params.id);
    seller.approved = !seller.approved;
    await seller.save();
    res.json({ message: "Seller approval updated", approved: seller.approved });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Toggle Block/Unblock
router.put("/block/:id", async (req, res) => {
  try {
    const seller = await Seller.findById(req.params.id);
    seller.blocked = !seller.blocked;
    await seller.save();
    res.json({ message: "Seller block status updated", blocked: seller.blocked });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
