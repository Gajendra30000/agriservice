const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const chatController = require('../controllers/chatController');

// General Farming Chatbot
router.post('/message', auth, chatController.sendMessage);

module.exports = router;
