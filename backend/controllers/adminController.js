const User = require("../models/User");
const Order = require("../models/Order");

// Get admin dashboard statistics
exports.getStats = async (req, res) => {
    try {
        const totalFarmers = await User.countDocuments({ role: "farmer" });
        const totalAdmins = await User.countDocuments({ role: "admin" });
        const totalOrders = await Order.countDocuments({ status: "paid" });

        res.json({
            totalFarmers,
            totalAdmins,
            totalOrders,
            systemHealth: "100%",
        });
    } catch (err) {
        console.error("STATS ERROR:", err);
        res.status(500).json({ msg: "Stats error", error: err.message });
    }
};

// Get recent activity
exports.getActivity = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 }).limit(5);
        const activity = [];
        users.forEach((u) => {
            activity.push({
                type: "user",
                text: `New user registered: ${u.username} (${u.role})`,
                time: u.createdAt,
            });
        });
        res.json({ activity });
    } catch (err) {
        res.status(500).json({ msg: "Activity error", error: err.message });
    }
};

// Get all users
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json(
            users.map((u) => ({
                _id: u._id,
                name: u.username,
                email: u.email,
                role: u.role,
                status: u.isBlocked ? "Blocked" : "Active",
                joinDate: u.createdAt.toISOString().split("T")[0],
            }))
        );
    } catch (err) {
        res.status(500).json({ msg: "Users error", error: err.message });
    }
};

// Block/unblock user
exports.toggleUserStatus = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ msg: "User not found" });
        user.isBlocked = !user.isBlocked;
        await user.save();
        res.json({ msg: "User status updated" });
    } catch (err) {
        res.status(500).json({ msg: "Update user status error", error: err.message });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ msg: "User deleted" });
    } catch (err) {
        res.status(500).json({ msg: "Delete user error", error: err.message });
    }
};

// Get all orders
exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ msg: "Orders fetch error", error: err.message });
    }
};
