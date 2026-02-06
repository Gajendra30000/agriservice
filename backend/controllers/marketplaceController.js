const Crop = require("../models/Crop");
const Order = require("../models/Order");
const cloudinary = require('../config/cloudinary');
const Razorpay = require("razorpay");
const crypto = require("crypto");

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Get all available crops
exports.getCrops = async (req, res) => {
    try {
        const crops = await Crop.find()
            .populate("farmerId", "username email")
            .sort({ createdAt: -1 });
        res.json(crops);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// List a new crop
exports.listCrop = async (req, res) => {
    try {
        const { cropName, quantity, unit, pricePerUnit, description, location } = req.body;

        let imageUrl = "";
        if (req.file) {
            const b64 = Buffer.from(req.file.buffer).toString('base64');
            const dataURI = `data:${req.file.mimetype};base64,${b64}`;
            
            const result = await cloudinary.uploader.upload(dataURI, {
                folder: 'crops',
                resource_type: 'auto'
            });
            
            imageUrl = result.secure_url;
        }

        const newCrop = new Crop({
            farmerId: req.user._id,
            farmerName: req.user.username,
            cropName,
            quantity,
            unit,
            pricePerUnit,
            description,
            location,
            images: imageUrl ? [imageUrl] : [],
            status: "available"
        });

        await newCrop.save();
        res.status(201).json(newCrop);
    } catch (err) {
        console.error('Crop listing error:', err);
        res.status(500).json({ msg: err.message });
    }
};

// Create Razorpay order
exports.createOrder = async (req, res) => {
    try {
        const { cropId, quantity } = req.body;

        if (!cropId || !quantity) {
            return res.status(400).json({ msg: "Crop ID and quantity are required" });
        }

        const crop = await Crop.findById(cropId);
        if (!crop) return res.status(404).json({ msg: "Crop not found" });

        const amount = crop.pricePerUnit * quantity * 100; // Amount in paise

        const options = {
            amount: amount,
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        };

        const razorpayOrder = await razorpay.orders.create(options);

        const newOrder = new Order({
            buyerId: req.user._id,
            sellerId: crop.farmerId,
            cropId: crop._id,
            cropName: crop.cropName,
            quantity: quantity,
            amount: amount / 100,
            razorpayOrderId: razorpayOrder.id,
            status: "pending"
        });

        await newOrder.save();

        res.json({
            orderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            key: process.env.RAZORPAY_KEY_ID
        });
    } catch (err) {
        console.error('Razorpay order creation error:', err);
        res.status(500).json({ msg: err.message || "Failed to create payment order" });
    }
};

// Verify Razorpay payment
exports.verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const sign = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(sign.toString())
            .digest("hex");

        if (razorpay_signature === expectedSign) {
            const order = await Order.findOne({ razorpayOrderId: razorpay_order_id });
            if (!order) return res.status(404).json({ msg: "Order not found" });

            order.status = "paid";
            order.razorpayPaymentId = razorpay_payment_id;
            order.razorpaySignature = razorpay_signature;
            await order.save();

            // Update crop quantity or status
            const crop = await Crop.findById(order.cropId);
            if (crop) {
                crop.status = "sold_out";
                await crop.save();
            }

            return res.json({ msg: "Payment verified successfully" });
        } else {
            return res.status(400).json({ msg: "Invalid signature" });
        }
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// Get user's purchases
exports.getMyPurchases = async (req, res) => {
    try {
        const orders = await Order.find({ buyerId: req.user._id, status: "paid" }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// Delete a crop listing
exports.deleteCrop = async (req, res) => {
    try {
        const { id } = req.params;
        const crop = await Crop.findById(id);
        
        if (!crop) {
            return res.status(404).json({ msg: "Crop not found" });
        }
        
        // Check if the user is the seller
        if (crop.sellerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ msg: "Not authorized to delete this crop" });
        }
        
        await Crop.findByIdAndDelete(id);
        res.json({ msg: "Crop deleted successfully" });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};
