"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Process", href: "#pipeline" },
  { label: "Features", href: "#features" },
  { label: "Platform", href: "#dashboard" },
  { label: "Security", href: "#security" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled ? "py-3" : "py-5"
    }`}>
      <div className={`max-w-6xl mx-auto px-5 transition-all duration-500 ${
        scrolled ? "bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-lg shadow-slate-900/[0.04] mx-5 sm:mx-8 lg:mx-auto py-3 px-5" : ""
      }`}>
        <div className="flex items-center justify-between">
          <a href="#" className="text-lg font-semibold tracking-tight text-slate-900">
            CIM<span className="text-indigo-600">ez</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-[13px] font-medium text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100/60 transition-all"
              >
                {l.label}
              </a>
            ))}
            <div className="w-px h-5 bg-slate-200 mx-2" />
            <a
              href="mailto:trivsohum@gmail.com"
              className="ml-1 px-5 py-2 text-[13px] font-medium bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors"
            >
              Get in touch
            </a>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-4 pb-2 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg"
              >
                {l.label}
              </a>
            ))}
            <a
              href="mailto:trivsohum@gmail.com"
              className="block px-4 py-2.5 text-sm font-medium text-indigo-600"
            >
              Get in touch
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
