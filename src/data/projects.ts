import type { Project } from "@/types/portfolio";

/**
 * Published portfolio projects from Naeem_Resume.pdf.
 * Adding another Project object to this array automatically renders it in the
 * Projects section without modifying UI components.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: "fleetlogix",
    title: "FleetLogix",
    category: "Logistics & Fleet Dispatch Platform",
    year: 2026,
    featured: true,
    problemDomain: "Enterprise fleet dispatch, telematics & multi-tenant scheduling",
    description:
      "Architected an enterprise fleet dispatch platform unifying real-time vehicle telematics, moving crew scheduling, and end-to-end job lifecycles into a central management system.",
    highlights: [
      "Unified real-time vehicle telematics, moving crew scheduling, and job lifecycle management within a single backend dispatch platform.",
      "Engineered asynchronous background task queues with Celery and Redis for periodic vehicle status tracking and automated alerts.",
      "Enforced multi-tenant security boundaries across dispatch operations, scheduling workflows, and tenant data.",
    ],
    technologies: ["Python", "Django", "PostgreSQL", "Celery", "Redis"],
    architectureNodes: [
      { label: "Ingestion", detail: "Telematics & Jobs" },
      { label: "Core Platform", detail: "Dispatch & Security" },
      { label: "Async Queue", detail: "Celery & Redis" },
    ],
  },
  {
    id: "smart-v-mail",
    title: "Smart V-Mail",
    category: "Voice-Activated Email Platform",
    year: 2024,
    featured: true,
    problemDomain: "Hands-free voice-driven email management & real-time speech actions",
    description:
      "Developed a voice-driven email management system integrating the Gmail REST API with OAuth 2.0 for secure hands-free composition, query search, and scheduling.",
    highlights: [
      "Integrated the Gmail REST API with OAuth 2.0 authentication for secure hands-free email composition, query search, and scheduling.",
      "Implemented RESTful endpoints and WebSockets for low-latency speech action handling across real-time voice commands.",
      "Backed application workflows with automated unit and integration test suites in Pytest.",
    ],
    technologies: [
      "Python",
      "Flask",
      "Gmail API",
      "OAuth 2.0",
      "WebSockets",
      "Pytest",
    ],
    architectureNodes: [
      { label: "Voice Client", detail: "WebSockets & Speech" },
      { label: "Flask API", detail: "OAuth 2.0 & Actions" },
      { label: "Gmail API", detail: "Search & Scheduling" },
    ],
  },
];
