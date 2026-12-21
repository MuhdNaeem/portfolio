import { Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { ExperienceEntry } from "@/types/portfolio";

type ExperienceItemProps = {
  entry: ExperienceEntry;
};

export function ExperienceItem({ entry }: ExperienceItemProps) {
  return (
    <li className="relative pl-6 sm:pl-8">
      {/* Timeline rail marker */}
      <span
        aria-hidden="true"
        className={
          entry.current
            ? "absolute top-6 left-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-canvas bg-accent ring-4 ring-accent-soft"
            : "absolute top-6 left-0 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-border-strong bg-surface"
        }
      />

      <Card padding="lg" interactive>
        <div className="flex flex-col gap-3 border-b border-border-subtle pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl">
                {entry.role}
              </h3>
              {entry.current ? <Tag variant="accent">Current</Tag> : null}
            </div>
            <p className="text-base font-medium text-accent">{entry.company}</p>
          </div>

          <div className="flex flex-col gap-1 font-mono text-xs tabular-nums text-ink-muted sm:items-end">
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

        <ul className="mt-4 space-y-3">
          {entry.highlights.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </Card>
    </li>
  );
}
