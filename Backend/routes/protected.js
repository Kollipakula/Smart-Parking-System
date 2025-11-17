// routes/userRoutes.js
const express = require("express");
const authMiddleware = require("../middleware/authmiddleware");
const User = require("../models/User");

const router = express.Router();

// Protected route
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password"); // don’t send password
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
