const authModel = require("../models/authModel");

const register = (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email and password are required",
    });
  }

  authModel.findUserByEmail(email, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error checking user",
        error: err.message,
      });
    }

    if (result.length > 0) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    const userRole = role || "user";

    authModel.createUser(name, email, password, userRole, (createErr, createResult) => {
      if (createErr) {
        return res.status(500).json({
          message: "Error creating user",
          error: createErr.message,
        });
      }

      res.status(201).json({
        message: "User registered successfully",
        userId: createResult.insertId,
      });
    });
  });
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  authModel.findUserByEmail(email, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error logging in",
        error: err.message,
      });
    }

    if (result.length === 0) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const user = result[0];

    if (user.password !== password) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  });
};

module.exports = {
  register,
  login,
};