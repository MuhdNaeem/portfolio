import type { Project } from "@/types/portfolio";

/**
 * Published portfolio projects ordered by priority:
 * 1. AI Customer Support Agent (public GitHub repo)
 * 2. Multi-Jurisdiction Serverless Tax Engine (enterprise/private repo — no public URL)
 * 3. FleetLogix (resume project)
 * 4. Smart V-Mail (resume project)
 */
export const PROJECTS: readonly Project[] = [
  {
    id: "ai-customer-support-agent",
    title: "AI Customer Support Agent",
    category: "LangGraph AI Agent & Full-Stack RAG",
    year: 2026,
    featured: true,
    repositoryUrl: "https://github.com/MuhdNaeem/AI-Custom-Support-Agent",
    description:
      "Production-style stateful AI support platform with LangGraph orchestration, Gemini function calling, hybrid ChromaDB RAG, Human-in-the-Loop approval gates, and a React 19 dashboard.",
    highlights: [
      "Built a 6-node LangGraph StateGraph with SQLite checkpointing, retries, MCP v2 server, and runtime HITL interrupt() approval before sensitive actions.",
      "Implemented hybrid RAG (ChromaDB + all-MiniLM-L6-v2) achieving 100% Hit@3 and 1.000 MRR, plus prompt-injection/PII guardrails and 38 Pytest tests.",
    ],
    technologies: [
      "Python",
      "LangGraph",
      "FastAPI",
      "Gemini API",
      "ChromaDB",
      "MCP v2",
      "React 19",
      "Docker",
    ],
    architectureNodes: [
      { label: "FastAPI", detail: "Chat & Guardrails" },
      { label: "LangGraph", detail: "HITL & Tools" },
      { label: "RAG + DB", detail: "Chroma & SQLite" },
    ],
  },
  {
    id: "multi-jurisdiction-tax-engine",
    title: "Multi-Jurisdiction Tax Engine",
    category: "AWS Serverless & Distributed Systems",
    year: 2026,
    featured: true,
    description:
      "Event-driven serverless tax calculation engine built on AWS CDK covering 16 international jurisdictions with modular calculator services and deterministic verification.",
    highlights: [
      "Architected modular tax calculation services and shared CDK layers across 16 global jurisdictions (AUS, BRA, CHN, CZE, ESP, GBR, IRL, ITA, JPN, NLD, PRT, ROU, SWE, THA, TWN, ZAF).",
      "Backed by Pydantic v2 validation, e2e test harnesses, and Hypothesis property-based tests guaranteeing mathematical invariants and determinism.",
    ],
    technologies: [
      "Python",
      "AWS CDK",
      "AWS Lambda",
      "SNS / SQS",
      "Pydantic v2",
      "Hypothesis",
      "Pytest",
    ],
    architectureNodes: [
      { label: "CDK Core", detail: "Shared Layers" },
      { label: "16 Engines", detail: "Country Rules" },
      { label: "Testing", detail: "Hypothesis & E2E" },
    ],
  },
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
    featured: false,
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
