// controllers/seoController.js
const { analyzeSEO } = require("../services/seoService");

// POST /api/seo/analyze
async function analyze(req, res) {
  const { content, keyword, title, metaDescription } = req.body;
  if (!content || !keyword) {
    return res.status(400).json({ error: "content and keyword are required." });
  }
  try {
    const result = analyzeSEO(content, keyword, title, metaDescription);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { analyze };
