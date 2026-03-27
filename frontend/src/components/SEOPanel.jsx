// components/SEOPanel.jsx — SEO score display and suggestions
import React from "react";
import { TrendingUp, Eye, Hash, FileText, Lightbulb, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { scoreColor, readabilityLabel } from "../utils/helpers";

function CircleScore({ score, size = 80 }) {
  const r = 30;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const color = scoreColor(score);

  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="6"
        className="text-ink-200 dark:text-ink-700" />
      <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="6"
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
        transform="rotate(-90 40 40)" style={{ transition: "stroke-dasharray 1s ease" }} />
      <text x="40" y="44" textAnchor="middle" fontSize="16" fontWeight="700"
        fill={color} fontFamily="DM Sans, sans-serif">{score}</text>
    </svg>
  );
}

function StatCard({ icon: Icon, label, value, subtitle, color }) {
  return (
    <div className="bg-ink-50 dark:bg-ink-900/50 rounded-xl p-4 flex items-center gap-3">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0`}
        style={{ backgroundColor: color + "20" }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-body text-ink-500 dark:text-ink-400 uppercase tracking-wider">{label}</p>
        <p className="font-display font-bold text-ink-800 dark:text-ink-100 text-lg leading-tight">{value}</p>
        {subtitle && <p className="text-xs font-body text-ink-400 dark:text-ink-500">{subtitle}</p>}
      </div>
    </div>
  );
}

function SuggestionItem({ text }) {
  const isGood = text.toLowerCase().includes("great job");
  const isWarning = text.toLowerCase().includes("reduce") || text.toLowerCase().includes("too long");
  const Icon = isGood ? CheckCircle : isWarning ? AlertTriangle : XCircle;
  const color = isGood ? "text-jade-500" : isWarning ? "text-amber-500" : "text-coral-500";

  return (
    <li className="flex gap-2 items-start">
      <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${color}`} />
      <span className="text-sm font-body text-ink-600 dark:text-ink-300">{text}</span>
    </li>
  );
}

export default function SEOPanel({ blog }) {
  if (!blog) return null;

  const { seoScore = 0, keywordDensity = 0, readabilityScore = 0, wordCount = 0, suggestions = [] } = blog;
  const seoLabel = seoScore >= 75 ? "Excellent" : seoScore >= 50 ? "Good" : "Needs Work";

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl border border-ink-200 dark:border-ink-700 shadow-sm p-6 space-y-5 animate-slide-up">
      <div className="flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-amber-500" />
        <h3 className="font-display font-bold text-ink-800 dark:text-ink-100 text-lg">SEO Analysis</h3>
      </div>

      {/* Main score */}
      <div className="flex items-center gap-5 p-4 bg-ink-50 dark:bg-ink-900/50 rounded-xl">
        <CircleScore score={seoScore} />
        <div>
          <p className="text-xs font-body text-ink-500 dark:text-ink-400 uppercase tracking-wider">SEO Score</p>
          <p className="font-display font-bold text-2xl text-ink-800 dark:text-ink-100">{seoLabel}</p>
          <p className="text-xs font-body text-ink-400 dark:text-ink-500">{seoScore}/100 points</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={Hash} label="Keyword Density" value={`${keywordDensity}%`}
          subtitle={keywordDensity >= 1 && keywordDensity <= 3 ? "Optimal" : keywordDensity < 1 ? "Too Low" : "Too High"}
          color={keywordDensity >= 1 && keywordDensity <= 3 ? "#10b981" : "#f59e0b"} />
        <StatCard icon={Eye} label="Readability" value={readabilityLabel(readabilityScore)}
          subtitle={`Score: ${readabilityScore}/100`}
          color={readabilityScore >= 50 ? "#10b981" : "#f59e0b"} />
        <StatCard icon={FileText} label="Word Count" value={wordCount.toLocaleString()}
          subtitle={wordCount >= 800 ? "Great length" : "Aim for 800+"}
          color={wordCount >= 800 ? "#10b981" : "#f59e0b"} />
        <StatCard icon={TrendingUp} label="Score" value={`${seoScore}/100`}
          subtitle={seoLabel} color={scoreColor(seoScore)} />
      </div>

      {/* Score bar */}
      <div>
        <div className="flex justify-between text-xs font-body text-ink-500 dark:text-ink-400 mb-1.5">
          <span>SEO Score</span><span>{seoScore}%</span>
        </div>
        <div className="h-2 bg-ink-100 dark:bg-ink-700 rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${seoScore}%`, backgroundColor: scoreColor(seoScore) }} />
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <p className="text-sm font-body font-semibold text-ink-700 dark:text-ink-300">Suggestions</p>
          </div>
          <ul className="space-y-2">
            {suggestions.map((s, i) => <SuggestionItem key={i} text={s} />)}
          </ul>
        </div>
      )}
    </div>
  );
}
