"use client";

const links = [
  { label: "Process", href: "#pipeline" },
  { label: "Features", href: "#features" },
  { label: "Platform", href: "#dashboard" },
  { label: "Security", href: "#security" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 py-12">
      <div className="max-container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="text-lg font-semibold text-slate-900 tracking-tight">
              CIM<span className="text-indigo-600">ez</span>
            </span>
            <p className="text-sm text-slate-400 mt-1">AI-powered due diligence.</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
                {l.label}
              </a>
            ))}
            <a href="mailto:trivsohum@gmail.com" className="text-sm text-indigo-500 hover:text-indigo-600 transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-300">
            &copy; {new Date().getFullYear()} CIMez &middot; Atlanta, GA
          </p>
        </div>
      </div>
    </footer>
  );
}
