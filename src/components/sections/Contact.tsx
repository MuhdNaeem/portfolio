import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { ActionLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PERSONAL_INFO } from "@/data/personal";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <Container>
        <Card padding="lg" className="overflow-hidden">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <SectionHeading
                id="contact-heading"
                eyebrow="Contact"
                title="Let’s Connect"
                description={PERSONAL_INFO.contactIntro}
              />

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {PERSONAL_INFO.location}
                </span>
                {PERSONAL_INFO.showPhonePublicly && PERSONAL_INFO.phone ? (
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-primary"
                  >
                    <Phone
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    {PERSONAL_INFO.phone}
                  </a>
                ) : null}
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5 border-t border-border-subtle pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="space-y-2.5">
                <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                  Direct Email
                </p>
                <div className="flex flex-col gap-2.5">
                  <ActionLink
                    href={`mailto:${PERSONAL_INFO.email}`}
                    variant="primary"
                    className="w-full min-w-0 justify-between"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2 overflow-hidden">
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{PERSONAL_INFO.email}</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </ActionLink>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <CopyEmailButton
                      email={PERSONAL_INFO.email}
                      className="flex-1 sm:flex-none"
                    />
                    {PERSONAL_INFO.resumeUrl ? (
                      <ActionLink
                        href={PERSONAL_INFO.resumeUrl}
                        download="Muhammad_Naeem_Resume.pdf"
                        variant="secondary"
                        size="sm"
                        className="flex-1 sm:flex-none"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Resume (PDF)
                      </ActionLink>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                  Profiles
                </p>
                <SocialLinks showLabels includeEmail={false} />
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
