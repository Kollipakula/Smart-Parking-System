const express = require("express");
const { adminLogin, getDashboard } = require("../controllers/adminController");

const router = express.Router();

// Admin Login Route
router.post("/login", adminLogin);

// Dashboard Route
router.get("/dashboard", getDashboard);

module.exports = router;
