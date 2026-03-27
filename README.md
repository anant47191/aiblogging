# 🚀 BlogForge — AI Blog Generation & SEO Optimization Engine

A production-ready, full-stack web application that generates SEO-optimized blog posts using AI (GPT-4o), analyzes them for SEO quality, and provides a polished editorial UI.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🤖 AI Blog Generator | GPT-4o powered — title, meta, full post, FAQs, CTA |
| 📊 SEO Analysis | Score /100, keyword density, Flesch readability |
| ✍️ Inline Editor | Edit title, meta, full markdown content |
| 🔄 Regenerate Section | Re-generate any H2 section individually |
| 🧠 Humanize Content | Strip AI-sounding phrases, add personality |
| 🌙 Dark Mode | System-aware + manual toggle |
| 📋 Copy / Download | .txt export + browser PDF print |
| 🚀 Publish Simulation | Mock Medium & WordPress publish |
| 📚 History Dashboard | Browse and re-open past blogs (requires MongoDB) |

---

## 🗂 Project Structure

```
ai-blog-engine/
├── backend/
│   ├── server.js               # Express entry point
│   ├── routes/
│   │   ├── blogRoutes.js       # /api/blog/*
│   │   └── seoRoutes.js        # /api/seo/*
│   ├── controllers/
│   │   ├── blogController.js   # Generate, humanize, publish, history
│   │   └── seoController.js    # Analyze endpoint
│   ├── services/
│   │   ├── aiService.js        # OpenAI prompt logic
│   │   └── seoService.js       # Flesch score, keyword density, scoring
│   ├── models/
│   │   └── Blog.js             # Mongoose schema
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Top nav with dark mode toggle
│   │   │   ├── TabNav.jsx          # Generate / Preview / History tabs
│   │   │   ├── InputPanel.jsx      # Keyword, audience, tone form
│   │   │   ├── BlogPreview.jsx     # Markdown preview + edit + sections
│   │   │   ├── SEOPanel.jsx        # Score, density, readability, suggestions
│   │   │   ├── HistoryDashboard.jsx # Past blogs grid
│   │   │   └── LoadingOverlay.jsx  # Full-screen AI loading state
│   │   ├── hooks/
│   │   │   └── useBlogEngine.js    # Central state + all API calls
│   │   ├── services/
│   │   │   └── api.js              # Axios API layer
│   │   ├── utils/
│   │   │   └── helpers.js          # Copy, download, SEO color, parseSections
│   │   ├── App.jsx                 # Root layout + tab routing
│   │   └── index.js
│   ├── public/index.html
│   ├── tailwind.config.js
│   ├── .env.example
│   └── package.json
│
├── package.json                # Root scripts (concurrently)
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- **Node.js** v18+
- **OpenAI API Key** — [platform.openai.com](https://platform.openai.com)
- **MongoDB** (optional — app works without it, history is disabled)

---

### 1. Clone & Install

```bash
git clone <repo-url>
cd ai-blog-engine

# Install all dependencies (root + backend + frontend)
npm install
npm run install:all
```

---

### 2. Configure Environment Variables

**Backend** (`backend/.env`):
```bash
cp backend/.env.example backend/.env
```
Edit `backend/.env`:
```env
PORT=5000
CLIENT_URL=http://localhost:3000
OPENAI_API_KEY=sk-your-openai-api-key-here
MONGODB_URI=mongodb://localhost:27017/ai-blog-engine
```

**Frontend** (`frontend/.env`):
```bash
cp frontend/.env.example frontend/.env
```
Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

### 3. Run the Application

**Both servers together (recommended):**
```bash
npm run dev
```

**Or separately:**
```bash
# Terminal 1 — Backend (port 5000)
npm run dev:backend

# Terminal 2 — Frontend (port 3000)
npm run dev:frontend
```

Open **http://localhost:3000** in your browser.

---

## 🔌 API Reference

### POST `/api/blog/generate`
Generate a complete blog post.
```json
Request:  { "keyword": "remote work", "audience": "developers", "tone": "Casual" }
Response: { "success": true, "data": { title, metaDescription, content, faqs, cta, seoScore, ... } }
```

### POST `/api/blog/humanize`
Humanize existing blog content.
```json
Request:  { "content": "...", "keyword": "...", "title": "...", "metaDescription": "..." }
Response: { "success": true, "content": "...", "seoScore": 82, ... }
```

### POST `/api/blog/regenerate-section`
Regenerate a single H2 section.
```json
Request:  { "sectionTitle": "Benefits of...", "sectionContent": "...", "keyword": "...", "fullContent": "..." }
Response: { "success": true, "newSection": "...", "updatedContent": "..." }
```

### GET `/api/blog/history`
Fetch all past blogs (requires MongoDB).

### POST `/api/blog/:id/publish`
Simulate publish to a platform.
```json
Request:  { "platform": "medium" }
Response: { "success": true, "message": "...", "url": "https://medium.com/..." }
```

### POST `/api/seo/analyze`
Analyze any text for SEO quality.
```json
Request:  { "content": "...", "keyword": "...", "title": "...", "metaDescription": "..." }
Response: { "success": true, "data": { seoScore, keywordDensity, readabilityScore, wordCount, suggestions } }
```

---

## 🎨 SEO Score Breakdown

| Component | Points |
|---|---|
| Keyword in title | 15 |
| Keyword in meta description | 10 |
| Keyword density 1–3% | 20 |
| Word count 800+ | 20 |
| Flesch readability ≥60 | 20 |
| 2+ H2 headings | 10 |
| Meta description 140–165 chars | 5 |
| **Total** | **100** |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Tailwind CSS, react-markdown |
| Backend | Node.js, Express |
| AI | OpenAI GPT-4o-mini (swap to GPT-4o in aiService.js) |
| Database | MongoDB + Mongoose (optional) |
| Fonts | Playfair Display, DM Sans, JetBrains Mono |

---

## 💡 Hackathon Demo Tips

1. **Pre-generate** a blog before the demo so preview tab is ready
2. Use the **Quick Examples** buttons to fill in the form instantly
3. Show the **Sections** tab to demo section-level regeneration
4. Click **Humanize** to show a live content transformation
5. Click **Medium** publish for the impressive "live publish" simulation

---

## 🔧 Customization

- **Swap AI model**: Change `MODEL` in `backend/services/aiService.js`
- **Adjust prompt**: Edit `buildBlogPrompt()` in `aiService.js`
- **Change theme**: Edit `tailwind.config.js` color palette
- **Add platforms**: Extend `mockUrls` in `blogController.js`

---

## 📝 License

MIT — free to use, modify, and demo.
