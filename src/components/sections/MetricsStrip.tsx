import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { METRICS } from "@/data/metrics";

export function MetricsStrip() {
  return (
    <section
      aria-label="Impact metrics"
      className="relative py-10 sm:py-14"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {METRICS.map((metric) => (
              <div
                key={metric.id}
                className="card-glass group flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div className="text-3xl font-semibold tracking-tight text-gradient-accent sm:text-4xl">
                  {typeof metric.value === "number" ? (
                    <AnimatedCounter
                      target={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  ) : (
                    metric.displayText
                  )}
                </div>
                <div className="mt-3 space-y-1">
                  <p className="text-sm font-semibold text-ink-primary">
                    {metric.label}
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {metric.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
