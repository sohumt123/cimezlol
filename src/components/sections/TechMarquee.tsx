"use client";

const techs = [
  "AWS", "Docker", "PostgreSQL", "Python", "PyMuPDF", "FAISS",
  "Playwright", "React", "Next.js", "OpenAI", "LangChain", "Redis",
  "AWS", "Docker", "PostgreSQL", "Python", "PyMuPDF", "FAISS",
  "Playwright", "React", "Next.js", "OpenAI", "LangChain", "Redis",
];

export default function TechMarquee() {
  return (
    <section className="py-16 border-y border-slate-100">
      <div className="text-center mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-300">
          Built with
        </p>
      </div>
      <div className="marquee-container overflow-hidden">
        <div className="flex animate-marquee w-max">
          {techs.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="mx-6 md:mx-10 text-sm font-medium text-slate-300 hover:text-indigo-500 transition-colors duration-300 cursor-default whitespace-nowrap"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
