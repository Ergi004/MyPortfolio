import { Code2, Link, Mail } from "lucide-react";

import { portfolio } from "@/src/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-black/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-xl text-white">{portfolio.person.name}</p>
          <p className="mt-2 max-w-xl leading-7">
            Full-stack developer focused on modern product interfaces, scalable
            backend services, and reliable delivery across web and mobile.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${portfolio.person.email}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-100 transition hover:border-cyan-300/40 hover:text-cyan-200"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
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
            href={portfolio.person.linkedin}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-100 transition hover:border-cyan-300/40 hover:text-cyan-200"
            aria-label="LinkedIn placeholder"
          >
            <Link className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
