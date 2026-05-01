import { ArrowUpRight } from "lucide-react";

import type { ExperienceItem } from "@/src/data/portfolio";
import { TechBadge } from "@/src/components/ui/TechBadge";

type ExperienceCardProps = {
  item: ExperienceItem;
};

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <article className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="inline-flex rounded-full border border-cyan-300/14 bg-cyan-300/8 px-3 py-1 text-xs uppercase tracking-[0.28em] text-cyan-100/85">
            {item.type}
          </div>
          <h3 className="mt-4 font-display text-2xl text-white">
            {item.role}{" "}
            <span className="text-slate-400">— {item.company}</span>
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            {item.dates} · {item.location}
          </p>
        </div>
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/12 bg-slate-950/70 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-300/40 hover:text-cyan-200"
          >
            Visit
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : null}
      </div>
      {item.description ? (
        <p className="mt-5 text-sm leading-7 text-slate-300">{item.description}</p>
      ) : null}
      <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-200">
        {item.responsibilities.map((responsibility) => (
          <li key={responsibility} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
            <span>{responsibility}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {item.tech.map((tech) => (
          <TechBadge key={tech} label={tech} />
        ))}
      </div>
    </article>
  );
}
