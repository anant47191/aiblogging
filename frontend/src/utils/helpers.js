// utils/helpers.js

// Copy text to clipboard
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// Download text as file
export function downloadText(content, filename) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// Download blog as PDF via browser print
export function downloadPDF(title) {
  const printArea = document.getElementById("blog-preview-content");
  if (!printArea) return;
  const win = window.open("", "_blank");
  win.document.write(`
    <html>
      <head>
        <title>${title || "Blog"}</title>
        <style>
          body { font-family: Georgia, serif; max-width: 800px; margin: 40px auto; line-height: 1.8; color: #1a1a1a; }
          h1 { font-size: 2rem; margin-bottom: 0.5rem; }
          h2 { font-size: 1.5rem; margin-top: 2rem; border-bottom: 1px solid #ddd; padding-bottom: 0.25rem; }
          h3 { font-size: 1.2rem; margin-top: 1.5rem; }
          p { margin: 1rem 0; }
          ul, ol { margin: 1rem 0; padding-left: 1.5rem; }
          li { margin: 0.25rem 0; }
          strong { font-weight: 700; }
        </style>
      </head>
      <body>${printArea.innerHTML}</body>
    </html>
  `);
  win.document.close();
  win.print();
}

// SEO score color
export function scoreColor(score) {
  if (score >= 75) return "#10b981"; // green
  if (score >= 50) return "#f59e0b"; // amber
  return "#f43f5e"; // red
}

// Readability label
export function readabilityLabel(score) {
  if (score >= 70) return "Very Easy";
  if (score >= 60) return "Easy";
  if (score >= 50) return "Fairly Easy";
  if (score >= 30) return "Difficult";
  return "Very Difficult";
}

// Parse sections from markdown
export function parseSections(markdown) {
  const sections = [];
  const lines = markdown.split("\n");
  let current = null;

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)/);
    if (h2) {
      if (current) sections.push(current);
      current = { title: h2[1], content: line + "\n" };
    } else if (current) {
      current.content += line + "\n";
    }
  }
  if (current) sections.push(current);
  return sections;
}
