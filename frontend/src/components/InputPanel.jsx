// components/InputPanel.jsx — User input form
import React from "react";
import { Sparkles, Target, Users, Sliders } from "lucide-react";

const TONES = ["Professional", "Casual", "Conversational"];

const EXAMPLES = [
  { keyword: "remote work productivity", audience: "remote workers and digital nomads", tone: "Conversational" },
  { keyword: "machine learning for beginners", audience: "developers new to AI", tone: "Casual" },
  { keyword: "sustainable investing", audience: "millennial investors", tone: "Professional" },
];

export default function InputPanel({ form, setForm, onGenerate, loading }) {
  const handleChange = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const fillExample = (ex) => setForm(ex);

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl border border-ink-200 dark:border-ink-700 shadow-sm p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="font-display text-xl font-bold text-ink-800 dark:text-ink-100">
          Blog Generator
        </h2>
        <p className="text-sm font-body text-ink-500 dark:text-ink-400 mt-1">
          Fill in the details and let AI do the heavy lifting.
        </p>
      </div>

      {/* Quick examples */}
      <div>
        <p className="text-xs font-body font-medium text-ink-500 dark:text-ink-400 mb-2 uppercase tracking-wider">
          Quick Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => fillExample(ex)}
              className="text-xs px-3 py-1.5 rounded-full border border-amber-300 dark:border-amber-600 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors font-body"
            >
              {ex.keyword}
            </button>
          ))}
        </div>
      </div>

      {/* Keyword */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-1.5 text-sm font-medium text-ink-700 dark:text-ink-300 font-body">
          <Target className="w-3.5 h-3.5 text-amber-500" />
          Primary Keyword *
        </label>
        <input
          type="text"
          placeholder="e.g., remote work productivity"
          value={form.keyword}
          onChange={(e) => handleChange("keyword", e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onGenerate()}
          className="w-full px-4 py-2.5 rounded-xl border border-ink-200 dark:border-ink-600 bg-ink-50 dark:bg-ink-900 text-ink-800 dark:text-ink-100 placeholder-ink-400 dark:placeholder-ink-500 text-sm font-body focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
        />
      </div>

      {/* Target Audience */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-1.5 text-sm font-medium text-ink-700 dark:text-ink-300 font-body">
          <Users className="w-3.5 h-3.5 text-amber-500" />
          Target Audience *
        </label>
        <input
          type="text"
          placeholder="e.g., remote workers and digital nomads"
          value={form.audience}
          onChange={(e) => handleChange("audience", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-ink-200 dark:border-ink-600 bg-ink-50 dark:bg-ink-900 text-ink-800 dark:text-ink-100 placeholder-ink-400 dark:placeholder-ink-500 text-sm font-body focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
        />
      </div>

      {/* Tone */}
      <div className="space-y-1.5">
        <label className="flex items-center gap-1.5 text-sm font-medium text-ink-700 dark:text-ink-300 font-body">
          <Sliders className="w-3.5 h-3.5 text-amber-500" />
          Writing Tone
        </label>
        <div className="grid grid-cols-3 gap-2">
          {TONES.map((t) => (
            <button
              key={t}
              onClick={() => handleChange("tone", t)}
              className={`py-2.5 rounded-xl text-sm font-body font-medium border transition-all ${
                form.tone === t
                  ? "bg-amber-500 border-amber-500 text-white shadow-sm"
                  : "bg-ink-50 dark:bg-ink-900 border-ink-200 dark:border-ink-600 text-ink-600 dark:text-ink-400 hover:border-amber-300 dark:hover:border-amber-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Generate button */}
      <button
        onClick={onGenerate}
        disabled={loading}
        className="w-full py-3.5 rounded-xl bg-ink-800 dark:bg-amber-500 text-white dark:text-ink-900 font-body font-semibold text-sm tracking-wide hover:bg-ink-700 dark:hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Generating…
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Generate Blog
          </>
        )}
      </button>
    </div>
  );
}
