import { BrainCircuit, Server, ShieldCheck, Workflow } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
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
        <Reveal>
          <div className="max-w-3xl space-y-4">
            <SectionHeading
              id="about-heading"
              eyebrow="About & Capabilities"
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
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PERSONAL_INFO.focusAreas.map((area, index) => {
            const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length];
            return (
              <Reveal key={area.title} delayMs={index * 80} className="h-full">
                <div className="card-glass flex h-full flex-col gap-4 rounded-2xl p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-ink-primary">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {area.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
