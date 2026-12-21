import { ArrowDownRight, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { PERSONAL_INFO } from "@/data/personal";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-hero-aura relative overflow-hidden pt-16 sm:pt-24 lg:pt-28"
    >
      {/* Subtle architectural background grid with bottom fade */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_40%,transparent_100%)]"
      />

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          {/* Live availability / positioning pill */}
          <div className="mb-7 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-accent-border bg-accent-soft px-4 py-1.5 backdrop-blur-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent animate-pulse-glow" />
            <span className="font-mono text-xs font-medium tracking-wide text-accent">
              {PERSONAL_INFO.role}
            </span>
            <span className="text-border-strong" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary">
              <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          {/* High-impact display headline */}
          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-tight text-ink-primary sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
          >
            Engineering{" "}
            <span className="text-gradient-accent">AI &amp; Backend</span>{" "}
            Systems for Production
          </h1>

          {/* Concise identity + value prop */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            I&apos;m <span className="font-semibold text-ink-primary">{PERSONAL_INFO.name}</span> —{" "}
            building autonomous AI agents with{" "}
            <span className="text-ink-primary">LangChain &amp; LangGraph</span>,
            ML/DL pipelines, and resilient{" "}
            <span className="text-ink-primary">Python &amp; AWS serverless</span>{" "}
            backends.
          </p>

          {/* Primary actions */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ActionLink
              href={`mailto:${PERSONAL_INFO.email}`}
              variant="primary"
              className="shadow-[0_0_24px_var(--accent-glow)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Start a Conversation
            </ActionLink>
            <ActionLink href="#projects" variant="secondary">
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            {PERSONAL_INFO.resumeUrl ? (
              <ActionLink
                href={PERSONAL_INFO.resumeUrl}
                download="Muhammad_Naeem_Resume.pdf"
                variant="ghost"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume PDF
              </ActionLink>
            ) : null}
          </div>

          {/* Social links & specialty line */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4">
            <SocialLinks showLabels includeEmail={false} />
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-ink-muted">
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Available for full-time roles &amp; freelance AI / backend engagements
            </p>
          </div>
        </div>
      </Container>

      {/* Infinite moving tech stack marquee */}
      <div className="mt-16 sm:mt-20">
        <TechMarquee />
      </div>
    </section>
  );
}
