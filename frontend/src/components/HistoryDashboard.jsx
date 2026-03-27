// components/HistoryDashboard.jsx — Previously generated blogs
import React, { useEffect } from "react";
import { Clock, TrendingUp, RefreshCw, FileText } from "lucide-react";
import { scoreColor } from "../utils/helpers";

function HistoryCard({ blog, onLoad }) {
  const date = new Date(blog.createdAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  return (
    <div
      onClick={() => onLoad(blog._id)}
      className="group p-5 bg-white dark:bg-ink-800 rounded-2xl border border-ink-200 dark:border-ink-700 hover:border-amber-300 dark:hover:border-amber-600 shadow-sm hover:shadow-md cursor-pointer transition-all animate-fade-in"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h4 className="font-display font-bold text-ink-800 dark:text-ink-100 text-sm leading-snug line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
          {blog.title || blog.keyword}
        </h4>
        {/* SEO Score Badge */}
        <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-body font-bold text-white"
          style={{ backgroundColor: scoreColor(blog.seoScore || 0) }}>
          {blog.seoScore || 0}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className="px-2.5 py-1 rounded-full bg-ink-100 dark:bg-ink-700 text-xs font-body text-ink-600 dark:text-ink-300">
          {blog.keyword}
        </span>
        <span className="px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-900/20 text-xs font-body text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
          {blog.tone}
        </span>
        {blog.published && (
          <span className="px-2.5 py-1 rounded-full bg-jade-50 dark:bg-jade-900/20 text-xs font-body text-jade-700 dark:text-jade-400">
            Published
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-xs font-body text-ink-400 dark:text-ink-500">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {date}
        </div>
        <div className="flex items-center gap-1 text-amber-500 group-hover:gap-2 transition-all">
          <span>Open</span>
          <RefreshCw className="w-3 h-3" />
        </div>
      </div>
    </div>
  );
}

export default function HistoryDashboard({ history, onLoad, onRefresh }) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink-800 dark:text-ink-100">Blog History</h2>
          <p className="text-sm font-body text-ink-500 dark:text-ink-400 mt-1">
            {history.length} blog{history.length !== 1 ? "s" : ""} generated
          </p>
        </div>
        <button onClick={onRefresh}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-ink-200 dark:border-ink-600 text-sm font-body font-medium text-ink-600 dark:text-ink-300 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all">
          <RefreshCw className="w-3.5 h-3.5" />Refresh
        </button>
      </div>

      {/* Empty state */}
      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-ink-100 dark:bg-ink-700 rounded-2xl flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-ink-400" />
          </div>
          <h3 className="font-display text-lg font-bold text-ink-600 dark:text-ink-400 mb-2">No history yet</h3>
          <p className="text-sm font-body text-ink-400 dark:text-ink-500 max-w-xs">
            Generate your first blog post and it will appear here. Requires MongoDB to be connected.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {history.map((blog) => (
            <HistoryCard key={blog._id} blog={blog} onLoad={onLoad} />
          ))}
        </div>
      )}

      {/* Stats summary */}
      {history.length > 0 && (
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-ink-100 dark:border-ink-700">
          {[
            { label: "Total Blogs", value: history.length, icon: FileText },
            {
              label: "Avg SEO Score",
              value: Math.round(history.reduce((a, b) => a + (b.seoScore || 0), 0) / history.length),
              icon: TrendingUp,
            },
            {
              label: "Published",
              value: history.filter((b) => b.published).length,
              icon: Clock,
            },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="p-4 bg-white dark:bg-ink-800 rounded-2xl border border-ink-200 dark:border-ink-700 text-center">
              <Icon className="w-5 h-5 text-amber-500 mx-auto mb-2" />
              <p className="font-display font-bold text-2xl text-ink-800 dark:text-ink-100">{value}</p>
              <p className="text-xs font-body text-ink-500 dark:text-ink-400 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
