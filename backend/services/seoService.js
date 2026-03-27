// services/seoService.js — Pure analysis logic (no AI calls needed)

// ─── Count syllables heuristic ────────────────────────────────────────────────
function countSyllables(word) {
  word = word.toLowerCase().replace(/[^a-z]/g, "");
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "");
  word = word.replace(/^y/, "");
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

// ─── Flesch Reading Ease (0–100, higher = easier) ────────────────────────────
function fleschReadingEase(text) {
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 3);
  const words = text.split(/\s+/).filter((w) => w.trim().length > 0);
  const syllableCount = words.reduce((sum, w) => sum + countSyllables(w), 0);

  if (sentences.length === 0 || words.length === 0) return 0;

  const avgSentenceLength = words.length / sentences.length;
  const avgSyllablesPerWord = syllableCount / words.length;

  const score = 206.835 - 1.015 * avgSentenceLength - 84.6 * avgSyllablesPerWord;
  return Math.max(0, Math.min(100, Math.round(score)));
}

// ─── Keyword density (%) ─────────────────────────────────────────────────────
function keywordDensity(text, keyword) {
  const words = text.toLowerCase().split(/\s+/);
  const kwWords = keyword.toLowerCase().split(/\s+/);
  if (words.length === 0 || kwWords.length === 0) return 0;

  let count = 0;
  for (let i = 0; i <= words.length - kwWords.length; i++) {
    if (kwWords.every((kw, j) => words[i + j].replace(/[^a-z0-9]/g, "") === kw.replace(/[^a-z0-9]/g, ""))) {
      count++;
    }
  }
  return parseFloat(((count / words.length) * 100).toFixed(2));
}

// ─── Word count (exclude markdown symbols) ───────────────────────────────────
function wordCount(text) {
  return text
    .replace(/[#*`_\[\]()>]/g, " ")
    .split(/\s+/)
    .filter((w) => w.trim().length > 0).length;
}

// ─── SEO score composite (out of 100) ────────────────────────────────────────
function calcSeoScore(text, keyword, title, metaDescription, readability) {
  let score = 0;
  const kd = keywordDensity(text, keyword);
  const wc = wordCount(text);

  // Keyword in title (15 pts)
  if (title && title.toLowerCase().includes(keyword.toLowerCase())) score += 15;

  // Keyword in meta description (10 pts)
  if (metaDescription && metaDescription.toLowerCase().includes(keyword.toLowerCase())) score += 10;

  // Keyword density 1-3% (20 pts)
  if (kd >= 1 && kd <= 3) score += 20;
  else if (kd > 0.5 && kd < 5) score += 10;

  // Word count (20 pts)
  if (wc >= 800) score += 20;
  else if (wc >= 500) score += 12;
  else if (wc >= 300) score += 6;

  // Readability (20 pts)
  if (readability >= 60) score += 20;
  else if (readability >= 40) score += 12;
  else if (readability >= 20) score += 6;

  // Has H2 headings (10 pts)
  if ((text.match(/^##\s/gm) || []).length >= 2) score += 10;

  // Meta description length 140-165 chars (5 pts)
  if (metaDescription && metaDescription.length >= 120 && metaDescription.length <= 165) score += 5;

  return Math.min(100, score);
}

// ─── Improvement suggestions ─────────────────────────────────────────────────
function buildSuggestions(text, keyword, title, metaDescription, kd, wc, readability) {
  const suggestions = [];

  if (!title?.toLowerCase().includes(keyword.toLowerCase()))
    suggestions.push(`Add the keyword "${keyword}" to your H1 title.`);

  if (!metaDescription?.toLowerCase().includes(keyword.toLowerCase()))
    suggestions.push("Include the primary keyword in the meta description.");

  if (kd < 1) suggestions.push(`Keyword density is ${kd}% — aim for 1–3% for better SEO.`);
  if (kd > 3.5) suggestions.push(`Keyword density is ${kd}% — reduce keyword stuffing (keep under 3.5%).`);

  if (wc < 800) suggestions.push(`Blog is only ${wc} words — target 800+ words for better ranking.`);

  if (readability < 50) suggestions.push("Improve readability: use shorter sentences and simpler vocabulary.");

  const h2Count = (text.match(/^##\s/gm) || []).length;
  if (h2Count < 3) suggestions.push("Add more H2 section headings (aim for 4–6) to improve structure.");

  if (!text.includes("- ") && !text.match(/^\d+\./m))
    suggestions.push("Add bullet points or numbered lists to boost scannability.");

  if (metaDescription && metaDescription.length > 165)
    suggestions.push("Meta description is too long — keep it under 165 characters.");

  if (suggestions.length === 0) suggestions.push("Great job! Your content is well-optimized.");

  return suggestions;
}

// ─── Main analyze function ────────────────────────────────────────────────────
function analyzeSEO(content, keyword, title, metaDescription) {
  const plainText = content.replace(/[#*`_[\]()>]/g, " ");
  const readability = fleschReadingEase(plainText);
  const kd = keywordDensity(plainText, keyword);
  const wc = wordCount(content);
  const seoScore = calcSeoScore(content, keyword, title, metaDescription, readability);
  const suggestions = buildSuggestions(content, keyword, title, metaDescription, kd, wc, readability);

  return {
    seoScore,
    keywordDensity: kd,
    readabilityScore: readability,
    wordCount: wc,
    suggestions,
  };
}

module.exports = { analyzeSEO };
