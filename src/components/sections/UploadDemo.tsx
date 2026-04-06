"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, TrendingUp, AlertTriangle, RotateCcw } from "lucide-react";

const stages = [
  { label: "Uploading CIM...", num: "01", dur: 1000 },
  { label: "Extracting with PyMuPDF...", num: "02", dur: 1300 },
  { label: "AI analysis in progress...", num: "03", dur: 1800 },
  { label: "Generating report...", num: "04", dur: 1200 },
];

export default function UploadDemo() {
  const [phase, setPhase] = useState<"idle" | "processing" | "done">("idle");
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const run = () => {
    setPhase("processing");
    let s = 0;
    const next = () => {
      if (s >= stages.length) { setPhase("done"); return; }
      setStep(s);
      setProgress(0);
      const start = Date.now();
      const iv = setInterval(() => {
        const p = Math.min((Date.now() - start) / stages[s].dur, 1);
        setProgress(p * 100);
        if (p >= 1) { clearInterval(iv); s++; next(); }
      }, 25);
    };
    next();
  };

  return (
    <section id="demo" className="py-28 md:py-36 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-indigo-50/30 to-surface" />

      <div className="max-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-4 block">
            Interactive demo
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.15]">
            Try it <span className="font-display italic text-gradient inline-block">yourself</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {phase === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                onClick={run}
                className="bento-card p-12 text-center cursor-pointer group hover:border-indigo-200 border-2 border-dashed border-slate-200"
              >
                <p className="text-lg font-semibold text-slate-900 mb-1">Upload a CIM</p>
                <p className="text-sm text-slate-400">Click to simulate processing a 47-page document</p>
              </motion.div>
            )}

            {phase === "processing" && (
              <motion.div
                key="proc"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className="bento-card p-8 space-y-2.5"
              >
                {stages.map((s, i) => {
                  const done = i < step;
                  const active = i === step;
                  return (
                    <div
                      key={i}
                      className={`flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300 ${
                        active ? "bg-indigo-50/60" : done ? "" : "opacity-20"
                      }`}
                    >
                      <span className={`text-[11px] font-mono font-bold w-5 transition-colors ${
                        done ? "text-emerald-500" : active ? "text-indigo-500" : "text-slate-300"
                      }`}>
                        {done ? <Check size={14} /> : s.num}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${active ? "text-slate-900" : "text-slate-400"}`}>{s.label}</p>
                        {active && (
                          <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full transition-[width] duration-100" style={{ width: `${progress}%` }} />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {phase === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className="bento-card overflow-hidden"
              >
                <div className="px-8 pt-8 pb-6 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full mb-3">
                        <Check size={11} /> Complete in 1.8 min
                      </span>
                      <h3 className="text-xl font-semibold text-slate-900">Acme Corp — Series B</h3>
                      <p className="text-sm text-slate-400 mt-0.5">47 pages analyzed</p>
                    </div>
                    <div className="text-center">
                      <div className="relative w-20 h-20">
                        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                          <circle cx="40" cy="40" r="34" fill="none" stroke="#F1F5F9" strokeWidth="5" />
                          <circle cx="40" cy="40" r="34" fill="none" stroke="url(#sg)" strokeWidth="5" strokeLinecap="round"
                            strokeDasharray={`${2 * Math.PI * 34}`}
                            strokeDashoffset={`${2 * Math.PI * 34 * (1 - 82 / 100)}`} />
                          <defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#6366F1"/><stop offset="100%" stopColor="#D946EF"/></linearGradient></defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-lg font-bold text-slate-900">82</span>
                          <span className="text-[9px] text-slate-400">Score</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-slate-100">
                  {[
                    { label: "Revenue", val: "$45M", sub: "+23% YoY" },
                    { label: "EBITDA", val: "$12M", sub: "27% margin" },
                    { label: "FCF", val: "$8M", sub: "+18% YoY" },
                  ].map((m) => (
                    <div key={m.label} className="px-6 py-5 text-center">
                      <p className="text-[11px] text-slate-400 mb-1">{m.label}</p>
                      <p className="text-xl font-semibold text-slate-900">{m.val}</p>
                      <p className="text-[11px] text-emerald-500 flex items-center justify-center gap-0.5 mt-1">
                        <TrendingUp size={10} /> {m.sub}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="px-6 py-4 space-y-2 border-t border-slate-100">
                  <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-amber-50/60">
                    <AlertTriangle size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-amber-700"><strong>Risk:</strong> Customer concentration — top 3 at 62% of revenue</p>
                  </div>
                  <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-emerald-50/60">
                    <Check size={13} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-emerald-700"><strong>Strength:</strong> 15+ yr avg management tenure, strong margin expansion</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={() => { setPhase("idle"); setStep(0); setProgress(0); }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
                  >
                    <RotateCcw size={13} /> Run again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
