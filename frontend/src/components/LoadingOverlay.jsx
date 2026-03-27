// components/LoadingOverlay.jsx — Full-screen loading state
import React from "react";
import { Zap } from "lucide-react";

export default function LoadingOverlay({ message }) {
  return (
    <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white dark:bg-ink-800 rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-5 max-w-xs mx-4 w-full">
        {/* Animated logo */}
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 flex items-center justify-center animate-pulse-slow">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div className="absolute inset-0 rounded-2xl bg-amber-400/30 animate-ping" />
        </div>

        {/* Spinner ring */}
        <div className="w-8 h-8 border-3 border-ink-200 dark:border-ink-600 border-t-amber-500 rounded-full animate-spin" />

        {/* Message */}
        <div className="text-center">
          <p className="font-body font-semibold text-ink-800 dark:text-ink-100 text-sm">
            {message || "Processing with AI…"}
          </p>
          <p className="font-body text-xs text-ink-400 dark:text-ink-500 mt-1">
            This may take 10–30 seconds
          </p>
        </div>

        {/* Progress dots */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-amber-400 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
