import { Code2, Download, Mail } from "lucide-react";

import { portfolio } from "@/src/data/portfolio";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-8">
        <a href="#top" className="min-w-0">
          <p className="font-display text-xl tracking-[0.16em] text-white uppercase">
            Ergi Lama
          </p>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
            Full-Stack Developer
          </p>
        </a>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-cyan-200"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={portfolio.person.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-100 transition hover:border-cyan-300/40 hover:text-cyan-200"
            aria-label="GitHub"
          >
            <Code2 className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${portfolio.person.email}`}
            className="hidden h-11 items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 text-sm text-slate-100 transition hover:border-cyan-300/40 hover:text-cyan-200 sm:inline-flex"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
          <a
            href={portfolio.person.resumePath}
            download="Ergi-Lama-Resume.pdf"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-amber-300 px-4 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
