const express = require("express");
const { bookSlot, extendSlot, cancelSlot ,getSlots} = require("../controllers/slotController");

const router = express.Router();
router.get("/", getSlots); 
router.post("/book", bookSlot);
router.put("/extend/:slotId", extendSlot);
router.delete("/cancel/:slotId", cancelSlot); // ✅ new cancel route

module.exports = router;
