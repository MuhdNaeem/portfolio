import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Tag } from "@/components/ui/Tag";
import { PERSONAL_INFO } from "@/data/personal";

const CORE_STRENGTHS = [
  "Python",
  "AI Agents (LangChain · LangGraph)",
  "ML & DL",
  "AWS Serverless",
] as const;

function SystemMotif() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
    >
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative">
        <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
          <span className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            Backend &amp; AI Architecture
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Illustrative
          </span>
        </div>

        <svg
          viewBox="0 0 380 236"
          fill="none"
          className="h-auto w-full text-ink-muted"
        >
          {/* Base structural connectors */}
          <path
            d="M96 58 H144 M236 58 H274 M190 84 V126 M96 168 H144 M236 168 H274"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.4"
          />
          <path
            d="M320 82 V142"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.35"
            strokeDasharray="3 3"
          />
          {/* Animated accent flow along main path (disabled on reduced motion) */}
          <path
            d="M96 58 H144 M236 58 H274 M190 84 V126"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeDasharray="5 7"
            className="animate-signal-flow"
          />

          {/* Node 1: API Gateway */}
          <rect
            x="16"
            y="34"
            width="80"
            height="48"
            rx="9"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
          />
          <text
            x="56"
            y="55"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            APIs
          </text>
          <text
            x="56"
            y="70"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            REST / WS
          </text>

          {/* Node 2: AI Agents / LangGraph */}
          <rect
            x="144"
            y="30"
            width="92"
            height="54"
            rx="10"
            fill="var(--bg-canvas)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <text
            x="190"
            y="54"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            AI Agents
          </text>
          <text
            x="190"
            y="70"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="9.2"
            fontFamily="var(--font-mono)"
          >
            LangGraph
          </text>

          {/* Node 3: AWS Event Bus */}
          <rect
            x="274"
            y="34"
            width="90"
            height="48"
            rx="9"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
          />
          <text
            x="319"
            y="55"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            SNS / SQS
          </text>
          <text
            x="319"
            y="70"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            Fan-Out
          </text>

          {/* Node 4: ML / DL */}
          <rect
            x="16"
            y="142"
            width="80"
            height="52"
            rx="9"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
          />
          <text
            x="56"
            y="165"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            ML / DL
          </text>
          <text
            x="56"
            y="180"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            Models
          </text>

          {/* Node 5: Workers / Lambda */}
          <rect
            x="144"
            y="126"
            width="92"
            height="68"
            rx="10"
            fill="var(--bg-canvas)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <circle cx="190" cy="146" r="3.5" fill="var(--accent)" />
          <text
            x="190"
            y="165"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            Services
          </text>
          <text
            x="190"
            y="181"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            Lambda / CDK
          </text>

          {/* Node 6: DLQ */}
          <rect
            x="274"
            y="142"
            width="90"
            height="52"
            rx="9"
            fill="var(--bg-subtle)"
            stroke="var(--border-strong)"
            strokeWidth="1.25"
          />
          <text
            x="319"
            y="165"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
          >
            DLQ
          </text>
          <text
            x="319"
            y="180"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            Resilience
          </text>

          {/* Corner alignment dots */}
          <circle cx="10" cy="12" r="1.8" fill="currentColor" fillOpacity="0.3" />
          <circle cx="370" cy="12" r="1.8" fill="currentColor" fillOpacity="0.3" />
          <circle cx="10" cy="224" r="1.8" fill="currentColor" fillOpacity="0.3" />
          <circle cx="370" cy="224" r="1.8" fill="currentColor" fillOpacity="0.3" />
        </svg>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border-subtle pt-4 font-mono text-[11px] text-ink-muted">
          <div className="rounded-md border border-border-subtle bg-subtle px-2 py-1.5 text-center">
            Python
          </div>
          <div className="rounded-md border border-border-subtle bg-subtle px-2 py-1.5 text-center">
            LangChain
          </div>
          <div className="rounded-md border border-border-subtle bg-subtle px-2 py-1.5 text-center">
            AWS CDK
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-hero-wash relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Tag variant="accent">{PERSONAL_INFO.role}</Tag>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <MapPin
                  className="h-3.5 w-3.5 text-accent"
                  aria-hidden="true"
                />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <div className="space-y-4">
              <h1
                id="hero-heading"
                className="text-4xl font-semibold tracking-tight text-ink-primary sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              >
                {PERSONAL_INFO.name}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ActionLink
                href={`mailto:${PERSONAL_INFO.email}`}
                variant="primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </ActionLink>
              <ActionLink href="#projects" variant="secondary">
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
              {PERSONAL_INFO.resumeUrl ? (
                <ActionLink
                  href={PERSONAL_INFO.resumeUrl}
                  download="Muhammad_Naeem_Resume.pdf"
                  variant="secondary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </ActionLink>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
              <SocialLinks showLabels includeEmail={false} />
              <p className="font-mono text-xs text-ink-muted">
                {CORE_STRENGTHS.join(" · ")}
              </p>
            </div>
          </div>

          <div className="hidden md:block lg:col-span-5">
            <SystemMotif />
          </div>
        </div>
      </Container>
    </section>
  );
}
