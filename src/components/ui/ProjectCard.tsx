import { ArrowUpRight, Code2 } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
  index?: number;
  expanded?: boolean;
};

export function ProjectCard({ project, index, expanded = false }: ProjectCardProps) {
  const hasLinks = Boolean(project.liveUrl || project.repositoryUrl);
  const numberLabel =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <article
      className={cn(
        "card-glass flex h-full flex-col justify-between gap-5 rounded-xl p-5 sm:p-6",
        expanded && "lg:p-8"
      )}
    >
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-3 border-b border-border-subtle pb-3">
          <div className="flex min-w-0 items-baseline gap-2.5">
            {numberLabel ? (
              <span className="font-mono text-xs tabular-nums text-ink-muted">
                {numberLabel}
              </span>
            ) : null}
            <span className="truncate font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {project.category}
            </span>
          </div>
          <span className="shrink-0 font-mono text-xs tabular-nums text-ink-muted">
            {project.year}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight text-ink-primary sm:text-xl">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary">
            {project.description}
          </p>
        </div>

        <ul className="space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4 border-t border-border-subtle pt-4">
        <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
          {project.technologies.join(" · ")}
        </p>

        {hasLinks ? (
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl ? (
              <ActionLink
                href={project.liveUrl}
                external
                variant="primary"
                size="sm"
              >
                Live demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ActionLink>
            ) : null}
            {project.repositoryUrl ? (
              <ActionLink
                href={project.repositoryUrl}
                external
                variant="secondary"
                size="sm"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                Source
              </ActionLink>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
