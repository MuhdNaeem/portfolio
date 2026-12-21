import type { Project } from "@/types/portfolio";

/**
 * Published portfolio projects.
 * FleetLogix and Smart V-Mail are verified resume projects.
 * The AI Agent case study is a sample placeholder entry—replace with your real
 * AI/LangGraph project details whenever ready.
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
  {
    id: "ai-ops-agent-sample",
    title: "Autonomous Ops Agent (Sample)",
    category: "AI Agent · Placeholder",
    year: 2026,
    featured: false,
    description:
      "Placeholder showcase for an upcoming LangGraph multi-agent case study—replace with your real AI project details.",
    highlights: [
      "Multi-step tool-calling agent architecture built with LangChain, LangGraph, and FastAPI.",
      "Structured evaluation pipeline and observability hooks ready for production workloads.",
    ],
    technologies: ["Python", "LangGraph", "LangChain", "FastAPI", "Docker"],
    architectureNodes: [
      { label: "Prompt", detail: "User Task" },
      { label: "Agent", detail: "LangGraph Loop" },
      { label: "Tools", detail: "APIs & Memory" },
    ],
  },
];
