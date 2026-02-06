const Post = require("../models/Post");
const cloudinary = require('../config/cloudinary');

// Get all posts
exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// Create a post with optional images
exports.createPost = async (req, res) => {
    try {
        const { title, content, category } = req.body;
        
        // Upload images to Cloudinary if provided
        const imageUrls = [];
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const b64 = Buffer.from(file.buffer).toString('base64');
                const dataURI = `data:${file.mimetype};base64,${b64}`;
                
                const result = await cloudinary.uploader.upload(dataURI, {
                    folder: 'community_posts',
                    resource_type: 'auto'
                });
                
                imageUrls.push(result.secure_url);
            }
        }
        
        const newPost = new Post({
            authorId: req.user._id,
            authorName: req.user.username,
            authorRole: req.user.role,
            title,
            content,
            category,
            images: imageUrls
        });
        
        await newPost.save();
        res.status(201).json(newPost);
    } catch (err) {
        console.error('Post creation error:', err);
        res.status(500).json({ msg: err.message });
    }
};

// Add a comment to a post
exports.addComment = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ msg: "Post not found" });

        const comment = {
            authorId: req.user._id,
            authorName: req.user.username,
            content: req.body.content
        };

        post.comments.push(comment);
        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// Like/unlike a post
exports.toggleLike = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ msg: "Post not found" });

        if (post.likes.includes(req.user._id)) {
            post.likes = post.likes.filter(id => id.toString() !== req.user._id.toString());
        } else {
            post.likes.push(req.user._id);
        }

        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

// Delete a post
exports.deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ msg: "Post not found" });

        if (post.authorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ msg: "Not authorized" });
        }

        await Post.findByIdAndDelete(req.params.id);
        res.json({ msg: "Post deleted" });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};
