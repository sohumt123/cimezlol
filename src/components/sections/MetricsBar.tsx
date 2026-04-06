"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { metrics } from "@/lib/constants";

export default function MetricsBar() {
  return (
    <section className="py-12 bg-gradient-to-r from-sky-50 via-white to-violet-50 border-y border-slate-100">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-container px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="text-center relative"
            >
              {i > 0 && (
                <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-slate-200" />
              )}
              <div className="text-3xl md:text-4xl font-bold text-primary-900">
                <AnimatedCounter
                  target={metric.value}
                  suffix={metric.suffix}
                  prefix={metric.value === 2 ? "< " : ""}
                  decimals={metric.value === 99.9 ? 1 : 0}
                />
              </div>
              <div className="text-sm text-slate-500 mt-1">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
