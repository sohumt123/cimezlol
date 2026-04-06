"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  hover?: boolean;
}

export default function GlassCard({ children, className = "", dark = false, hover = true }: GlassCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`
        ${dark ? "bg-white/5 backdrop-blur-lg border border-white/10" : "bg-white/60 backdrop-blur-md border border-slate-200/50"}
        rounded-2xl p-6
        ${hover ? "transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
