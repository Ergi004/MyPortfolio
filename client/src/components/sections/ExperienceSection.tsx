import { ExperienceCard } from "@/src/components/ui/ExperienceCard";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { portfolio } from "@/src/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Experience"
        title="Hands-on product work across startups, freelance builds, and in-house development teams."
        description="The focus has consistently been the same: ship useful software, structure the system well, and support real users with reliable features."
      />
      <div className="mt-12 space-y-6 border-l border-white/10 pl-6 md:pl-8">
        {portfolio.experiences.map((item) => (
          <div key={`${item.company}-${item.role}`} className="relative">
            <span className="absolute -left-[1.95rem] top-9 h-3 w-3 rounded-full border border-slate-950 bg-cyan-300 md:-left-[2.45rem]" />
            <ExperienceCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
