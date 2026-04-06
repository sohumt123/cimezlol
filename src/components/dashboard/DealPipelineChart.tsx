"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const data = [
  { stage: "Screening", count: 45 },
  { stage: "Analysis", count: 32 },
  { stage: "DD", count: 18 },
  { stage: "Negotiation", count: 8 },
  { stage: "Closed", count: 4 },
];

export default function DealPipelineChart() {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barSize={24}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
          <XAxis dataKey="stage" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} width={30} />
          <Tooltip
            contentStyle={{ background: "white", border: "1px solid #E2E8F0", borderRadius: "10px", fontSize: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}
            cursor={{ fill: "rgba(99,102,241,0.04)" }}
          />
          <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
