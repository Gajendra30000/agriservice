const express = require("express");
const router = express.Router();
const multer = require('multer');
const { auth } = require("../middleware/auth");
const communityController = require('../controllers/communityController');

const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Get all posts
router.get("/posts", communityController.getPosts);

// Create a post with optional images
router.post("/post", auth, upload.array('images', 5), communityController.createPost);

// Add a comment
router.post("/post/:id/comment", auth, communityController.addComment);

// Like a post
router.post("/post/:id/like", auth, communityController.toggleLike);

// Delete a post
router.delete("/post/:id", auth, communityController.deletePost);

module.exports = router;