import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { portfolio } from "@/src/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="About"
          title="A product-minded full-stack developer with hands-on delivery experience."
          description="I work across the frontend, backend, and deployment layers with a bias toward clarity, performance, and maintainable systems."
        />
        <div className="grid gap-5">
          {portfolio.about.map((paragraph) => (
            <div
              key={paragraph}
              className="rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-6 text-base leading-8 text-slate-300 backdrop-blur-sm"
            >
              {paragraph}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
