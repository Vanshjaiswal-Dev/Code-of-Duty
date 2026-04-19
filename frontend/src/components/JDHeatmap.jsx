import { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * JDHeatmap — Highlights the full JD text with color-coded keyword badges.
 * Green = matched (present in resume), Red = missing (gap).
 * All data comes from Zustand store — zero API calls needed.
 */
export default function JDHeatmap({ jdText = '', matchedKeywords = [], missingKeywords = [] }) {
  const highlighted = useMemo(() => {
    if (!jdText) return null;

    // Build a combined lookup of all keywords with their type
    const allKeywords = [
      ...matchedKeywords.map(kw => ({ word: kw, type: 'matched' })),
      ...missingKeywords.map(kw => ({ word: kw, type: 'missing' })),
    ];

    if (allKeywords.length === 0) {
      return [{ text: jdText, type: 'plain' }];
    }

    // Sort by length descending so longer matches take priority
    allKeywords.sort((a, b) => b.word.length - a.word.length);

    // Build regex from all keywords
    const escaped = allKeywords.map(kw => kw.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');

    // Split text into segments
    const segments = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(jdText)) !== null) {
      // Add plain text before this match
      if (match.index > lastIndex) {
        segments.push({ text: jdText.slice(lastIndex, match.index), type: 'plain' });
      }
      // Determine if matched or missing
      const matchedWord = match[0];
      const kwEntry = allKeywords.find(kw => kw.word.toLowerCase() === matchedWord.toLowerCase());
      segments.push({ text: matchedWord, type: kwEntry?.type || 'plain' });
      lastIndex = regex.lastIndex;
    }
    // Remaining plain text
    if (lastIndex < jdText.length) {
      segments.push({ text: jdText.slice(lastIndex), type: 'plain' });
    }

    return segments;
  }, [jdText, matchedKeywords, missingKeywords]);

  if (!jdText || (!matchedKeywords.length && !missingKeywords.length)) return null;

  const matchedCount = matchedKeywords.length;
  const missingCount = missingKeywords.length;
  const totalCount = matchedCount + missingCount;
  const coveragePercent = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return (
    <div className="glass-card p-6 lg:p-8" id="jd-heatmap">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
          <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
          </svg>
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-slate-900">JD Keyword Heatmap</h2>
          <p className="text-sm text-slate-400">Visual coverage analysis of job requirements</p>
        </div>
        {/* Coverage badge */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold border ${
          coveragePercent >= 70
            ? 'bg-green-50 text-green-700 border-green-200/60'
            : coveragePercent >= 40
              ? 'bg-amber-50 text-amber-700 border-amber-200/60'
              : 'bg-red-50 text-red-600 border-red-200/60'
        }`}>
          {coveragePercent}% Coverage
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mb-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-green-100 border border-green-400" />
          <span className="text-xs font-medium text-slate-500">Matched ({matchedCount})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-red-100 border border-red-400" />
          <span className="text-xs font-medium text-slate-500">Missing ({missingCount})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-slate-50 border border-slate-200" />
          <span className="text-xs font-medium text-slate-500">Regular text</span>
        </div>
      </div>

      {/* Highlighted JD Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap max-h-[400px] overflow-y-auto scrollbar-thin rounded-lg bg-slate-50/50 p-4 border border-slate-100"
      >
        {highlighted?.map((seg, i) => {
          if (seg.type === 'matched') {
            return (
              <mark
                key={i}
                className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded bg-green-100 text-green-800 font-semibold text-[13px] border border-green-300/50"
                title="✓ Matched in your resume"
              >
                {seg.text}
              </mark>
            );
          }
          if (seg.type === 'missing') {
            return (
              <mark
                key={i}
                className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded bg-red-100 text-red-700 font-semibold text-[13px] border border-red-300/50"
                title="✗ Missing from your resume"
              >
                {seg.text}
              </mark>
            );
          }
          return <span key={i}>{seg.text}</span>;
        })}
      </motion.div>
    </div>
  );
}
