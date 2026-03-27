// components/BlogPreview.jsx — Full blog preview + inline editing
import React, { useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import toast from "react-hot-toast";
import {
  Edit3, Eye, RefreshCw, Copy, Download, Printer,
  FileText, Globe, Wand2, ChevronDown, ChevronUp
} from "lucide-react";
import { copyToClipboard, downloadText, downloadPDF, parseSections } from "../utils/helpers";

// ─── Markdown renderers with editorial typography ────────────────────────────
const markdownComponents = {
  h1: ({ children }) => (
    <h1 className="font-display text-3xl font-bold text-ink-900 dark:text-ink-50 mb-4 mt-2 leading-tight">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-display text-2xl font-bold text-ink-800 dark:text-ink-100 mb-3 mt-8 pb-2 border-b border-ink-100 dark:border-ink-700">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-body text-lg font-semibold text-ink-700 dark:text-ink-200 mb-2 mt-5">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="font-body text-base text-ink-700 dark:text-ink-300 leading-relaxed mb-4">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="font-body text-ink-700 dark:text-ink-300 space-y-1.5 mb-4 ml-4 list-disc">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="font-body text-ink-700 dark:text-ink-300 space-y-1.5 mb-4 ml-4 list-decimal">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-ink-800 dark:text-ink-100">{children}</strong>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-amber-400 pl-4 my-4 italic text-ink-500 dark:text-ink-400 font-body">
      {children}
    </blockquote>
  ),
  code: ({ inline, children }) =>
    inline ? (
      <code className="px-1.5 py-0.5 rounded bg-ink-100 dark:bg-ink-700 text-ink-700 dark:text-ink-300 font-mono text-sm">
        {children}
      </code>
    ) : (
      <pre className="bg-ink-100 dark:bg-ink-900 rounded-xl p-4 overflow-x-auto mb-4">
        <code className="font-mono text-sm text-ink-700 dark:text-ink-300">{children}</code>
      </pre>
    ),
};

// ─── Section card with regenerate button ─────────────────────────────────────
function SectionCard({ section, onRegenerate, loading }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="border border-ink-100 dark:border-ink-700 rounded-xl overflow-hidden">
      <div
        className="flex items-center justify-between px-4 py-3 bg-ink-50 dark:bg-ink-900/50 cursor-pointer hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
        onClick={() => setExpanded((e) => !e)}
      >
        <span className="text-sm font-body font-semibold text-ink-700 dark:text-ink-300 truncate pr-4">
          {section.title}
        </span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); onRegenerate(section.title, section.content); }}
            disabled={loading}
            title="Regenerate this section"
            className="p-1.5 rounded-lg text-ink-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors disabled:opacity-50"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          {expanded ? <ChevronUp className="w-4 h-4 text-ink-400" /> : <ChevronDown className="w-4 h-4 text-ink-400" />}
        </div>
      </div>
      {expanded && (
        <div className="px-4 py-3 prose-sm max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {section.content}
          </ReactMarkdown>
        </div>
      )}
    </div>
  );
}

// ─── Main BlogPreview ─────────────────────────────────────────────────────────
export default function BlogPreview({ blog, setBlog, onHumanize, onRegenerateSection, onPublish, loading }) {
  const [viewMode, setViewMode] = useState("preview"); // preview | edit | sections
  const [editContent, setEditContent] = useState("");
  const previewRef = useRef(null);

  if (!blog) {
    return (
      <div className="bg-white dark:bg-ink-800 rounded-2xl border border-dashed border-ink-300 dark:border-ink-600 p-16 flex flex-col items-center justify-center text-center animate-fade-in">
        <div className="w-16 h-16 bg-ink-100 dark:bg-ink-700 rounded-2xl flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-ink-400" />
        </div>
        <h3 className="font-display text-xl font-bold text-ink-700 dark:text-ink-300 mb-2">No blog yet</h3>
        <p className="text-sm font-body text-ink-400 dark:text-ink-500 max-w-xs">
          Fill in the keyword and audience on the left, then hit Generate Blog.
        </p>
      </div>
    );
  }

  const sections = parseSections(blog.content || "");

  const handleCopy = async () => {
    const full = `${blog.title}\n\n${blog.metaDescription}\n\n${blog.content}`;
    const ok = await copyToClipboard(full);
    toast[ok ? "success" : "error"](ok ? "Copied to clipboard!" : "Copy failed.");
  };

  const handleDownloadTxt = () => {
    const full = `${blog.title}\n\nMeta: ${blog.metaDescription}\n\n${blog.content}\n\n---\nFAQs\n${
      (blog.faqs || []).map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n")
    }\n\n---\n${blog.cta || ""}`;
    downloadText(full, `${blog.keyword?.replace(/\s+/g, "-") || "blog"}.txt`);
  };

  const handleSaveEdit = () => {
    setBlog((prev) => ({ ...prev, content: editContent }));
    setViewMode("preview");
    toast.success("Changes saved!");
  };

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl border border-ink-200 dark:border-ink-700 shadow-sm overflow-hidden animate-slide-up">
      {/* Toolbar */}
      <div className="border-b border-ink-100 dark:border-ink-700 px-6 py-3 flex items-center justify-between flex-wrap gap-3">
        {/* View toggle */}
        <div className="flex items-center bg-ink-100 dark:bg-ink-900 rounded-xl p-1 gap-1">
          {[
            { id: "preview", icon: Eye, label: "Preview" },
            { id: "edit", icon: Edit3, label: "Edit" },
            { id: "sections", icon: RefreshCw, label: "Sections" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => { setViewMode(id); if (id === "edit") setEditContent(blog.content); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body font-medium transition-all ${
                viewMode === id
                  ? "bg-white dark:bg-ink-700 text-ink-800 dark:text-ink-100 shadow-sm"
                  : "text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200"
              }`}
            >
              <Icon className="w-3 h-3" />{label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={onHumanize} disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-ink-200 dark:border-ink-600 text-xs font-body font-medium text-ink-600 dark:text-ink-300 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 disabled:opacity-50 transition-all">
            <Wand2 className="w-3 h-3" />Humanize
          </button>
          <button onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-ink-200 dark:border-ink-600 text-xs font-body font-medium text-ink-600 dark:text-ink-300 hover:border-jade-400 hover:text-jade-600 dark:hover:text-jade-400 transition-all">
            <Copy className="w-3 h-3" />Copy
          </button>
          <button onClick={handleDownloadTxt}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-ink-200 dark:border-ink-600 text-xs font-body font-medium text-ink-600 dark:text-ink-300 hover:border-jade-400 hover:text-jade-600 dark:hover:text-jade-400 transition-all">
            <Download className="w-3 h-3" />.txt
          </button>
          <button onClick={() => downloadPDF(blog.title)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-ink-200 dark:border-ink-600 text-xs font-body font-medium text-ink-600 dark:text-ink-300 hover:border-jade-400 hover:text-jade-600 dark:hover:text-jade-400 transition-all">
            <Printer className="w-3 h-3" />PDF
          </button>
          <div className="flex items-center gap-1">
            <button onClick={() => onPublish("medium")} disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ink-800 dark:bg-amber-500 text-white dark:text-ink-900 text-xs font-body font-semibold hover:bg-ink-700 dark:hover:bg-amber-400 disabled:opacity-50 transition-all">
              <Globe className="w-3 h-3" />Medium
            </button>
            <button onClick={() => onPublish("wordpress")} disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ink-800 dark:bg-amber-500 text-white dark:text-ink-900 text-xs font-body font-semibold hover:bg-ink-700 dark:hover:bg-amber-400 disabled:opacity-50 transition-all">
              WP
            </button>
          </div>
        </div>
      </div>

      {/* Meta info bar */}
      <div className="bg-amber-50 dark:bg-amber-900/10 border-b border-amber-100 dark:border-amber-900/30 px-6 py-3">
        <p className="text-xs font-body text-amber-700 dark:text-amber-400">
          <span className="font-semibold">Meta:</span> {blog.metaDescription}
        </p>
      </div>

      {/* Content area */}
      <div className="p-6 max-h-[70vh] overflow-y-auto">
        {/* PREVIEW MODE */}
        {viewMode === "preview" && (
          <div id="blog-preview-content" ref={previewRef}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {blog.content || ""}
            </ReactMarkdown>

            {/* FAQs */}
            {blog.faqs?.length > 0 && (
              <div className="mt-8 pt-6 border-t border-ink-100 dark:border-ink-700">
                <h2 className="font-display text-2xl font-bold text-ink-800 dark:text-ink-100 mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {blog.faqs.map((faq, i) => (
                    <div key={i} className="p-4 bg-ink-50 dark:bg-ink-900/50 rounded-xl">
                      <p className="font-body font-semibold text-ink-800 dark:text-ink-100 mb-1.5">{faq.question}</p>
                      <p className="font-body text-sm text-ink-600 dark:text-ink-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            {blog.cta && (
              <div className="mt-8 p-6 bg-ink-800 dark:bg-amber-900/20 rounded-2xl border border-ink-700 dark:border-amber-700/30">
                <p className="font-body text-white dark:text-amber-100 leading-relaxed">{blog.cta}</p>
              </div>
            )}
          </div>
        )}

        {/* EDIT MODE */}
        {viewMode === "edit" && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-body font-semibold text-ink-600 dark:text-ink-400 uppercase tracking-wider">Title</label>
              <input
                value={blog.title}
                onChange={(e) => setBlog((p) => ({ ...p, title: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-ink-200 dark:border-ink-600 bg-ink-50 dark:bg-ink-900 text-ink-800 dark:text-ink-100 font-display font-bold text-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-body font-semibold text-ink-600 dark:text-ink-400 uppercase tracking-wider">Meta Description</label>
              <input
                value={blog.metaDescription}
                onChange={(e) => setBlog((p) => ({ ...p, metaDescription: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-ink-200 dark:border-ink-600 bg-ink-50 dark:bg-ink-900 text-ink-800 dark:text-ink-100 font-body text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <p className="text-xs text-ink-400">{blog.metaDescription?.length || 0}/165 chars</p>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-body font-semibold text-ink-600 dark:text-ink-400 uppercase tracking-wider">Blog Content (Markdown)</label>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={20}
                className="w-full px-4 py-3 rounded-xl border border-ink-200 dark:border-ink-600 bg-ink-50 dark:bg-ink-900 text-ink-800 dark:text-ink-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-y"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={handleSaveEdit}
                className="px-5 py-2.5 rounded-xl bg-amber-500 text-white font-body font-semibold text-sm hover:bg-amber-400 transition-colors">
                Save Changes
              </button>
              <button onClick={() => setViewMode("preview")}
                className="px-5 py-2.5 rounded-xl border border-ink-200 dark:border-ink-600 text-ink-600 dark:text-ink-300 font-body font-medium text-sm hover:bg-ink-50 dark:hover:bg-ink-900 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* SECTIONS MODE */}
        {viewMode === "sections" && (
          <div className="space-y-3">
            <p className="text-sm font-body text-ink-500 dark:text-ink-400">
              Click <RefreshCw className="w-3 h-3 inline" /> on any section to regenerate it with AI.
            </p>
            {sections.length === 0 ? (
              <p className="text-sm font-body text-ink-400">No H2 sections found in the blog.</p>
            ) : (
              sections.map((s, i) => (
                <SectionCard key={i} section={s} onRegenerate={onRegenerateSection} loading={loading} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
