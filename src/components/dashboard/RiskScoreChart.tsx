"use client";

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

const data = [
  { cat: "Market", score: 72 },
  { cat: "Financial", score: 85 },
  { cat: "Legal", score: 91 },
  { cat: "Operational", score: 68 },
  { cat: "Mgmt", score: 78 },
];

export default function RiskScoreChart() {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid stroke="#E2E8F0" />
          <PolarAngleAxis dataKey="cat" tick={{ fontSize: 11, fill: "#64748B" }} />
          <Radar dataKey="score" stroke="#6366F1" fill="#6366F1" fillOpacity={0.12} strokeWidth={2} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
