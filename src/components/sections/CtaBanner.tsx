import { ArrowUpRight, Download, Mail, Sparkles } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PERSONAL_INFO } from "@/data/personal";

export function CtaBanner() {
  return (
    <section aria-label="Call to action" className="py-12 sm:py-20">
      <Container>
        <Reveal>
          <div className="bg-hero-aura relative overflow-hidden rounded-3xl border border-accent-border bg-surface p-8 text-center shadow-[var(--shadow-card-hover)] sm:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black_30%,transparent_100%)]"
            />
            <div className="relative mx-auto max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-xs font-medium text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Let&apos;s Build Together
              </span>

              <h2 className="text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl">
                Ready to ship your next{" "}
                <span className="text-gradient-accent">AI or Backend</span>{" "}
                system?
              </h2>

              <p className="text-base leading-relaxed text-ink-secondary">
                Whether you need a Backend &amp; AI Engineer on your team or a
                freelance partner to build agents, APIs, or cloud automation—let&apos;s talk.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <ActionLink
                  href={`mailto:${PERSONAL_INFO.email}`}
                  variant="primary"
                  className="shadow-[0_0_24px_var(--accent-glow)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
