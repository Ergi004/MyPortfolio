import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";

import { portfolio } from "@/src/data/portfolio";

export function HeroSection() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid max-w-7xl gap-12 max-md:px-6 pb-20 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-28 lg:pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/18 bg-cyan-300/8 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-100/80">
            <Sparkles className="h-3.5 w-3.5" />
            {portfolio.person.availability}
          </div>
          <p className="mt-8 text-sm uppercase tracking-[0.42em] text-slate-400">
            Hi, I&apos;m {portfolio.person.name}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
            {portfolio.person.headline}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            {portfolio.person.summary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <MapPin className="h-4 w-4 text-cyan-200" />
              {portfolio.person.location}
            </div>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2">
              {portfolio.person.experience}
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-amber-300 px-6 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:text-cyan-200"
            >
              Contact Me
            </a>
            <a
              href={portfolio.person.resumePath}
              download="Ergi-Lama-Resume.pdf"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-slate-950/80 px-6 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:text-cyan-200"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_top,_rgba(103,232,249,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.16),_transparent_34%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.36em] text-slate-400">
                Core Profile
              </p>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-200">
                Open to opportunities
              </span>
            </div>
            <div className="mt-10 space-y-6">
              {portfolio.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.6rem] border border-white/8 bg-slate-950/60 p-5"
                >
                  <p className="font-display text-3xl text-white">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[1.6rem] border border-white/8 bg-[linear-gradient(135deg,rgba(251,191,36,0.14),rgba(103,232,249,0.12))] p-5">
              <p className="text-xs uppercase tracking-[0.34em] text-slate-200/70">
                Focus areas
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-100">
                React and Next.js frontends, NestJS and Node.js backends, SQL
                data models, authentication, dashboard UX, e-commerce logic,
                AI-driven product features, and reliable deployment workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
