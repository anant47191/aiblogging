// App.jsx — Root application component
import React, { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import TabNav from "./components/TabNav";
import InputPanel from "./components/InputPanel";
import BlogPreview from "./components/BlogPreview";
import SEOPanel from "./components/SEOPanel";
import HistoryDashboard from "./components/HistoryDashboard";
import LoadingOverlay from "./components/LoadingOverlay";
import { useBlogEngine } from "./hooks/useBlogEngine";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true" ||
      window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const toggleDark = () => {
    setDarkMode((d) => {
      localStorage.setItem("darkMode", String(!d));
      return !d;
    });
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const {
    form, setForm,
    blog, setBlog,
    history,
    loading, loadingMsg,
    activeTab, setActiveTab,
    handleGenerate,
    handleHumanize,
    handleRegenerateSection,
    loadHistory,
    loadBlogFromHistory,
    handlePublish,
  } = useBlogEngine();

  // Load history when switching to history tab
  useEffect(() => {
    if (activeTab === "history") loadHistory();
  }, [activeTab, loadHistory]);

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-ink-900 transition-colors duration-300 font-body">
      <Toaster
        position="top-right"
        toastOptions={{
          className: "!font-body !text-sm !rounded-xl",
          style: { background: darkMode ? "#353228" : "#fff", color: darkMode ? "#f7f7f5" : "#1e1c14" },
        }}
      />

      {loading && <LoadingOverlay message={loadingMsg} />}

      <Navbar darkMode={darkMode} toggleDark={toggleDark} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero headline */}
        <div className="text-center space-y-3 pb-2">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 dark:text-ink-50 leading-tight">
            AI Blog Generation
            <span className="text-amber-500"> & SEO</span> Engine
          </h1>
          <p className="font-body text-ink-500 dark:text-ink-400 text-lg max-w-2xl mx-auto">
            Generate production-ready, SEO-optimized blog posts in seconds — complete with meta tags, FAQs, and CTAs.
          </p>
        </div>

        {/* Tab navigation */}
        <div className="flex justify-center">
          <TabNav activeTab={activeTab} setActiveTab={setActiveTab} hasBlog={!!blog} />
        </div>

        {/* ─── GENERATE TAB ──────────────────────────────────────────────────────── */}
        {activeTab === "generate" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Input panel */}
            <div className="lg:col-span-1 space-y-4">
              <InputPanel form={form} setForm={setForm} onGenerate={handleGenerate} loading={loading} />
            </div>

            {/* Preview column — shows SEO only or empty state when no blog */}
            <div className="lg:col-span-2 space-y-4">
              {blog ? (
                <>
                  <SEOPanel blog={blog} />
                  <div className="text-center">
                    <button
                      onClick={() => setActiveTab("preview")}
                      className="px-8 py-3 rounded-xl bg-amber-500 text-white font-body font-semibold text-sm hover:bg-amber-400 transition-all shadow-sm hover:shadow-md"
                    >
                      View Full Blog Preview →
                    </button>
                  </div>
                </>
              ) : (
                <div className="bg-white dark:bg-ink-800 rounded-2xl border border-dashed border-ink-300 dark:border-ink-600 p-16 flex flex-col items-center justify-center text-center">
                  <div className="space-y-4 max-w-xs">
                    {/* Feature bullets */}
                    {[
                      "✦ SEO-optimized title & meta",
                      "✦ Full 800–1200 word blog",
                      "✦ 5 FAQs + compelling CTA",
                      "✦ Keyword density analysis",
                      "✦ Flesch readability score",
                    ].map((f) => (
                      <p key={f} className="font-body text-sm text-ink-400 dark:text-ink-500">{f}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─── PREVIEW TAB ───────────────────────────────────────────────────────── */}
        {activeTab === "preview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <BlogPreview
                blog={blog}
                setBlog={setBlog}
                onHumanize={handleHumanize}
                onRegenerateSection={handleRegenerateSection}
                onPublish={handlePublish}
                loading={loading}
              />
            </div>
            <div className="lg:col-span-1 space-y-4">
              <SEOPanel blog={blog} />
              {/* Re-generate button */}
              {blog && (
                <div className="bg-white dark:bg-ink-800 rounded-2xl border border-ink-200 dark:border-ink-700 p-5">
                  <p className="text-xs font-body font-semibold text-ink-600 dark:text-ink-400 uppercase tracking-wider mb-3">
                    Quick Actions
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveTab("generate")}
                      className="w-full py-2.5 rounded-xl border border-ink-200 dark:border-ink-600 text-sm font-body font-medium text-ink-600 dark:text-ink-300 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
                    >
                      ← New Blog
                    </button>
                    <button
                      onClick={handleHumanize}
                      disabled={loading}
                      className="w-full py-2.5 rounded-xl border border-ink-200 dark:border-ink-600 text-sm font-body font-medium text-ink-600 dark:text-ink-300 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 disabled:opacity-50 transition-all"
                    >
                      ✦ Humanize Content
                    </button>
                    <button
                      onClick={() => handlePublish("medium")}
                      disabled={loading}
                      className="w-full py-2.5 rounded-xl bg-ink-800 dark:bg-amber-500 text-white dark:text-ink-900 text-sm font-body font-semibold hover:bg-ink-700 dark:hover:bg-amber-400 disabled:opacity-50 transition-all"
                    >
                      Publish to Medium
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ─── HISTORY TAB ───────────────────────────────────────────────────────── */}
        {activeTab === "history" && (
          <HistoryDashboard
            history={history}
            onLoad={loadBlogFromHistory}
            onRefresh={loadHistory}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-8 mt-8 border-t border-ink-200 dark:border-ink-700">
        <p className="text-xs font-body text-ink-400 dark:text-ink-500">
          BlogForge AI Engine — Built with React, Node.js & OpenAI
        </p>
      </footer>
    </div>
  );
}
