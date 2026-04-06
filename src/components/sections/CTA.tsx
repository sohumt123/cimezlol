"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-28 md:py-36">
      <div className="max-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-8 md:px-16 py-16 md:py-24 text-center"
        >
          {/* Ambient blobs */}
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-fuchsia-600/15 rounded-full blur-[100px]" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-6 max-w-2xl mx-auto leading-[1.1]">
              Ready to move at the{" "}
              <span className="font-display italic text-gradient inline-block">speed of AI?</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-md mx-auto">
              Join the PE firms already using CIMez to make faster, smarter investment decisions.
            </p>
            <a
              href="mailto:trivsohum@gmail.com"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-full hover:bg-slate-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-px text-sm"
            >
              Request a demo
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <p className="mt-5 text-sm text-slate-500">
              <a href="mailto:trivsohum@gmail.com" className="hover:text-slate-300 transition-colors">
                trivsohum@gmail.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
