// seedSlots.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Slot = require("./models/Slot"); // make sure path is correct

dotenv.config();

// MongoDB connect
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected for Seeding"))
  .catch((err) => console.error("❌ DB connection error:", err));

const seedSlots = async () => {
  try {
    // Clear old slots if any
    await Slot.deleteMany();

    const slots = [];

    // Add 10 regular slots
    for (let i = 1; i <= 10; i++) {
      slots.push({
        slotId: `R${i}`,
        type: "regular",
        status: "available",
        pricePerHour: 50,
      });
    }

    // Add 5 EV slots
    for (let i = 1; i <= 5; i++) {
      slots.push({
        slotId: `EV${i}`,
        type: "ev",
        status: "available",
        pricePerHour: 70,
      });
    }

    // Add 3 disabled slots
    for (let i = 1; i <= 3; i++) {
      slots.push({
        slotId: `D${i}`,
        type: "disabled",
        nearLift: true,
        status: "available",
        pricePerHour: 40,
      });
    }

    await Slot.insertMany(slots);
    console.log("✅ Slots seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
};

seedSlots();
