const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const Slot = require("../models/Slot");

dotenv.config();

// Dummy admin credentials
const ADMIN = {
  email: "andy@gmail.com",
  password: "2005",
};

// Generate JWT
const generateToken = (email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// Admin Login Controller
const adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN.email && password === ADMIN.password) {
    const token = generateToken(email);
    return res.json({
      success: true,
      message: "Login successful",
      token,
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid admin credentials",
  });
};

// Dashboard Data Controller
const getDashboard = async (req, res) => {
  try {
    const slots = await Slot.find();

    const total = slots.length;
    const booked = slots.filter((s) => s.status === "booked").length;
    const occupancyRate = ((booked / total) * 100).toFixed(1);

    res.json({
      summary: { total, booked, occupancyRate },
      slots,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { adminLogin, getDashboard };
