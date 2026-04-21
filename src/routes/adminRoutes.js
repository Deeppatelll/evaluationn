const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

router.get("/users", adminController.getUsers);
router.get("/leaves", adminController.getLeaves);
router.put("/leaves/approve/:id", adminController.approveLeave);
router.put("/leaves/reject/:id", adminController.rejectLeave);

module.exports = router;