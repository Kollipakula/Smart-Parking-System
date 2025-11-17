
const Slot = require("../models/Slot");
const QRCode = require("qrcode");
const mongoose = require("mongoose");

// ✅ Reset expired slots before fetch
const getSlots = async (req, res) => {
  try {
    await Slot.updateMany(
      { status: "booked", expiresAt: { $lt: new Date() } },
      {
        $set: {
          status: "available",
          bookedBy: null,
          bookedAt: null,
          expiresAt: null,
          scheduledFor: null,
          graceExtended: false,
        },
      }
    );

    const slots = await Slot.find();
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: "Error fetching slots", error: err.message });
  }
};

// ✅ Book slot (supports future booking)
const bookSlot = async (req, res) => {
  try {
    const {
      userId,
      slotId,
      hours,
      needsCharging,
      isDisabled,
      vehicleType,
      scheduledFor, // ✅ future booking timestamp
    } = req.body;

    if (!userId || !slotId || !hours) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const startTime = scheduledFor ? new Date(scheduledFor) : new Date();
    const endTime = new Date(startTime.getTime() + hours * 60 * 60 * 1000);

    // ✅ Prevent overlapping
    const slot = await Slot.findOne({ slotId });
    if (!slot) return res.status(404).json({ message: "Slot not found" });

    if (slot.status === "booked") {
      const existingStart = slot.scheduledFor || slot.bookedAt;
      const existingEnd = slot.expiresAt;

      if (existingStart && existingEnd) {
        if (startTime < existingEnd && endTime > existingStart) {
          return res.status(400).json({
            message: "❌ Slot is reserved or booked for this time range",
          });
        }
      }
    }

    // ✅ Update slot
    slot.status = "booked";
    slot.bookedBy = new mongoose.Types.ObjectId(userId);
    slot.bookedAt = startTime;
    slot.scheduledFor = scheduledFor ? startTime : null;
    slot.expiresAt = endTime;
    slot.needsCharging = slot.type === "ev" ? needsCharging : false;

    // ✅ Pricing
    let cost = slot.pricePerHour * hours;

    // ✅ EV charging: ₹20 PER HOUR
    if (slot.type === "ev" && needsCharging) {
      cost += 20 * hours;
    }

    // ✅ 20% discount for disabled users
    if (isDisabled) {
      cost *= 0.8;
    }

    // ✅ Peak Pricing: 6PM - 9PM
    const hour = startTime.getHours();
    if (hour >= 18 && hour <= 21) {
      cost *= slot.peakPricingMultiplier || 1.2;
    }

    // ✅ QR code
    const qrData = {
      slotId: slot.slotId,
      userId,
      bookedAt: slot.bookedAt,
      scheduledFor: slot.scheduledFor,
      expiresAt: slot.expiresAt,
    };

    const qrCode = await QRCode.toDataURL(JSON.stringify(qrData));

    // ✅ Log booking history
    slot.bookingHistory.push({
      user: userId,
      bookedAt: slot.bookedAt,
      expiresAt: slot.expiresAt,
      scheduledFor: slot.scheduledFor,
      cost,
      vehicleType,
    });

    await slot.save();

    return res.json({
      message: "✅ Slot booked successfully",
      slotId: slot.slotId,
      cost,
      scheduledFor: slot.scheduledFor,
      expiresAt: slot.expiresAt,
      qrCode,
    });
  } catch (err) {
    res.status(500).json({ message: "Booking failed", error: err.message });
  }
};

// ✅ Extend booking by 15 minutes
const extendSlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const slot = await Slot.findOne({ slotId });

    if (!slot || slot.status !== "booked") {
      return res.status(404).json({ message: "Slot not found or not booked" });
    }

    const now = new Date();
    if (now > slot.expiresAt) {
      return res.status(400).json({
        message: "❌ Booking expired. Cannot extend.",
      });
    }

    slot.expiresAt = new Date(slot.expiresAt.getTime() + 15 * 60000);
    slot.graceExtended = true;

    // ✅ Update history
    const last = slot.bookingHistory[slot.bookingHistory.length - 1];
    if (last) {
      last.expiresAt = slot.expiresAt;
      last.graceUsed = true;
    }

    await slot.save();
    res.json({ message: "✅ Extended by 15 min", expiresAt: slot.expiresAt });
  } catch (err) {
    res.status(500).json({ message: "Extend failed", error: err.message });
  }
};

// ✅ Cancel booking
const cancelSlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const userId = req.query.userId || req.body.userId;

    const slot = await Slot.findOne({ slotId });

    if (!slot || slot.status !== "booked") {
      return res.status(404).json({ message: "Slot not booked" });
    }

    if (slot.bookedBy.toString() !== userId) {
      return res.status(403).json({ message: "You cannot cancel this booking" });
    }

    slot.status = "available";
    slot.bookedAt = null;
    slot.expiresAt = null;
    slot.scheduledFor = null;
    slot.bookedBy = null;
    slot.nearLift = false;
    slot.graceExtended = false;

    const last = slot.bookingHistory[slot.bookingHistory.length - 1];
    if (last) {
      last.cancelledAt = new Date();
      last.cancelled = true;
    }

    await slot.save();
    return res.json({ message: "✅ Booking cancelled", slotId });
  } catch (err) {
    res.status(500).json({ message: "Cancel failed", error: err.message });
  }
};

module.exports = { getSlots, bookSlot, extendSlot, cancelSlot };
