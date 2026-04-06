"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
};

export default function Features() {
  return (
    <section id="features" className="py-28 md:py-36">
      <div className="max-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-4 block">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight max-w-2xl leading-[1.15]">
            Every tool your{" "}
            <span className="font-display italic text-gradient inline-block">deal team</span>
            {" "}needs
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-6 gap-4"
        >
          {/* AI Summarization — large card with inline visual */}
          <motion.div variants={item} className="md:col-span-4 bento-card p-8 md:p-10 relative overflow-hidden group">
            <div className="relative z-10">
              <span className="text-[11px] font-mono font-semibold text-indigo-400 tracking-wider">01</span>
              <h3 className="text-xl font-semibold text-slate-900 mt-2 mb-3">AI-Powered Summarization</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-md">
                LLMs extract key terms, financial metrics, risks, and opportunities from any CIM format
                with 98% accuracy. Structured for investment committee review.
              </p>
            </div>
            {/* Decorative — faux extracted output */}
            <div className="hidden md:block absolute right-8 bottom-8 w-56 space-y-2 opacity-[0.06] group-hover:opacity-[0.1] transition-opacity duration-700">
              {[100, 88, 72, 60, 48].map((w, i) => (
                <div key={i} className="h-2.5 bg-slate-900 rounded-full" style={{ width: `${w}%` }} />
              ))}
            </div>
          </motion.div>

          {/* Deal Scoring — with mini chart */}
          <motion.div variants={item} className="md:col-span-2 bento-card p-8 relative overflow-hidden">
            <span className="text-[11px] font-mono font-semibold text-fuchsia-400 tracking-wider">02</span>
            <h3 className="text-lg font-semibold text-slate-900 mt-2 mb-2">Deal Scoring</h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-5">
              Proprietary 0–100 algorithm across financial health, market, growth, and risk.
            </p>
            <div className="flex items-end gap-1 h-10">
              {[65, 82, 71, 90, 76, 88, 82, 94, 70].map((v, i) => (
                <div key={i} className="flex-1 rounded-full" style={{
                  height: `${(v / 100) * 100}%`,
                  background: `linear-gradient(to top, rgba(168,85,247,${0.15 + (v/100) * 0.5}), rgba(99,102,241,${0.15 + (v/100) * 0.5}))`,
                }} />
              ))}
            </div>
          </motion.div>

          {/* RAG Q&A */}
          <motion.div variants={item} className="md:col-span-2 bento-card p-8">
            <span className="text-[11px] font-mono font-semibold text-violet-400 tracking-wider">03</span>
            <h3 className="text-lg font-semibold text-slate-900 mt-2 mb-2">Document Q&A</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Natural language questions against any CIM with FAISS-powered RAG retrieval. Answers cite page numbers.
            </p>
          </motion.div>

          {/* Report Gen */}
          <motion.div variants={item} className="md:col-span-2 bento-card p-8">
            <span className="text-[11px] font-mono font-semibold text-emerald-400 tracking-wider">04</span>
            <h3 className="text-lg font-semibold text-slate-900 mt-2 mb-2">Report Generation</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Playwright-rendered executive PDFs in under 2 minutes. Board-ready formatting, every time.
            </p>
          </motion.div>

          {/* MLOps */}
          <motion.div variants={item} className="md:col-span-2 bento-card p-8">
            <span className="text-[11px] font-mono font-semibold text-amber-400 tracking-wider">05</span>
            <h3 className="text-lg font-semibold text-slate-900 mt-2 mb-2">MLOps Monitoring</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Real-time performance tracking, drift detection, and automated pipeline health alerts.
            </p>
          </motion.div>

          {/* Security — dark card */}
          <motion.div variants={item} className="md:col-span-3 bento-card p-8 bg-slate-900 border-slate-800 hover:border-slate-700">
            <span className="text-[11px] font-mono font-semibold text-indigo-400 tracking-wider">06</span>
            <h3 className="text-lg font-semibold text-white mt-2 mb-2">Multi-Tenant Security</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Row-level security, complete tenant isolation, OAuth2/JWT. Your data never touches another firm&apos;s.
            </p>
          </motion.div>

          {/* SOC2 — dark card */}
          <motion.div variants={item} className="md:col-span-3 bento-card p-8 bg-slate-900 border-slate-800 hover:border-slate-700">
            <span className="text-[11px] font-mono font-semibold text-emerald-400 tracking-wider">07</span>
            <h3 className="text-lg font-semibold text-white mt-2 mb-2">SOC2 Compliant</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              AES-256 encryption, audit logging, and compliance controls built in from day one.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
