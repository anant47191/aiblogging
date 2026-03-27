const { fetchSerpData } = require("./serpService");

async function generateBlog(keyword, audience, tone) {
  const serpData = await fetchSerpData(keyword);
  const { topResults, relatedSearches, peopleAlsoAsk } = serpData;

  if (topResults.length === 0) {
    throw new Error("No SERP data available for the keyword.");
  }

  // Build blog from SERP data
  const title = topResults[0].title || `${keyword} - Latest Insights`;
  const metaDescription = (topResults[0].snippet || "").slice(0, 160);
  const content = topResults.map((result, index) => 
    `## ${result.title}\n\n${result.snippet}\n\n[Read more](${result.link})\n`
  ).join('\n');

  const faqs = peopleAlsoAsk.slice(0, 5).map(question => ({
    question,
    answer: `Based on search results for "${keyword}", ${question.toLowerCase()}. Check the content above for more details.`
  }));

  return {
    title,
    metaDescription,
    content,
    faqs,
    cta: `Explore more about ${keyword} from reliable sources.`
  };
}

async function humanizeContent(content) {
  // Since no AI, return content as is
  return content;
}

async function regenerateSection(sectionTitle, sectionContent) {
  // Since no AI, return the section as is
  return `## ${sectionTitle}\n\n${sectionContent}`;
}

module.exports = { generateBlog, humanizeContent, regenerateSection };
