const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const marketController = require('../controllers/marketController');

router.get('/current', auth, marketController.getCurrentPrices);
router.post('/predict', auth, marketController.predictPrices);

module.exports = router;
