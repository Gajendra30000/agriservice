const express = require("express");
const router = express.Router();
const farmController = require('../controllers/farmController');

// GET /api/farm/health?farmerId=
router.get("/health", farmController.getFarmHealth);

// GET /api/tasks/today?farmerId=
router.get("/tasks/today", farmController.getTodayTasks);

module.exports = router;