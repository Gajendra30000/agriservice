const express = require("express");
const router = express.Router();
require("dotenv").config();
const { auth } = require("../middleware/auth");
const aiController = require('../controllers/aiController');

router.post("/recommend-crop", auth, aiController.getCropRecommendations);

module.exports = router;