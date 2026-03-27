// components/TabNav.jsx — Main page tab switcher
import React from "react";
import { Sparkles, Eye, Clock } from "lucide-react";

const TABS = [
  { id: "generate", icon: Sparkles, label: "Generate" },
  { id: "preview", icon: Eye, label: "Preview" },
  { id: "history", icon: Clock, label: "History" },
];

export default function TabNav({ activeTab, setActiveTab, hasBlog }) {
  return (
    <div className="flex items-center gap-1 bg-ink-100 dark:bg-ink-800 rounded-2xl p-1.5 w-fit border border-ink-200 dark:border-ink-700">
      {TABS.map(({ id, icon: Icon, label }) => {
        const disabled = id === "preview" && !hasBlog;
        return (
          <button
            key={id}
            onClick={() => !disabled && setActiveTab(id)}
            disabled={disabled}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-body font-medium transition-all ${
              activeTab === id
                ? "bg-white dark:bg-ink-700 text-ink-800 dark:text-ink-100 shadow-sm"
                : disabled
                ? "text-ink-300 dark:text-ink-600 cursor-not-allowed"
                : "text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
            {id === "preview" && hasBlog && (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  );
}
