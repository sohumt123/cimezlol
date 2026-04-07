"use client";

import { motion } from "framer-motion";
import { Database } from "lucide-react";

const badges = [
  { title: "SOC 2", desc: "Compliance in progress", num: "01" },
  { title: "OAuth2 + JWT", desc: "Enterprise SSO", num: "02" },
  { title: "Row-Level Security", desc: "PostgreSQL RLS", num: "03" },
  { title: "AES-256", desc: "Encryption at rest", num: "04" },
  { title: "Tenant Isolation", desc: "Zero bleed", num: "05" },
  { title: "AWS Multi-AZ", desc: "Cloud infrastructure", num: "06" },
];

export default function Security() {
  return (
    <section id="security" className="py-28 md:py-36 relative noise">
      <div className="absolute inset-0 bg-slate-900 rounded-[2.5rem] mx-4 md:mx-8" />

      <div className="max-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mb-4 block">
            Security
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.15]">
            Built for{" "}
            <span className="font-display italic text-gradient inline-block">enterprise trust</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Your deal data is sensitive. Our infrastructure treats it that way from the first byte.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-3xl mx-auto">
          {badges.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="p-5 md:p-6 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] hover:border-white/[0.12] transition-all duration-300 group"
            >
              <span className="text-[10px] font-mono font-bold text-indigo-400/50 group-hover:text-indigo-400 transition-colors">{b.num}</span>
              <h4 className="text-sm font-semibold text-white mt-1.5 mb-0.5">{b.title}</h4>
              <p className="text-xs text-slate-500">{b.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tenant isolation diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 max-w-xl mx-auto"
        >
          <div className="flex items-center gap-2 justify-center mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-indigo-500/30" />
            <span className="text-[10px] font-mono text-indigo-400/60 uppercase tracking-wider">Isolation Model</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-indigo-500/30" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["Firm Alpha", "Firm Beta", "Firm Gamma"].map((name) => (
              <div key={name} className="p-4 rounded-xl border border-dashed border-white/10 text-center">
                <Database size={14} className="text-indigo-400/40 mx-auto mb-2" />
                <p className="text-[11px] font-medium text-slate-300">{name}</p>
                <p className="text-[9px] text-slate-500 mt-0.5">Isolated env</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
