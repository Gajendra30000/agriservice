const express = require("express");
const router = express.Router();
const multer = require('multer');
const { auth } = require("../middleware/auth");
const marketplaceController = require('../controllers/marketplaceController');

const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Get all available crops
router.get("/crops", marketplaceController.getCrops);

// List a new crop
router.post("/list", auth, upload.single('image'), marketplaceController.listCrop);

// Delete a crop
router.delete("/crops/:id", auth, marketplaceController.deleteCrop);

// Create Razorpay order
router.post("/create-order", auth, marketplaceController.createOrder);

// Verify Payment
router.post("/verify-payment", auth, marketplaceController.verifyPayment);

// Get My Purchases
router.get("/my-purchases", auth, marketplaceController.getMyPurchases);

module.exports = router;
