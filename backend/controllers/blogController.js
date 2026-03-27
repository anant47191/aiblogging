// controllers/blogController.js — Request handlers
const { generateBlog, humanizeContent, regenerateSection } = require("../services/aiService");
const { analyzeSEO } = require("../services/seoService");
const mongoose = require("mongoose");

// Try to load Blog model; gracefully degrade if no DB
let Blog;
try {
  Blog = require("../models/Blog");
} catch {
  Blog = null;
}

// ─── POST /api/blog/generate ──────────────────────────────────────────────────
async function generate(req, res) {
  const { keyword, audience, tone } = req.body;

  if (!keyword || !audience || !tone) {
    return res.status(400).json({ error: "keyword, audience, and tone are required." });
  }

  try {
    // 1. Generate blog via AI
    const blogData = await generateBlog(keyword, audience, tone);

    // 2. Run SEO analysis immediately
    const seo = analyzeSEO(blogData.content, keyword, blogData.title, blogData.metaDescription);

    const result = { ...blogData, ...seo, keyword, audience, tone };

    // 3. Persist to DB if available
    if (Blog && mongoose.connection.readyState === 1) {
      const saved = await Blog.create({ ...result });
      result._id = saved._id;
      result.createdAt = saved.createdAt;
    }

    res.json({ success: true, data: result });
  } catch (err) {
    console.error("Generate error:", err.message);
    res.status(500).json({ error: err.message || "Blog generation failed." });
  }
}

// ─── POST /api/blog/humanize ──────────────────────────────────────────────────
async function humanize(req, res) {
  const { content, keyword, title, metaDescription } = req.body;
  if (!content) return res.status(400).json({ error: "content is required." });

  try {
    const humanized = await humanizeContent(content);
    const seo = analyzeSEO(humanized, keyword || "", title || "", metaDescription || "");
    res.json({ success: true, content: humanized, ...seo });
  } catch (err) {
    console.error("Humanize error:", err.message);
    res.status(500).json({ error: err.message });
  }
}

// ─── POST /api/blog/regenerate-section ───────────────────────────────────────
async function regenerate(req, res) {
  const { sectionTitle, sectionContent, keyword, fullContent, title, metaDescription } = req.body;
  if (!sectionTitle || !sectionContent) {
    return res.status(400).json({ error: "sectionTitle and sectionContent are required." });
  }

  try {
    const newSection = await regenerateSection(sectionTitle, sectionContent);

    // Replace section in full content and re-analyze
    let updatedContent = fullContent || sectionContent;
    if (fullContent) {
      // Simple regex replace of the section
      const escaped = sectionTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(#{1,3}\\s*${escaped}[\\s\\S]*?)(?=#{1,3}\\s|$)`, "i");
      updatedContent = fullContent.replace(regex, newSection + "\n\n");
    }

    const seo = analyzeSEO(updatedContent, keyword || "", title || "", metaDescription || "");
    res.json({ success: true, newSection, updatedContent, ...seo });
  } catch (err) {
    console.error("Regenerate error:", err.message);
    res.status(500).json({ error: err.message });
  }
}

// ─── GET /api/blog/history ────────────────────────────────────────────────────
async function history(req, res) {
  if (!Blog || mongoose.connection.readyState !== 1) return res.json({ success: true, data: [] });

  try {
    const blogs = await Blog.find({}, "-content -faqs")
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ success: true, data: blogs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// ─── GET /api/blog/:id ────────────────────────────────────────────────────────
async function getOne(req, res) {
  if (!Blog || mongoose.connection.readyState !== 1) return res.status(404).json({ error: "Database not available." });

  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: "Blog not found." });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// ─── PATCH /api/blog/:id ──────────────────────────────────────────────────────
async function updateOne(req, res) {
  if (!Blog || mongoose.connection.readyState !== 1) return res.status(404).json({ error: "Database not available." });

  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!blog) return res.status(404).json({ error: "Blog not found." });
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// ─── POST /api/blog/:id/publish ───────────────────────────────────────────────
async function publish(req, res) {
  const { platform } = req.body; // "medium" | "wordpress"

  // Simulate publish (mock)
  await new Promise((r) => setTimeout(r, 1200)); // fake network delay

  const mockUrls = {
    medium: `https://medium.com/@aiblogengine/${Date.now()}`,
    wordpress: `https://myblog.wordpress.com/?p=${Date.now()}`,
  };

  if (Blog && mongoose.connection.readyState === 1 && req.params.id !== "temp") {
    await Blog.findByIdAndUpdate(req.params.id, {
      published: true,
      publishedTo: platform,
    });
  }

  res.json({
    success: true,
    message: `Simulated publish to ${platform} successful!`,
    url: mockUrls[platform] || "#",
  });
}

module.exports = { generate, humanize, regenerate, history, getOne, updateOne, publish };
