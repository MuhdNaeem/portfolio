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
    category: "Logistics & Fleet Dispatch",
    year: 2026,
    featured: true,
    description:
      "Enterprise fleet dispatch platform unifying vehicle telematics, crew scheduling, and job lifecycles in one system.",
    highlights: [
      "Centralized real-time vehicle telematics, moving crew scheduling, and job lifecycle tracking.",
      "Built Celery and Redis task queues for periodic status updates, automated alerts, and multi-tenant security.",
    ],
    technologies: ["Python", "Django", "PostgreSQL", "Celery", "Redis"],
    architectureNodes: [
      { label: "Ingestion", detail: "Telematics & Jobs" },
      { label: "Core", detail: "Dispatch & Auth" },
      { label: "Queue", detail: "Celery & Redis" },
    ],
  },
  {
    id: "smart-v-mail",
    title: "Smart V-Mail",
    category: "Voice-Activated Email",
    year: 2024,
    featured: true,
    description:
      "Voice-driven email management system using the Gmail REST API and OAuth 2.0 for hands-free workflows.",
    highlights: [
      "Integrated Gmail API with OAuth 2.0 for secure hands-free composition, search, and scheduling.",
      "Implemented REST APIs and WebSockets for low-latency speech actions, tested with Pytest.",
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
      { label: "Client", detail: "Voice & WS" },
      { label: "API", detail: "Flask & OAuth" },
      { label: "Gmail", detail: "Search & Send" },
    ],
  },
];
