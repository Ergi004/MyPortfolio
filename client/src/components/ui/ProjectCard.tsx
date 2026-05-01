"use client";

import { ArrowUpRight, ExternalLink, Eye, Sparkles } from "lucide-react";

import type { ProjectItem } from "@/src/data/portfolio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/Dialog";
import { TechBadge } from "@/src/components/ui/TechBadge";

type ProjectCardProps = {
  project: ProjectItem;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.06]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/18 bg-amber-300/8 px-3 py-1 text-xs uppercase tracking-[0.28em] text-amber-100/80">
            <Sparkles className="h-3.5 w-3.5" />
            Featured build
          </div>
          <h3 className="mt-4 font-display text-2xl text-white">{project.name}</h3>
        </div>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-slate-950/70 text-slate-100 transition hover:border-cyan-300/40 hover:text-cyan-200"
            aria-label={`Open ${project.name}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : null}
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
      {project.link ? (
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-amber-300 px-5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
          >
            <ExternalLink className="h-4 w-4" />
            Go to link
          </a>
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:text-cyan-200"
              >
                <Eye className="h-4 w-4" />
                Open live preview
              </button>
            </DialogTrigger>
            <DialogContent className="p-4 sm:p-6">
              <DialogHeader className="pr-12">
                <DialogTitle className="font-display text-2xl text-white">
                  {project.name}
                </DialogTitle>
                <DialogDescription className="text-sm leading-6 text-slate-400">
                  Live preview loaded from the public site. If the preview is blank,
                  the website is blocking iframe embedding via security headers.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-5 overflow-hidden rounded-[1.25rem] border border-white/10 bg-slate-950">
                <iframe
                  src={project.link}
                  title={`${project.name} live preview`}
                  loading="lazy"
                  className="h-[70vh] min-h-[480px] w-full"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      ) : null}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
          Key features
        </p>
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <TechBadge key={item} label={item} />
        ))}
      </div>
    </article>
  );
}
