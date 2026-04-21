const db = require("../config/db");

const applyLeave = (userId, leaveStart, leaveEnd, reason, callback) => {
  const sql =
    "INSERT INTO leaves (user_id, leave_start, leave_end, reason) VALUES (?, ?, ?, ?)";
    db.query(sql, [userId, leaveStart, leaveEnd, reason], callback);
};

const getLeavesByUserId = (userId, callback) => {
  const sql = "SELECT * FROM leaves WHERE user_id = ? ORDER BY created_at DESC";
  db.query(sql, [userId], callback);
};

module.exports = {
  applyLeave,
  getLeavesByUserId,
};