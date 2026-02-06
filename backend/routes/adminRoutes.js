// backend/routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const { auth, isAdmin } = require("../middleware/auth");
const adminController = require('../controllers/adminController');

// Admin Dashboard Stats
router.get("/stats", auth, isAdmin, adminController.getStats);

// Recent Activity
router.get("/activity", auth, isAdmin, adminController.getActivity);

// User Management
router.get("/users", auth, isAdmin, adminController.getUsers);
router.patch("/users/:id/status", auth, isAdmin, adminController.toggleUserStatus);
router.delete("/users/:id", auth, isAdmin, adminController.deleteUser);

// Orders
router.get("/orders", auth, isAdmin, adminController.getOrders);

module.exports = router;
