import { ProjectCard } from "@/src/components/ui/ProjectCard";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { portfolio } from "@/src/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Projects"
        title="Selected builds spanning collaboration software, commerce, travel, and mobile products."
        description="Each project here reflects end-to-end execution across interface design, backend services, integrations, and product logic."
      />
      <div className="mt-12 grid gap-6 xl:grid-cols-2">
        {portfolio.projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
