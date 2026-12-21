import type { ExperienceEntry } from "@/types/portfolio";

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    id: "nexario",
    company: "Nexario",
    role: "Software Engineer (Backend)",
    dates: "September 2025 — Present",
    location: "Lahore, Pakistan",
    current: true,
    highlights: [
      "Architected an event-driven serverless platform on AWS using Lambda, API Gateway, SNS, and SQS, implementing asynchronous event fan-out with Dead-Letter Queues (DLQ) for resilient execution.",
      "Engineered high-throughput calculation services with optimized state retrieval, idempotency, and accumulator mechanisms for reliable processing at scale.",
      "Automated modular cloud infrastructure via AWS CDK and built a regression test framework with property-based testing (Hypothesis) to verify mathematical invariants and determinism across 16 jurisdictions.",
    ],
  },
  {
    id: "techtics-ai",
    company: "Techtics.ai",
    role: "Backend & Automation Engineer",
    dates: "June 2025 — September 2025",
    location: "Lahore, Pakistan",
    current: false,
    highlights: [
      "Built webhook-driven integrations and custom REST APIs in n8n to automate reliable data synchronization between marketing platforms and databases.",
      "Engineered fault-tolerant web scraping pipelines with custom rate-limiting and automated validation to ingest high-volume prospect records.",
    ],
  },
];
