const db = require("../config/db");

const findUserByEmail = (email, callback) => {
  const sql = "SELECT * FROM user WHERE email = ?";
  db.query(sql, [email], callback);
};

const createUser = (name, email, password, role, callback) => {
  const sql = "INSERT INTO user (name, email, password, role) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, password, role], callback);
};

module.exports = {
  findUserByEmail,
  createUser,
};