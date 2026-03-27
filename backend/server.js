// ============================================================
// server.js — Entry point for AI Blog Engine Backend
// ============================================================
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const blogRoutes = require("./routes/blogRoutes");
const seoRoutes = require("./routes/seoRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors()); // Allow all origins for deployment
app.use(express.json({ limit: "10mb" }));

// ─── Routes ──────────────────────────────────────────────────
app.use("/api/blog", blogRoutes);
app.use("/api/seo", seoRoutes);

// ─── Health Check ─────────────────────────────────────────────
app.get("/health", (req, res) => res.json({ status: "ok", timestamp: new Date() }));

// ─── MongoDB Connection ───────────────────────────────────────
const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("✅ MongoDB connected");
    } else {
      console.warn("⚠️  No MONGODB_URI found — running without database (history disabled)");
    }
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
  }
};

connectDB();

app.listen(PORT, () => {
  console.log(`🚀 AI Blog Engine server running on http://localhost:${PORT}`);
});
