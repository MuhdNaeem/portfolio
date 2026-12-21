import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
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
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title={isSingleProject ? "Featured Project" : "Featured Projects"}
          description="Selected backend engineering work focused on distributed workflows, multi-tenant systems, and clean operational architecture."
        />

        <div
          className={
            isSingleProject
              ? "mt-10"
              : "mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
          }
        >
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              expanded={isSingleProject}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
