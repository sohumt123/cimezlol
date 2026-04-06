"use client";

import { Send, Bot, User } from "lucide-react";

const msgs = [
  { role: "user", text: "What are the key risk factors in this CIM?" },
  { role: "ai", text: "Based on the 47-page CIM for Acme Corp:\n\n1. **Customer concentration** — top 3 clients = 62% of revenue\n2. **Regulatory exposure** — pending FDA approval on 2 lines\n3. **Key person risk** — CTO holds critical IP\n\nOverall risk score: 72/100 (Moderate)" },
  { role: "user", text: "Summarize 3-year financial projections." },
  { role: "ai", text: "**Revenue:** $45M → $62M → $81M (34% CAGR)\n**EBITDA:** $12M → $18M → $26M (margin 27% → 32%)\n**FCF:** $8M → $13M → $19M\n\nAssumptions: 15% organic + 2 tuck-in acquisitions. Capex < 8%." },
];

export default function ChatInterface() {
  return (
    <div className="flex flex-col h-80">
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "ai" && (
              <div className="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0 mt-1">
                <Bot size={12} className="text-indigo-500" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
              m.role === "user"
                ? "bg-slate-900 text-white rounded-br-md"
                : "bg-slate-50 text-slate-700 rounded-bl-md"
            }`}>
              <div
                className="whitespace-pre-line"
                dangerouslySetInnerHTML={{
                  __html: m.text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br/>"),
                }}
              />
            </div>
            {m.role === "user" && (
              <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 mt-1">
                <User size={12} className="text-slate-400" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 p-2 bg-slate-50 rounded-xl border border-slate-100">
        <input
          type="text"
          placeholder="Ask about this CIM..."
          className="flex-1 bg-transparent text-sm outline-none text-slate-600 placeholder:text-slate-300 px-2"
          disabled
        />
        <button className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center">
          <Send size={12} className="text-white" />
        </button>
      </div>
    </div>
  );
}
