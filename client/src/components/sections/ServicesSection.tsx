import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { portfolio } from "@/src/data/portfolio";

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="What I Build"
        title="Product and engineering support across the core areas companies usually need most."
        description="From MVPs to internal tools and customer-facing platforms, I can contribute across the stack without losing sight of product quality."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {portfolio.services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className="rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-300/28 hover:bg-white/[0.06]"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/14 bg-cyan-300/10 text-cyan-100">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {service.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
