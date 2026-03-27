const { getJson } = require("serpapi");

// Fetch top organic results + related searches for a keyword
async function fetchSerpData(keyword) {
  try {
    const data = await getJson({
      engine: "google",
      q: keyword,
      api_key: process.env.SERP_API_KEY,
      num: 5,
    });

    const topResults = (data.organic_results || []).slice(0, 5).map((r) => ({
      title: r.title,
      snippet: r.snippet,
      link: r.link,
    }));

    const relatedSearches = (data.related_searches || []).map((r) => r.query).slice(0, 8);

    const peopleAlsoAsk = (data.related_questions || []).map((q) => q.question).slice(0, 5);

    return { topResults, relatedSearches, peopleAlsoAsk };
  } catch (err) {
    console.error("SerpAPI error:", err.message);
    return { topResults: [], relatedSearches: [], peopleAlsoAsk: [] };
  }
}

module.exports = { fetchSerpData };
