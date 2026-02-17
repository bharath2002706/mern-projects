const express = require("express");
const router = express.Router();
const LoggedInUser = require("../models/LoggedInUser");

// ✅ POST - Save each login
router.post("/", async (req, res) => {
  try {
    const user = new LoggedInUser(req.body);
    await user.save();
    res.status(201).json({ message: "Login recorded" });
  } catch (err) {
    res.status(500).json({ error: "Failed to record login" });
  }
});

// ✅ GET - Fetch all logged-in users
router.get("/", async (_req, res) => {
  try {
    const users = await LoggedInUser.find().sort({ loginTime: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch login records" });
  }
});

// ✅ DELETE - Delete a logged-in user record by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await LoggedInUser.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Login record not found" });
    }
    res.json({ message: "Login record deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete login record" });
  }
});

module.exports = router;
