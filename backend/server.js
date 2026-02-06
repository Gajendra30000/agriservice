require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const connectDB = require("./config/db");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const { initSocket } = require("./socket");

// Routes
const authRoutes = require("./routes/auth");
const aiRoutes = require("./routes/aiRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const farmRoutes = require("./routes/farmRoutes");
const adminRoutes = require("./routes/adminRoutes");
const marketRoutes = require("./routes/marketRoutes");
const diagnosisRoutes = require("./routes/diagnosisRoutes");
const schemeRoutes = require("./routes/schemeRoutes");
const chatRoutes = require("./routes/chatRoutes");
const marketplaceRoutes = require("./routes/marketplaceRoutes");
const communityRoutes = require("./routes/communityRoutes");

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

// DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Auto Admin create
mongoose.connection.once("open", async () => {
    try {
        const adminEmail = "admin@gmail.com";
        const adminExists = await User.findOne({ email: adminEmail });

        if (!adminExists) {
            const hashedPassword = await bcrypt.hash("admin", 10);
            const adminUser = new User({
                username: "Super Admin",
                email: adminEmail,
                password: hashedPassword,
                role: "admin",
            });
            await adminUser.save();
            console.log("👑 Admin Account Created: admin@gmail.com / admin");
        } else {
            console.log("✅ Admin Account Already Exists");
        }
    } catch (err) {
        console.error("Admin creation failed:", err);
    }
});

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/farm", farmRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/diagnosis", diagnosisRoutes);
app.use("/api/schemes", schemeRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/marketplace", marketplaceRoutes);
app.use("/api/community", communityRoutes);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on PORT ${PORT}`));