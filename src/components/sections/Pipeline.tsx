"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Upload",
    desc: "Drop any CIM PDF — we handle 10–500+ page documents across all formats and structures.",
    tag: "Drag & Drop",
    accent: "text-indigo-400",
    dot: "bg-indigo-500",
  },
  {
    num: "02",
    title: "Extract",
    desc: "PyMuPDF parses every table, chart, and paragraph. LLMs structure the chaos into clean data.",
    tag: "PyMuPDF + LLM",
    accent: "text-violet-400",
    dot: "bg-violet-500",
  },
  {
    num: "03",
    title: "Analyze",
    desc: "RAG pipeline with FAISS embeddings scores the deal, flags risks, and benchmarks against history.",
    tag: "RAG + FAISS",
    accent: "text-fuchsia-400",
    dot: "bg-fuchsia-500",
  },
  {
    num: "04",
    title: "Report",
    desc: "Playwright renders a board-ready PDF — executive summary, financials, and risk assessment.",
    tag: "Automated PDF",
    accent: "text-emerald-400",
    dot: "bg-emerald-500",
  },
];

export default function Pipeline() {
  return (
    <section id="pipeline" className="py-28 md:py-36 relative">
      <div className="max-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-4 block">
            How it works
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-900 tracking-tight max-w-3xl leading-[1.1]">
            Four steps from{" "}
            <span className="font-display italic text-gradient inline-block">raw PDF</span>
            {" "}to decision
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-[7px] md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px">
            <motion.div
              className="w-full h-full bg-gradient-to-b from-indigo-200 via-violet-200 to-emerald-200"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] }}
              style={{ transformOrigin: "top" }}
            />
          </div>

          <div className="space-y-4 md:space-y-0">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative md:flex items-start md:min-h-[160px] ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10 top-8">
                    <div className={`w-[15px] h-[15px] rounded-full ${step.dot} ring-[5px] ring-surface`} />
                  </div>

                  {/* Content */}
                  <div className={`ml-10 md:ml-0 md:w-[calc(50%-2.5rem)] ${isEven ? "md:mr-auto" : "md:ml-auto"}`}>
                    <div className="bento-card p-6 md:p-7 group">
                      <div className="flex items-baseline gap-3 mb-1.5">
                        <span className={`text-[11px] font-mono font-bold ${step.accent}`}>{step.num}</span>
                        <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">{step.tag}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-1.5">{step.title}</h3>
                      <p className="text-[13px] text-slate-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
