"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import DealPipelineChart from "@/components/dashboard/DealPipelineChart";
import DealScoreGauge from "@/components/dashboard/DealScoreGauge";
import RiskScoreChart from "@/components/dashboard/RiskScoreChart";
import ChatInterface from "@/components/dashboard/ChatInterface";
import SummaryPanel from "@/components/dashboard/SummaryPanel";

const tabs = [
  { id: "pipeline", label: "Deal Pipeline" },
  { id: "scoring", label: "Deal Scoring" },
  { id: "risk", label: "Risk Analysis" },
  { id: "chat", label: "Document Q&A" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("pipeline");

  return (
    <section id="dashboard" className="py-28 md:py-36">
      <div className="max-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-4 block">
            Platform
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.15]">
            Your command{" "}
            <span className="font-display italic text-gradient inline-block">center</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          {/* Window frame */}
          <div className="bento-card overflow-hidden glow">
            {/* Title bar */}
            <div className="flex items-center gap-3 px-5 py-3.5 bg-slate-50/80 border-b border-slate-100">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
              </div>
              <div className="flex-1">
                <div className="max-w-[220px] mx-auto bg-white border border-slate-100 rounded-lg px-3 py-1 text-[11px] text-slate-400 text-center font-mono">
                  app.cimez.ai
                </div>
              </div>
              <div className="w-12" />
            </div>

            {/* Sidebar + Content */}
            <div className="flex min-h-[460px]">
              {/* Sidebar tabs */}
              <div className="hidden md:flex flex-col w-48 border-r border-slate-100 bg-slate-50/40 py-3 px-2">
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all text-left ${
                        active
                          ? "bg-white text-slate-900 shadow-sm border border-slate-200/60"
                          : "text-slate-400 hover:text-slate-600 hover:bg-white/60"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Mobile tab bar */}
              <div className="md:hidden flex border-b border-slate-100 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 min-w-0 py-3 text-[11px] font-medium transition-all border-b-2 ${
                      activeTab === tab.id
                        ? "border-indigo-500 text-indigo-600"
                        : "border-transparent text-slate-400"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="flex-1 p-6 md:p-8">
                {activeTab === "pipeline" && (
                  <div className="grid md:grid-cols-5 gap-6">
                    <div className="md:col-span-3">
                      <p className="text-sm font-semibold text-slate-900 mb-4">Active Deals</p>
                      <DealPipelineChart />
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm font-semibold text-slate-900 mb-4">Latest</p>
                      <SummaryPanel />
                    </div>
                  </div>
                )}
                {activeTab === "scoring" && (
                  <div>
                    <p className="text-sm font-semibold text-slate-900 mb-6">Acme Corp — Deal Score</p>
                    <DealScoreGauge />
                  </div>
                )}
                {activeTab === "risk" && (
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 mb-4">Risk Radar</p>
                      <RiskScoreChart />
                    </div>
                    <div className="space-y-2.5">
                      <p className="text-sm font-semibold text-slate-900 mb-4">Assessment</p>
                      {[
                        { cat: "Market", score: 72, tag: "Low", color: "bg-emerald-50 text-emerald-700" },
                        { cat: "Financial", score: 85, tag: "Low", color: "bg-emerald-50 text-emerald-700" },
                        { cat: "Legal", score: 91, tag: "Very Low", color: "bg-emerald-50 text-emerald-700" },
                        { cat: "Operational", score: 68, tag: "Moderate", color: "bg-amber-50 text-amber-700" },
                        { cat: "Management", score: 78, tag: "Low", color: "bg-emerald-50 text-emerald-700" },
                      ].map((r) => (
                        <div key={r.cat} className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-slate-50">
                          <span className="text-sm text-slate-600">{r.cat}</span>
                          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${r.color}`}>{r.tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {activeTab === "chat" && <ChatInterface />}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
