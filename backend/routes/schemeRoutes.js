const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const schemeController = require('../controllers/schemeController');

router.get('/', schemeController.getSchemes);
router.post('/check', auth, schemeController.checkEligibility);

module.exports = router;
