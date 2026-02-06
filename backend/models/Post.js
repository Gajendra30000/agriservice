const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
    authorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    authorName: String,
    authorRole: String,
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    images: [{
        type: String  // Cloudinary image URLs
    }],
    category: {
        type: String,
        enum: ["question", "tip", "news", "help"],
        default: "question"
    },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    comments: [{
        authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        authorName: String,
        content: String,
        createdAt: { type: Date, default: Date.now }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Post", PostSchema);

