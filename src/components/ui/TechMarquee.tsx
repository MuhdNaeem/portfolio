const MARQUEE_ITEMS = [
  "Python",
  "LangGraph",
  "LangChain",
  "AI Agents",
  "Machine Learning",
  "Deep Learning",
  "AWS Lambda",
  "API Gateway",
  "SNS / SQS",
  "AWS CDK",
  "Django",
  "FastAPI",
  "Flask",
  "Celery",
  "Redis",
  "PostgreSQL",
  "DynamoDB",
  "Docker",
  "Hypothesis",
  "Pytest",
] as const;

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core technology stack"
      className="marquee-wrapper relative overflow-hidden border-y border-border-subtle bg-surface/50 py-4"
    >
      {/* Left & right fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-canvas to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-canvas to-transparent sm:w-32"
      />

      <div className="animate-marquee flex items-center gap-3">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:border-accent-border hover:text-accent"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent/80"
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
