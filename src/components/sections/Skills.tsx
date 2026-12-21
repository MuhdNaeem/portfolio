import { BrainCircuit, Cloud, Code2, Database, Server } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { SKILL_GROUPS } from "@/data/skills";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS = {
  "ai-ml": BrainCircuit,
  languages: Code2,
  "backend-frameworks": Server,
  "cloud-devops": Cloud,
  "databases-tools": Database,
} as const;

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Technical Skills"
          description="AI engineering frameworks, machine learning, backend languages, AWS cloud services, databases, and testing tools."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon =
              CATEGORY_ICONS[group.id as keyof typeof CATEGORY_ICONS] ?? Code2;
            const isLeadCategory = group.id === "ai-ml";

            return (
              <Card
                key={group.id}
                padding="md"
                interactive
                className={cn(
                  "flex flex-col gap-4",
                  isLeadCategory && "border-accent-border md:col-span-2"
                )}
              >
                <div className="flex items-center gap-3 border-b border-border-subtle pb-3.5">
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 items-center justify-center rounded-lg border text-accent",
                      isLeadCategory
                        ? "border-accent-border bg-accent-soft"
                        : "border-border-subtle bg-subtle"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-ink-primary">
                    {group.category}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Tag variant={isLeadCategory ? "accent" : "default"}>
                        {skill}
                      </Tag>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
