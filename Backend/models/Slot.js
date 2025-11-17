// const mongoose = require("mongoose");

// const slotSchema = new mongoose.Schema({
//   slotId: { type: String, required: true, unique: true }, // e.g., A1, B2
//   location: { type: String }, // e.g., "Near Lift 1", "EV Zone"
//   status: { type: String, enum: ["available", "booked"], default: "available" },

//   bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
//   bookedAt: { type: Date, default: null },
//   expiresAt: { type: Date, default: null },
//   graceExtended: { type: Boolean, default: false },

//   type: { type: String, enum: ["regular", "ev", "disabled"], default: "regular" },
//   nearLift: { type: Boolean, default: false },

//   pricePerHour: { type: Number, default: 50 },
//   peakPricingMultiplier: { type: Number, default: 1.2 }, // optional peak multiplier

//   vehicleType: { type: String, enum: ["regular", "ev"], default: "regular" },
//   needsCharging: { type: Boolean, default: false },

//   bookingHistory: {
//     type: [
//       {
//         user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//         bookedAt: Date,
//         expiresAt: Date,
//         cost: Number,
//         vehicleType: { type: String, enum: ["regular", "ev"] },
//         graceUsed: { type: Boolean, default: false },
//       },
//     ],
//     default: [],
//   },
// });

// module.exports = mongoose.model("Slot", slotSchema);

const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    slotId: { type: String, required: true, unique: true }, // e.g., R1, EV3, D2

    type: {
      type: String,
      enum: ["regular", "ev", "disabled"],
      default: "regular",
    },

    location: { type: String, default: "" }, // optional: near lift, zone A, etc.
    nearLift: { type: Boolean, default: false },

    status: {
      type: String,
      enum: ["available", "booked"],
      default: "available",
    },

    // ----------- Booking Info -----------
    bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

    bookedAt: { type: Date, default: null },
    expiresAt: { type: Date, default: null },

    // For future booking support
    scheduledFor: { type: Date, default: null }, // ✅ user selects future booking time

    graceExtended: { type: Boolean, default: false },

    // ----------- Pricing Info -----------
    pricePerHour: { type: Number, default: 50 }, // base price
    peakPricingMultiplier: { type: Number, default: 1.0 }, // 1.2 during peak

    needsCharging: { type: Boolean, default: false }, // EV charging add-on

    // ----------- Booking History -----------
    bookingHistory: {
      type: [
        {
          user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
          bookedAt: Date,
          expiresAt: Date,
          scheduledFor: Date, // ✅ future booking tracking
          cost: Number,
          vehicleType: { type: String, enum: ["regular", "ev"] },
          graceUsed: { type: Boolean, default: false },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Slot", slotSchema);