import { ArrowRight, ArrowUpRight, Code2, Layers } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
  expanded?: boolean;
};

function AbstractProjectVisual({ project }: { project: Project }) {
  const nodes =
    project.architectureNodes && project.architectureNodes.length > 0
      ? project.architectureNodes.slice(0, 3)
      : [
          { label: "Input", detail: project.category },
          { label: "Core", detail: project.title },
          {
            label: "Stack",
            detail: project.technologies.slice(0, 2).join(" & ") || "Backend",
          },
        ];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-border-subtle bg-canvas/80 p-3.5"
    >
      <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
        <Layers className="h-3 w-3 text-accent" />
        System Flow
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {nodes.map((node, index) => {
          const isCenter = index === 1;
          const isLast = index === nodes.length - 1;
          return (
            <div key={node.label} className="inline-flex items-center gap-1.5">
              <div
                className={cn(
                  "rounded-md border px-2.5 py-1.5",
                  isCenter
                    ? "border-accent-border bg-accent-soft"
                    : "border-border-subtle bg-surface"
                )}
              >
                <span className="block font-mono text-[11px] font-semibold leading-tight text-ink-primary">
                  {node.label}
                </span>
                <span
                  className={cn(
                    "block text-[10px] leading-tight",
                    isCenter ? "text-accent" : "text-ink-muted"
                  )}
                >
                  {node.detail}
                </span>
              </div>
              {!isLast ? (
                <ArrowRight className="h-3 w-3 shrink-0 text-ink-muted/60" />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectCard({ project, expanded = false }: ProjectCardProps) {
  const hasLinks = Boolean(project.liveUrl || project.repositoryUrl);

  return (
    <article
      className={cn(
        "card-glass flex h-full flex-col justify-between gap-5 overflow-hidden rounded-2xl p-6",
        expanded && "grid grid-cols-1 gap-8 p-7 lg:grid-cols-12 lg:items-center"
      )}
    >
      <div
        className={cn(
          "flex flex-1 flex-col justify-between space-y-5",
          expanded && "lg:col-span-7"
        )}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.featured ? <Tag variant="accent">Featured</Tag> : null}
              <Tag variant="outline">{project.category}</Tag>
            </div>
            <span className="font-mono text-xs tabular-nums text-ink-muted">
              {project.year}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold tracking-tight text-ink-primary">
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
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 border-t border-border-subtle pt-4">
          <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          {hasLinks ? (
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <ActionLink
                  href={project.liveUrl}
                  external
                  variant="primary"
                  size="sm"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ActionLink>
              ) : null}
              {project.repositoryUrl ? (
                <ActionLink
                  href={project.repositoryUrl}
                  external
                  variant="secondary"
                  size="sm"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  Source Code
                </ActionLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className={cn(expanded && "lg:col-span-5")}>
        {project.image ? (
          <div className="overflow-hidden rounded-xl border border-border-subtle bg-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.imageAlt ?? `${project.title} preview`}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <AbstractProjectVisual project={project} />
        )}
      </div>
    </article>
  );
}
