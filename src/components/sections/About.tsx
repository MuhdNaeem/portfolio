import { BrainCircuit, Server, ShieldCheck, Workflow } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO } from "@/data/personal";

const FOCUS_ICONS = [BrainCircuit, Workflow, Server, ShieldCheck] as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24"
    >
      <Container>
        <div className="space-y-10">
          <div className="max-w-3xl space-y-4">
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="Backend & AI Engineer"
            />
            {PERSONAL_INFO.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-ink-secondary sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PERSONAL_INFO.focusAreas.map((area, index) => {
              const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length];
              return (
                <Card
                  key={area.title}
                  padding="md"
                  interactive
                  className="flex h-full flex-col gap-3"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-ink-primary">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {area.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
