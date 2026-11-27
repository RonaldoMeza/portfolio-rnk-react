import { SiteHeader } from "@/components/site-header"
import { AboutSection } from "@/sections/about/about-section"
import { ProjectsSection } from "@/sections/projects/projects-section"
import { SkillsSection } from "@/sections/skills/skills-section"
import { ContactSection } from "@/sections/contact/contact-section"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="relative">
        <SiteHeader />
      </div>
      <main className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 py-12 sm:py-16 lg:py-10">
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  )
}
