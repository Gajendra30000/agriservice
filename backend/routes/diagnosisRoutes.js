const express = require('express');
const router = express.Router();
const multer = require('multer');
const { auth } = require('../middleware/auth');
const diagnosisController = require('../controllers/diagnosisController');
const upload = multer({ storage: multer.memoryStorage() });

router.post('/analyze', auth, upload.single('image'), diagnosisController.analyzeCropDisease);

module.exports = router;
