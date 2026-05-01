import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { TechBadge } from "@/src/components/ui/TechBadge";
import { portfolio } from "@/src/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Skills"
        title="A practical stack covering product interfaces, APIs, deployment, and integrations."
        description="These are the tools and capabilities I rely on most when shipping production-ready platforms."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {portfolio.skillCategories.map((category) => (
          <article
            key={category.name}
            className="rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-sm"
          >
            <h3 className="font-display text-2xl text-white">{category.name}</h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {category.items.map((item) => (
                <TechBadge key={item} label={item} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
