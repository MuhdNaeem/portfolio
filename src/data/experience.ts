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
      "Architected an event-driven AWS serverless platform (Lambda, API Gateway, SNS, SQS) with async fan-out and Dead-Letter Queues.",
      "Engineered high-throughput calculation services with optimized state retrieval, idempotency, and accumulator patterns.",
      "Automated modular cloud infrastructure via AWS CDK and built Hypothesis property-based regression tests across 16 jurisdictions.",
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
      "Built webhook-driven integrations and custom REST APIs in n8n to sync data between marketing platforms and databases.",
      "Engineered fault-tolerant web scraping pipelines with custom rate-limiting and automated validation for high-volume records.",
    ],
  },
];
