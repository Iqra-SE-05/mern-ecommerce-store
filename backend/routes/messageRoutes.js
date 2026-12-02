const express = require("express");
const Message = require("../models/Message");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// Contact form se message bhejna (koi bhi)
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const saved = await Message.create({ name, email, subject, message });
    res.status(201).json({ message: "Message sent", id: saved._id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Saare messages dekhna (sirf admin)
router.get("/", protect, admin, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;