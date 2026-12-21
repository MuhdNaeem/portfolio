import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";

export function Projects() {
  const isSingleProject = PROJECTS.length === 1;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected Work"
            title={isSingleProject ? "Featured Project" : "Featured Projects"}
            description="Production AI agents, distributed serverless engines, and scalable backend systems."
          />
        </Reveal>

        <div
          className={
            isSingleProject
              ? "mt-10"
              : PROJECTS.length === 3
                ? "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                : "mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
          }
        >
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 90} className="h-full">
              <ProjectCard project={project} expanded={isSingleProject} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
