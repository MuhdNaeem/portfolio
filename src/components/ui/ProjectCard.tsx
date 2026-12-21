import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Layers } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
  expanded?: boolean;
};

/**
 * Data-driven abstract architectural visual used when no real product
 * screenshot is supplied. Explicitly labeled as illustrative so it never
 * implies an actual product screenshot.
 */
function AbstractProjectVisual({ project }: { project: Project }) {
  const stackPreview = project.technologies.slice(0, 6);
  const nodes =
    project.architectureNodes && project.architectureNodes.length > 0
      ? project.architectureNodes.slice(0, 3)
      : [
          { label: "Interface", detail: project.category },
          { label: "Core System", detail: project.title },
          {
            label: "Stack",
            detail: project.technologies.slice(0, 2).join(" & ") || "Backend",
          },
        ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[210px] flex-col justify-between overflow-hidden rounded-xl border border-border-subtle bg-canvas p-4 sm:p-5"
    >
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
          <Layers className="h-3.5 w-3.5 text-accent" />
          Illustrative Overview
        </span>
        <span className="font-mono text-[11px] tabular-nums text-ink-muted">
          {project.year}
        </span>
      </div>

      {/* Abstract system topology with directional flow cues */}
      <div className="relative my-4 flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-1.5">
        {nodes.map((node, index) => {
          const isCenter = index === 1;
          const isLast = index === nodes.length - 1;
          return (
            <div
              key={node.label}
              className="flex min-w-0 flex-1 flex-col items-center gap-1.5 sm:flex-row"
            >
              <div
                className={cn(
                  "flex w-full min-w-0 flex-1 flex-col justify-between space-y-1.5 rounded-lg border p-2.5 transition-colors",
                  isCenter
                    ? "border-accent-border bg-accent-soft"
                    : "border-border-subtle bg-surface"
                )}
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full",
                    isCenter
                      ? "w-9 bg-accent"
                      : index === 0
                        ? "w-6 bg-accent/70"
                        : "w-6 bg-border-strong"
                  )}
                />
                <div className="space-y-0.5 pt-0.5">
                  <span className="block truncate font-mono text-[11px] font-semibold text-ink-primary">
                    {node.label}
                  </span>
                  <span
                    className={cn(
                      "block text-[11px] leading-snug",
                      isCenter ? "text-ink-secondary" : "text-ink-muted"
                    )}
                  >
                    {node.detail}
                  </span>
                </div>
              </div>

              {!isLast ? (
                <span className="shrink-0 text-ink-muted/70">
                  <ArrowDown className="h-3.5 w-3.5 sm:hidden" />
                  <ArrowRight className="hidden h-3.5 w-3.5 sm:block" />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="relative flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-3">
        {stackPreview.map((tech) => (
          <span
            key={tech}
            className="rounded border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectCard({ project, expanded = false }: ProjectCardProps) {
  const hasLinks = Boolean(project.liveUrl || project.repositoryUrl);

  return (
    <Card
      as="article"
      padding="lg"
      interactive
      className={cn(
        "flex h-full flex-col justify-between overflow-hidden",
        expanded &&
          "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
      )}
    >
      <div
        className={cn(
          "flex flex-col justify-between",
          expanded && "lg:col-span-7"
        )}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {project.featured ? <Tag variant="accent">Featured</Tag> : null}
            <Tag variant="outline">{project.category}</Tag>
            <span className="font-mono text-xs tabular-nums text-ink-muted">
              {project.year}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-semibold tracking-tight text-ink-primary sm:text-[1.65rem]">
              {project.title}
            </h3>
            {project.problemDomain ? (
              <p className="font-mono text-xs text-ink-muted">
                Domain: {project.problemDomain}
              </p>
            ) : null}
            <p className="text-base leading-relaxed text-ink-secondary">
              {project.description}
            </p>
          </div>

          <ul className="space-y-2.5 pt-1">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]"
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

        <div className="mt-6 space-y-5 border-t border-border-subtle pt-5">
          <div className="flex flex-wrap gap-2" aria-label="Technologies used">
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

      <div className={cn(expanded ? "lg:col-span-5" : "mt-6")}>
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
    </Card>
  );
}
