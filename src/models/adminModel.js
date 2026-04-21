const db = require("../config/db");

// Get all users
const getAllUsers = (callback) => {
  const sql = "SELECT id, name, email, role FROM `user`";
  db.query(sql, callback);
};

// Search users by name
const searchUsers = (search, callback) => {
  const sql = "SELECT id, name, email, role FROM `user` WHERE name LIKE ?";
  db.query(sql, [`%${search}%`], callback);
};

// Get all leaves
const getAllLeaves = (callback) => {
  const sql = "SELECT * FROM leaves";
  db.query(sql, callback);
};

// Approve or reject leave from admin 
const updateLeaveStatus = (id, status, callback) => {
  const sql = "UPDATE leaves SET status = ? WHERE id = ?";
  db.query(sql, [status, id], callback);
};

module.exports = {
  getAllUsers,
  searchUsers,
  getAllLeaves,
  updateLeaveStatus,
};