const jwt = require("jsonwebtoken");
const User = require("../models/User");

const auth = async(req, res, next) => {
    try {
        const header = req.headers.authorization || "";
        const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;

        if (!token) {
            return res.status(401).json({ msg: "No token, authorization denied" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
        
        // Fetch the full user object from database
        const user = await User.findById(decoded.id).select('-password');
        if (!user) {
            return res.status(401).json({ msg: "User not found" });
        }
        
        req.user = user; // Full user object with _id, username, email, role, etc.
        next();
    } catch (err) {
        return res.status(401).json({ msg: "Token is not valid" });
    }
};

const isAdmin = async(req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({ msg: "Admin access only" });
    }
    next();
};

module.exports = { auth, isAdmin };