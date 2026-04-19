import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function ImprovementBreakdown({ originalText = '', tailoredText = '', beforeScore = 0, afterScore = 0, matchedKeywords = [], missingKeywords = [] }) {
  const analysis = useMemo(() => {
    if (!originalText || !tailoredText) return null;
    const extractBullets = (text) => text.split('\n').map(l => l.trim()).filter(l => /^[-•*]/.test(l)).map(l => l.replace(/^[-•*]\s*/, ''));
    const origB = extractBullets(originalText);
    const tailB = extractBullets(tailoredText);
    let rewritten = 0;
    for (let i = 0; i < Math.min(origB.length, tailB.length); i++) { if (origB[i].toLowerCase() !== tailB[i].toLowerCase()) rewritten++; }
    rewritten += Math.max(0, tailB.length - origB.length);
    const strongVerbs = ['developed','architected','implemented','optimized','engineered','spearheaded','delivered','orchestrated','streamlined','designed','built','created','established','launched','led','managed','executed','applied','enforced','integrated','enhanced','automated','deployed','collaborated','configured','resolved'];
    const countVerbs = (bullets) => bullets.filter(b => strongVerbs.includes(b.split(/\s+/)[0]?.toLowerCase())).length;
    const verbsUp = Math.max(0, countVerbs(tailB) - countVerbs(origB));
    const countMetrics = (bullets) => bullets.filter(b => /\d+[\+%]?/.test(b)).length;
    const metricsUp = Math.max(0, countMetrics(tailB) - countMetrics(origB));
    return { rewritten, totalOrig: origB.length, keywordsAdded: matchedKeywords.length, missingCount: missingKeywords.length, verbsUp, tailoredVerbCount: countVerbs(tailB), metricsUp, origWords: originalText.split(/\s+/).length, tailWords: tailoredText.split(/\s+/).length, scoreDiff: afterScore - beforeScore };
  }, [originalText, tailoredText, beforeScore, afterScore, matchedKeywords, missingKeywords]);
  if (!analysis) return null;
  const items = [
    { icon: '✏️', label: 'Bullets Rewritten', value: analysis.rewritten, total: analysis.totalOrig, color: 'brand', detail: `${analysis.rewritten} of ${analysis.totalOrig} bullet points rephrased` },
    { icon: '🎯', label: 'Keywords Injected', value: analysis.keywordsAdded, total: analysis.keywordsAdded + analysis.missingCount, color: 'green', detail: `${analysis.keywordsAdded} JD keywords woven into the resume` },
    { icon: '⚡', label: 'Verbs Upgraded', value: analysis.verbsUp, total: null, color: 'blue', detail: `${analysis.tailoredVerbCount} strong action verbs now used` },
    { icon: '📊', label: 'Metrics Added', value: analysis.metricsUp, total: null, color: 'amber', detail: 'Quantified achievements with numbers' },
  ];
  const cm = { brand: { bg:'bg-brand-50', border:'border-brand-200/60', text:'text-brand-700', bar:'bg-brand-500' }, green: { bg:'bg-green-50', border:'border-green-200/60', text:'text-green-700', bar:'bg-green-500' }, blue: { bg:'bg-blue-50', border:'border-blue-200/60', text:'text-blue-700', bar:'bg-blue-500' }, amber: { bg:'bg-amber-50', border:'border-amber-200/60', text:'text-amber-700', bar:'bg-amber-500' } };
  return (
    <div className="glass-card p-6 lg:p-8" id="improvement-breakdown">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
        </div>
        <div className="flex-1"><h2 className="text-lg font-semibold text-slate-900">Improvement Breakdown</h2><p className="text-sm text-slate-400">What the AI optimized and why your score improved</p></div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-sm font-bold border border-green-200/60">+{analysis.scoreDiff}% boost</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {items.map((item, idx) => { const c = cm[item.color]; const pct = item.total ? Math.round((item.value / item.total) * 100) : null; return (
          <motion.div key={item.label} initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay: idx*0.1, duration:0.4 }} className={`${c.bg} rounded-xl p-4 border ${c.border}`}>
            <div className="flex items-center gap-3 mb-2"><span className="text-xl">{item.icon}</span><div className="flex-1"><p className={`text-sm font-semibold ${c.text}`}>{item.label}</p></div><span className={`text-2xl font-bold ${c.text} tabular-nums`}>{item.value}</span></div>
            <p className="text-xs text-slate-500 mb-2">{item.detail}</p>
            {pct !== null && <div className="w-full h-1.5 bg-white/60 rounded-full overflow-hidden"><motion.div initial={{ width:0 }} animate={{ width:`${Math.min(pct,100)}%` }} transition={{ delay:idx*0.1+0.3, duration:0.6 }} className={`h-full ${c.bar} rounded-full`} /></div>}
          </motion.div>); })}
      </div>
      <div className="flex items-center justify-between py-3 px-4 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-500">
        <span>Original: <strong className="text-slate-700">{analysis.origWords}</strong> words</span>
        <span>→</span>
        <span>Tailored: <strong className="text-slate-700">{analysis.tailWords}</strong> words</span>
        <span className={`font-semibold ${analysis.tailWords >= analysis.origWords ? 'text-green-600' : 'text-amber-600'}`}>{analysis.tailWords >= analysis.origWords ? '+' : ''}{analysis.tailWords - analysis.origWords}</span>
      </div>
    </div>
  );
}
