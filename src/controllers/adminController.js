const adminModel = require("../models/adminModel");

const checkAdmin = (req, res) => {
  const role = req.headers["x-role"];

  if (role !== "admin") {
    return res.status(403).json({
      message: "Admin access only",
    });
  }

  return true;
};

const getUsers = (req, res) => {
  if (!checkAdmin(req, res)) return;

  const { search } = req.query;

  if (search) {
    adminModel.searchUsers(search, (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Error searching users",
          error: err.message,
        });
      }

      res.status(200).json({
        message: "Users found successfully",
        data: result,
      });
    });
  } else {
    adminModel.getAllUsers((err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Error fetching users",
          error: err.message,
        });
      }

      res.status(200).json({
        message: "Users fetched successfully",
        data: result,
      });
    });
  }
};

const getLeaves = (req, res) => {
  if (!checkAdmin(req, res)) return;

  adminModel.getAllLeaves((err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching leaves",
        error: err.message,
      });
    }

    res.status(200).json({
      message: "Leaves fetched successfully",
      data: result,
    });
  });
};

const approveLeave = (req, res) => {
  if (!checkAdmin(req, res)) return;

  const { id } = req.params;

  adminModel.updateLeaveStatus(id, "approved", (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error approving leave",
        error: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Leave not found",
      });
    }

    res.status(200).json({
      message: "Leave approved successfully",
    });
  });
};

const rejectLeave = (req, res) => {
  if (!checkAdmin(req, res)) return;

  const { id } = req.params;

  adminModel.updateLeaveStatus(id, "rejected", (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error rejecting leave",
        error: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Leave not found",
      });
    }

    res.status(200).json({
      message: "Leave rejected successfully",
    });
  });
};

module.exports = {
  getUsers,
  getLeaves,
  approveLeave,
  rejectLeave,
};