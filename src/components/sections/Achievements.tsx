import { Award } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { ACHIEVEMENTS } from "@/data/education";

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-16 sm:py-20"
    >
      <Container>
        <SectionHeading
          id="achievements-heading"
          eyebrow="Achievement"
          title="Competitive Programming"
        />

        <div className="mt-8 space-y-4">
          {ACHIEVEMENTS.map((item) => (
            <Card
              key={item.id}
              padding="lg"
              interactive
              className="relative overflow-hidden border-accent-border bg-surface"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-accent"
              />
              <div className="flex flex-col gap-4 pl-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                        {item.title}
                      </h3>
                      <Tag variant="accent" className="tabular-nums">
                        {item.year}
                      </Tag>
                    </div>
                    <p className="font-mono text-xs text-ink-muted">
                      {item.event}
                    </p>
                    <p className="max-w-2xl pt-1 text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
