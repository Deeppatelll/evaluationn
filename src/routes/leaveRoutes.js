const express = require("express");
const router = express.Router();

const leaveController = require("../controllers/leaveController");

router.post("/apply", leaveController.applyLeave);
router.get("/my/:userId", leaveController.getMyLeaves);

module.exports = router;