const express = require("express");
const { adminOnly, protect } = require("../middlewares/authMiddleware");
const { getUsers, getUserById, deleteUser } = require("../controllers/userController");

const router = express.Router();

// User Management Routes
router.get("/", protect, adminOnly, getUsers); // Get all users (Admin only)
router.get("/:id", protect, getUserById); // Get user by ID
router.delete("/:id", protect, adminOnly, deleteUser); // Delete user by ID


module.exports = router;

// this is to manage the user routes and the user management routes by the Admin 