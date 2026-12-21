import { ArrowUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <Container className="py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-ink-primary">
              {SITE_CONFIG.ownerName}
            </p>
            <p className="text-sm text-ink-muted">
              {SITE_CONFIG.footerClosing}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="flex items-center gap-2">
              <SocialLinks includeEmail={false} />
              <a
                href="#top"
                aria-label="Back to top"
                title="Back to top"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:bg-subtle hover:text-ink-primary"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="font-mono text-xs tabular-nums text-ink-muted">
              &copy; {currentYear} {SITE_CONFIG.ownerName}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
