"use client";

import { TrendingUp, AlertTriangle, Check } from "lucide-react";

export default function SummaryPanel() {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-900">Acme Corp</h4>
        <p className="text-[11px] text-slate-400">Series B &middot; 47 pages &middot; 2h ago</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Revenue", value: "$45M" },
          { label: "EBITDA", value: "$12M" },
          { label: "Growth", value: "23%" },
          { label: "Score", value: "82" },
        ].map((s) => (
          <div key={s.label} className="bg-slate-50 rounded-lg p-2.5">
            <p className="text-[10px] text-slate-400">{s.label}</p>
            <p className="text-sm font-semibold text-slate-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-start gap-2 p-2 rounded-lg bg-amber-50/60">
          <AlertTriangle size={11} className="text-amber-500 mt-0.5 flex-shrink-0" />
          <p className="text-[11px] text-amber-700">Customer conc. 62%</p>
        </div>
        <div className="flex items-start gap-2 p-2 rounded-lg bg-emerald-50/60">
          <Check size={11} className="text-emerald-500 mt-0.5 flex-shrink-0" />
          <p className="text-[11px] text-emerald-700">Strong margin expansion</p>
        </div>
        <div className="flex items-start gap-2 p-2 rounded-lg bg-indigo-50/60">
          <TrendingUp size={11} className="text-indigo-500 mt-0.5 flex-shrink-0" />
          <p className="text-[11px] text-indigo-700">34% proj. CAGR</p>
        </div>
      </div>
    </div>
  );
}
