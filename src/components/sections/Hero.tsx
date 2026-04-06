"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-200/30 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-violet-200/20 blur-[100px]" />
      <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] rounded-full bg-fuchsia-200/15 blur-[80px] animate-pulse-soft" />

      <div className="max-container relative z-10 pt-32 pb-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div variants={item} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-sm text-[13px] font-medium text-slate-600">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
              </span>
              Adopted by 4 PE firms
            </span>
          </motion.div>

          {/* Headline — mixed typography for personality */}
          <motion.h1 variants={item} className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] tracking-tight mb-8">
            <span className="font-semibold text-slate-900">Turn 200-page CIMs</span>
            <br />
            <span className="font-display italic text-gradient inline-block">into deal intelligence</span>
          </motion.h1>

          {/* Subtitle — deliberately left-aligned, not centered */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl text-slate-500 max-w-lg mb-12 leading-relaxed"
          >
            AI extracts, scores, and summarizes confidential information memorandums
            so your deal team can move in minutes, not weeks.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:trivsohum@gmail.com"
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-all duration-300 shadow-lg shadow-slate-900/10 hover:shadow-xl hover:shadow-slate-900/15 hover:-translate-y-px"
            >
              Request a demo
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="#demo"
              className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm group-hover:border-indigo-200 group-hover:shadow-md transition-all">
                <Play size={12} className="text-indigo-600 ml-0.5" />
              </span>
              See it in action
            </a>
          </motion.div>
        </motion.div>

        {/* Floating stats — asymmetric placement */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
          className="mt-20 md:mt-28"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl">
            {[
              { value: "100+", label: "CIMs processed monthly" },
              { value: "<2m", label: "Average processing time" },
              { value: "82", label: "Average deal score accuracy" },
              { value: "99.9%", label: "Platform uptime" },
            ].map((stat, i) => (
              <div
                key={i}
                className="bento-card p-5 cursor-default"
              >
                <div className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 mt-1.5 leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent" />
    </section>
  );
}
