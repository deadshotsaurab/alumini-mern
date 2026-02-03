import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";

// -------------------
// Environment Setup
// -------------------
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/alumni_db";

// -------------------
// Enhanced Middleware
// -------------------
app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"], // ✅ Multiple origins for safety
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

// -------------------
// MongoDB Connection with Better Error Handling
// -------------------
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1); // Exit if DB connection fails
  });

// -------------------
// Root Route
// -------------------
app.get("/", (req, res) => {
  res.json({ 
    message: "🎓 Pondicherry University Alumni Backend is running successfully!",
    timestamp: new Date().toISOString(),
    status: "active"
  });
});

// -------------------
// User Schema & Model
// -------------------
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"] },
    email: { 
      type: String, 
      required: [true, "Email is required"], 
      unique: true,
      lowercase: true,
      trim: true
    },
    password: { type: String, required: [true, "Password is required"] },
    userType: { type: String, enum: ["student", "faculty", "alumni"], required: true },
    course_id: { type: String, default: "" },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

// -------------------
// Enhanced Routes
// -------------------

// ✅ Health Check Route
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "OK", 
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
    timestamp: new Date().toISOString()
  });
});

// ✅ Signup Route
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password, userType, course_id } = req.body;

    // Enhanced validation
    if (!name?.trim() || !email?.trim() || !password || !userType) {
      return res.status(400).json({ 
        error: "All fields are required",
        details: "Name, email, password, and userType are mandatory"
      });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    // Password strength check
    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ 
        email: true, 
        message: "Email already exists" 
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12); // Increased salt rounds
    const newUser = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      userType,
      course_id: course_id?.trim() || "",
    });
    
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        userType: newUser.userType
      }
    });
  } catch (err) {
    console.error("Signup error:", err);
    
    if (err.code === 11000) {
      return res.status(409).json({ error: "Email already exists" });
    }
    
    res.status(500).json({ 
      error: "Internal server error",
      details: process.env.NODE_ENV === "development" ? err.message : undefined
    });
  }
});

// ✅ Login Route
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ 
      error: "Internal server error",
      details: process.env.NODE_ENV === "development" ? err.message : undefined
    });
  }
});

// ✅ Get all users (for testing/admin)
app.get("/api/auth/users", async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ 
      success: true,
      count: users.length,
      users 
    });
  } catch (err) {
    console.error("Fetch users error:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// ✅ Test Route
app.get("/api/test", (req, res) => {
  res.json({ 
    success: true,
    message: "Backend API is working perfectly!",
    timestamp: new Date().toISOString()
  });
});

// -------------------
// Error Handling Middleware
// -------------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: "Something went wrong!",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
});

// 404 Handler
app.use("*", (req, res) => {
  res.status(404).json({ 
    error: "Route not found",
    path: req.originalUrl 
  });
});

// -------------------
// Graceful Shutdown
// -------------------
process.on("SIGINT", async () => {
  console.log("🛑 Shutting down gracefully...");
  await mongoose.connection.close();
  process.exit(0);
});

// -------------------
// Start Server
// -------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🎯 Frontend: http://localhost:5173`);
});