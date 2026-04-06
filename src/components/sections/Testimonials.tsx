"use client";

import { motion } from "framer-motion";

const quotes = [
  {
    text: "CIMez cut our CIM review from 3 days to 2 hours. The AI summaries are remarkably accurate and our analysts can focus on what actually matters.",
    who: "VP, Growth Equity Fund",
  },
  {
    text: "The document Q&A alone justified the platform. Analysts query any CIM instantly instead of searching through hundreds of pages for hours.",
    who: "Managing Director, Mid-Market PE",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 md:py-36">
      <div className="max-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight max-w-lg leading-[1.15]">
            Trusted by{" "}
            <span className="font-display italic text-gradient inline-block">deal teams</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {quotes.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bento-card p-9 flex flex-col justify-between"
            >
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                &ldquo;{q.text}&rdquo;
              </p>
              <span className="text-sm text-slate-400">{q.who}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
