const mongoose = require("mongoose");

const CropSchema = new mongoose.Schema({
    farmerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    farmerName: String,
    cropName: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        default: "kg"
    },
    pricePerUnit: {
        type: Number,
        required: true
    },
    description: String,
    images: [{
        type: String  // Cloudinary image URLs
    }],
    location: String,
    status: {
        type: String,
        enum: ["available", "sold_out"],
        default: "available"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Crop", CropSchema);

