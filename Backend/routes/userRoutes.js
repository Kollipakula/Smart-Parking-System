const express = require("express");
const User = require("../models/User");
const Slot = require("../models/Slot");

const router = express.Router();

// ✅ Get User Profile
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("name email createdAt");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Error fetching user profile" });
  }
});

// ✅ Get User Booking History
router.get("/history/:userId", async (req, res) => {
  try {
    const slots = await Slot.find({ "bookingHistory.user": req.params.userId });

    let history = [];
    slots.forEach(slot => {
      slot.bookingHistory.forEach(b => {
        if (b.user && b.user.toString() === req.params.userId) {
          history.push({
            slotId: slot.slotId,
            location: slot.location,
            bookedAt: b.bookedAt,
            expiresAt: b.expiresAt,
            cost: b.cost,
            status: new Date(b.expiresAt) > Date.now() ? "Active" : "Expired"
          });
        }
      });
    });

    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Error fetching booking history" });
  }
});

module.exports = router;
