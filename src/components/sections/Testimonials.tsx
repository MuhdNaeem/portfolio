import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { TESTIMONIALS } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-16 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="reviews-heading"
              eyebrow="Client Feedback"
              title="What People Say"
              description="Feedback from engineering teams and freelance collaborations."
            />
            <span className="font-mono text-[11px] text-ink-muted">
              Sample reviews — replaceable in src/data/testimonials.ts
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((review, index) => (
            <Reveal key={review.id} delayMs={index * 90} className="h-full">
              <article className="card-glass flex h-full flex-col justify-between rounded-2xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-accent"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-4 w-4 text-accent/40"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent-border bg-accent-soft font-mono text-xs font-semibold text-accent">
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink-primary">
                        {review.name}
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {review.role}, {review.company}
                      </p>
                    </div>
                  </div>
                  <Tag variant="outline" className="shrink-0 text-[10px]">
                    {review.projectTag}
                  </Tag>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
