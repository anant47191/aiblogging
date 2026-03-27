// models/Blog.js — Mongoose schema for blog storage
const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema(
  {
    keyword: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    tone: { type: String, enum: ["Professional", "Casual", "Conversational"], default: "Professional" },
    title: { type: String, required: true },
    metaDescription: { type: String },
    content: { type: String, required: true },    // Full markdown/HTML blog body
    faqs: [{ question: String, answer: String }],
    cta: { type: String },
    seoScore: { type: Number, default: 0 },
    keywordDensity: { type: Number, default: 0 },
    readabilityScore: { type: Number, default: 0 },
    suggestions: [String],
    wordCount: { type: Number, default: 0 },
    published: { type: Boolean, default: false },
    publishedTo: { type: String },               // "medium" | "wordpress" | null
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", BlogSchema);
