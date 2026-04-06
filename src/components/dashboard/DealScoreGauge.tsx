"use client";

const breakdown = [
  { cat: "Financial Health", score: 88, color: "#6366F1" },
  { cat: "Market Position", score: 76, color: "#818CF8" },
  { cat: "Growth Trajectory", score: 82, color: "#A78BFA" },
  { cat: "Risk Profile", score: 71, color: "#C084FC" },
  { cat: "Management Quality", score: 90, color: "#E879F9" },
];

export default function DealScoreGauge() {
  const score = 82;
  const r = 50;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);

  return (
    <div className="flex flex-col md:flex-row items-center gap-10">
      <div className="relative w-36 h-36 flex-shrink-0">
        <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={r} fill="none" stroke="#F1F5F9" strokeWidth="8" />
          <circle
            cx="60" cy="60" r={r} fill="none"
            stroke="url(#scoreGrad)" strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={offset}
          />
          <defs>
            <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#E879F9" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-slate-900">{score}</span>
          <span className="text-[10px] text-slate-400">of 100</span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-3">
        {breakdown.map((b) => (
          <div key={b.cat}>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-600 font-medium">{b.cat}</span>
              <span className="text-slate-400 font-mono">{b.score}</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${b.score}%`, backgroundColor: b.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
