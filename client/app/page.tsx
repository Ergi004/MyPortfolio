import { Footer } from "@/src/components/layout/Footer";
import { Navbar } from "@/src/components/layout/Navbar";
import { AboutSection } from "@/src/components/sections/AboutSection";
import { ContactSection } from "@/src/components/sections/ContactSection";
import { ExperienceSection } from "@/src/components/sections/ExperienceSection";
import { HeroSection } from "@/src/components/sections/HeroSection";
import { ProjectsSection } from "@/src/components/sections/ProjectsSection";
import { ServicesSection } from "@/src/components/sections/ServicesSection";
import { SkillsSection } from "@/src/components/sections/SkillsSection";

export default function Home() {
  return (
    <div className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(103,232,249,0.16),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.12),_transparent_24%),linear-gradient(180deg,_rgba(7,15,24,0.98)_0%,_rgba(5,10,18,1)_55%,_rgba(3,7,14,1)_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:88px_88px] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.75),transparent)]" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
