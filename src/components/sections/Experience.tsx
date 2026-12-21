import { Container } from "@/components/ui/Container";
import { ExperienceItem } from "@/components/ui/ExperienceItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCE } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Work Experience"
          description="Backend engineering roles spanning AWS serverless platforms, calculation services, and automated data integrations."
        />

        <ol className="mt-10 ml-1.5 space-y-6 border-l border-border-subtle">
          {EXPERIENCE.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
