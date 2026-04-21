const leaveModel = require("../models/leaveModel");

const applyLeave = (req, res) => {
  const { userId, leaveStart, leaveEnd, reason } = req.body;

  if (!userId || !leaveStart || !leaveEnd || !reason) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const today = new Date();
  const startDate = new Date(leaveStart);

  today.setHours(0, 0, 0, 0);
  startDate.setHours(0, 0, 0, 0);

  if (startDate < today) {
    return res.status(400).json({
      message: "Leave start date must be today or future date",
    });
  }

  leaveModel.applyLeave(userId, leaveStart, leaveEnd, reason, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error applying leave",
        error: err.message,
      });
    }

    res.status(201).json({
      message: "Leave applied successfully",
      leaveId: result.insertId,
    });
  });
};

const getMyLeaves = (req, res) => {
  const { userId } = req.params;

  leaveModel.getLeavesByUserId(userId, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching leaves",
        error: err.message,
      });
    }

    res.status(200).json({
      message: "Leave history fetched successfully",
      data: result,
    });
  });
};

module.exports = {
  applyLeave,
  getMyLeaves,
};