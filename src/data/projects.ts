import type { Project } from "@/types/portfolio";

/**
 * Published portfolio projects ordered from most advanced to foundational:
 * 1. AI Customer Support Agent (public GitHub repo — flagship)
 * 2. Multi-Jurisdiction Serverless Tax Engine (enterprise/private repo — no public URL)
 * 3. FleetLogix (resume project)
 * 4. DocuMind RAG (public GitHub repo + live Vercel demo)
 * 5. OpsFlow Agent (public GitHub repo + live Vercel demo)
 * 6. ChurnLens ML (public GitHub repo + live Vercel demo)
 * 7. Fuel Route API (public GitHub repo)
 * 8. Smart V-Mail (resume project)
 */
export const PROJECTS: readonly Project[] = [
  {
    id: "ai-customer-support-agent",
    title: "AI Customer Support Agent",
    category: "LangGraph AI Agent & Full-Stack RAG",
    year: 2026,
    featured: true,
    repositoryUrl: "https://github.com/MuhdNaeem/AI-Custom-Support-Agent",
    liveUrl: "https://ai-support-agent-ui.vercel.app",
    description:
      "Production-style stateful AI support platform with LangGraph orchestration, Gemini function calling, hybrid ChromaDB RAG, Human-in-the-Loop approval gates, and a React 19 dashboard.",
    highlights: [
      "Built a 6-node LangGraph StateGraph with SQLite checkpointing, retries, MCP v2 server, and runtime HITL interrupt() approval before sensitive actions.",
      "Implemented hybrid RAG (ChromaDB + all-MiniLM-L6-v2) with prompt-injection/PII guardrails, observability middleware, Docker Compose, and green GitHub Actions CI.",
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
    id: "documind-rag",
    title: "DocuMind RAG",
    category: "Hybrid RAG & Search Engineering",
    year: 2026,
    featured: true,
    repositoryUrl: "https://github.com/MuhdNaeem/documind-rag",
    liveUrl: "https://documind-rag-navy.vercel.app",
    description:
      "Hybrid RAG knowledge engine combining SQLite FTS5 (BM25) and TF-IDF cosine similarity via Reciprocal Rank Fusion, with inline citations and an automated Hit@K/MRR evaluation harness.",
    highlights: [
      "Fuses lexical BM25 and vector retrieval with RRF, returning inline citations with document title, heading, rank breakdown, and exact quote spans.",
      "Includes automated eval runner (Hit@1=1.00, Hit@3=1.00, MRR=1.000 on sample corpus), offline-safe synthesis, Docker, and green GitHub Actions CI.",
    ],
    technologies: ["Python", "FastAPI", "SQLite FTS5", "scikit-learn", "Docker", "Pytest"],
    architectureNodes: [
      { label: "Chunker", detail: "Heading-Aware" },
      { label: "Hybrid RRF", detail: "BM25 + TF-IDF" },
      { label: "Synthesizer", detail: "Inline Citations" },
    ],
  },
  {
    id: "opsflow-agent",
    title: "OpsFlow Agent",
    category: "Bounded AI Workflows & HITL",
    year: 2026,
    featured: true,
    repositoryUrl: "https://github.com/MuhdNaeem/opsflow-agent",
    liveUrl: "https://opsflow-agent.vercel.app",
    description:
      "Controlled multi-step incident triage workflow backend enforcing strict Pydantic v2 tool schemas, step/cost budgets, idempotency keys, and Human-in-the-Loop approval gates.",
    highlights: [
      "SEV-1 and SEV-2 actions pause in awaiting_approval until reviewed via API, while low-risk SEV-3 actions auto-complete with full audit traces.",
      "Backed by SQLite trace persistence, idempotent webhook replay protection, deterministic offline planner, Docker, and green GitHub Actions CI.",
    ],
    technologies: ["Python", "FastAPI", "Pydantic v2", "SQLite", "Docker", "Pytest"],
    architectureNodes: [
      { label: "Triage", detail: "Classify & Enrich" },
      { label: "Safety", detail: "Budgets & HITL" },
      { label: "Audit", detail: "SQLite Traces" },
    ],
  },
  {
    id: "churnlens-ml",
    title: "ChurnLens ML",
    category: "Applied ML & Explainable Analytics",
    year: 2026,
    featured: false,
    repositoryUrl: "https://github.com/MuhdNaeem/churnlens-ml",
    liveUrl: "https://churnlens-ml.vercel.app",
    description:
      "Explainable churn prediction API on reproducible synthetic SaaS data comparing Dummy, Logistic Regression, and HistGradientBoosting models with calibration metrics and risk drivers.",
    highlights: [
      "Selected Logistic Regression via 5-fold stratified CV (ROC-AUC 0.8058, PR-AUC 0.7246, F1 0.6235, Brier 0.1722) over Dummy baseline (0.5000).",
      "Serves single and batch scoring endpoints, model metrics, and plain-English per-prediction drivers with Docker and green GitHub Actions CI.",
    ],
    technologies: ["Python", "scikit-learn", "pandas", "FastAPI", "Docker", "Pytest"],
    architectureNodes: [
      { label: "Pipeline", detail: "Stratified CV" },
      { label: "Model", detail: "LR vs HGB" },
      { label: "Serving", detail: "Risk Drivers" },
    ],
  },
  {
    id: "fuel-route-api",
    title: "Fuel Route API",
    category: "Django REST & Route Optimization",
    year: 2026,
    featured: false,
    repositoryUrl: "https://github.com/MuhdNaeem/Fuel-Route-API",
    liveUrl: "https://fuel-route-api-lime.vercel.app",
    description:
      "Django REST API for optimal US fuel-stop route planning using OpenRouteService routing, spatial station indexing, cost optimization, and response caching.",
    highlights: [
      "Clean service-layer architecture with spatial indexing, OpenAPI schema generation (drf-spectacular), and Postman collection.",
      "Backed by 32 automated Django unit and API tests, Docker setup, and green GitHub Actions CI.",
    ],
    technologies: ["Python", "Django", "DRF", "NumPy", "SciPy", "Docker"],
    architectureNodes: [
      { label: "ORS Client", detail: "Routing & Cache" },
      { label: "Optimizer", detail: "Spatial Index" },
      { label: "DRF API", detail: "OpenAPI Docs" },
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
