"use client";

import { useState } from "react";
import {
  Blocks,
  Compass,
  FlaskConical,
  Layers,
  Rocket,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Discovery",
    icon: Compass,
    summary:
      "Scope the exact business bottleneck, data inputs, edge cases, and success metrics before writing code.",
    deliverables: ["Problem framing", "Data & API audit", "Target KPIs"],
  },
  {
    step: "02",
    title: "Architecture",
    icon: Layers,
    summary:
      "Design clean backend boundaries, AWS serverless flows, or LangGraph agent state machines built for reliability.",
    deliverables: ["System diagram", "DB & queue schema", "AWS CDK plan"],
  },
  {
    step: "03",
    title: "Build",
    icon: Blocks,
    summary:
      "Ship production Python services, REST/WebSocket APIs, and multi-step AI agent workflows in fast iterations.",
    deliverables: ["Core backend APIs", "Agent orchestration", "Async workers"],
  },
  {
    step: "04",
    title: "Eval & QA",
    icon: FlaskConical,
    summary:
      "Verify deterministic invariants, idempotency, and agent accuracy with automated Pytest and Hypothesis suites.",
    deliverables: ["Property-based tests", "Edge-case validation", "Load checks"],
  },
  {
    step: "05",
    title: "Deploy",
    icon: Rocket,
    summary:
      "Automate repeatable releases with CI/CD, Docker, and infrastructure-as-code so shipping stays boring.",
    deliverables: ["CI/CD pipelines", "IaC deployment", "Zero-downtime release"],
  },
  {
    step: "06",
    title: "Scale",
    icon: TrendingUp,
    summary:
      "Monitor throughput, DLQ behavior, latency, and model performance—tuning bottlenecks as traffic grows.",
    deliverables: ["CloudWatch alerts", "Queue tuning", "Cost optimization"],
  },
] as const;

export function BuildCycle() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PIPELINE_STEPS[activeIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            id="process-heading"
            eyebrow="How I Build"
            title="From Idea to Production"
            description="A repeatable engineering cycle inspired by high-velocity AI delivery—focused on reliability, not just demos."
          />
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Step selector rail */}
            <div
              role="tablist"
              aria-label="Engineering build cycle stages"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2"
            >
              {PIPELINE_STEPS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "flex cursor-pointer flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all duration-200",
                      isActive
                        ? "border-accent bg-accent-soft shadow-[0_0_24px_var(--accent-glow)]"
                        : "border-border-subtle bg-surface hover:border-border-strong hover:bg-surface-elevated"
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold tabular-nums",
                          isActive ? "text-accent" : "text-ink-muted"
                        )}
                      >
                        {item.step}
                      </span>
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          isActive ? "text-accent" : "text-ink-muted"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        isActive ? "text-ink-primary" : "text-ink-secondary"
                      )}
                    >
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active stage spotlight */}
            <div
              role="tabpanel"
              className="card-glass relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-7"
            >
              <div
                aria-hidden="true"
                className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-25"
              />
              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent">
                    <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    Stage {activeStep.step} / 06
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-2xl font-semibold tracking-tight text-ink-primary sm:text-3xl">
                    {activeStep.title}
                  </h3>
                  <p className="max-w-xl text-base leading-relaxed text-ink-secondary">
                    {activeStep.summary}
                  </p>
                </div>
              </div>

              <div className="relative mt-8 border-t border-border-subtle pt-5">
                <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                  Key Outputs
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeStep.deliverables.map((output) => (
                    <span
                      key={output}
                      className="rounded-lg border border-border-subtle bg-subtle/60 px-3 py-1.5 font-mono text-xs text-ink-primary"
                    >
                      {output}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
