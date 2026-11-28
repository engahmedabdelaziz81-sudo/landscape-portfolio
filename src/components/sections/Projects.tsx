import { getSortedProjects, projectCategories } from "@/content/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects-title"
            eyebrow="Projects Portfolio"
            title="Selected work across resorts, hotels and developments."
          />
          <Reveal delay={0.1} className="max-w-md text-sm text-ink-soft lg:pb-2">
            <p>
              Open any project for scope, role and key figures. <span className="text-sand-600">Entries shown are sample
              placeholders — replace them with your own projects.</span>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-12">
          <ProjectGrid projects={getSortedProjects()} categories={projectCategories} />
        </Reveal>
      </div>
    </section>
  );
}
