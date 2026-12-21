import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EDUCATION } from "@/data/education";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="education-heading"
          eyebrow="Education"
          title="Academic Background"
        />

        <div className="mt-8 space-y-4">
          {EDUCATION.map((entry) => (
            <Card key={entry.id} padding="lg">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-subtle text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                      {entry.degree}
                    </h3>
                    <p className="text-base text-ink-secondary">
                      {entry.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1 pl-14 font-mono text-xs tabular-nums text-ink-muted sm:items-end sm:pl-0">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {entry.dates}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {entry.location}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
