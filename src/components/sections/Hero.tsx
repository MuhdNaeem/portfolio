import { ArrowDownRight, Download, Mail } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PERSONAL_INFO } from "@/data/personal";

const CORE_STACK = [
  "Python",
  "FastAPI",
  "Django",
  "LangGraph",
  "RAG",
  "PostgreSQL",
  "AWS CDK",
  "Docker",
  "TypeScript",
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border-subtle pt-14 pb-12 sm:pt-24 sm:pb-16 lg:pt-28"
    >
      <Container>
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-wide text-ink-muted">
            {PERSONAL_INFO.name} · {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-ink-primary sm:text-5xl lg:text-[3.5rem]"
          >
            I build reliable Python backends, AI agents, and evaluated RAG systems.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
            Software engineer focused on practical systems that hold up past the
            demo stage — LangGraph workflows with human-in-the-loop controls,
            retrieval pipelines measured with automated evals, and tested AWS
            serverless and Django/FastAPI APIs.
          </p>

          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <ActionLink
              href={`mailto:${PERSONAL_INFO.email}`}
              variant="primary"
              className="w-full justify-center sm:w-auto"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email me
            </ActionLink>
            <ActionLink
              href="#projects"
              variant="secondary"
              className="w-full justify-center sm:w-auto"
            >
              Selected projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            {PERSONAL_INFO.resumeUrl ? (
              <ActionLink
                href={PERSONAL_INFO.resumeUrl}
                download="Muhammad_Naeem_Resume.pdf"
                variant="ghost"
                className="w-full justify-center sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume (PDF)
              </ActionLink>
            ) : null}
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
            <SocialLinks showLabels includeEmail={false} />
            <p className="font-mono text-[11px] text-ink-muted">
              Open to full-time backend / AI roles &amp; contract work
            </p>
          </div>

          <div
            aria-label="Core technologies"
            className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-muted"
          >
            {CORE_STACK.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-4">
                <span>{tech}</span>
                {idx < CORE_STACK.length - 1 ? (
                  <span aria-hidden="true" className="text-border-strong">
                    /
                  </span>
                ) : null}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
