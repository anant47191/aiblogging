// components/Navbar.jsx
import React from "react";
import { Zap, Moon, Sun, BookOpen } from "lucide-react";

export default function Navbar({ darkMode, toggleDark }) {
  return (
    <nav className="sticky top-0 z-50 bg-ink-50/90 dark:bg-ink-900/90 backdrop-blur-sm border-b border-ink-200/60 dark:border-ink-700/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-sm">
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-ink-800 dark:text-ink-100 tracking-tight">
                BlogForge
              </span>
              <span className="ml-2 text-xs font-body text-amber-600 dark:text-amber-400 font-medium uppercase tracking-wider">
                AI Engine
              </span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-body text-ink-500 dark:text-ink-400">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Powered by GPT-4o</span>
            </div>
            <button
              onClick={toggleDark}
              className="p-2 rounded-lg text-ink-500 dark:text-ink-400 hover:bg-ink-200 dark:hover:bg-ink-700 transition-colors"
              title="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
