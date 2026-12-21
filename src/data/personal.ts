import type { PersonalInfo } from "@/types/portfolio";

export const PERSONAL_INFO: PersonalInfo = {
  name: "Muhammad Naeem",
  monogram: "MN",
  role: "Backend & AI Engineer",
  location: "Lahore, Pakistan",
  email: "naeemkhan.khilji.ds@gmail.com",
  linkedinUrl: "https://linkedin.com/in/muhammad-naeem",
  githubUrl: "https://github.com/MuhdNaeem",
  phone: "+92 318 8073501",
  showPhonePublicly: false,
  resumeUrl: "/resume/Muhammad_Naeem_Resume.pdf",
  summary:
    "Backend & AI Engineer building scalable Python services, event-driven AWS serverless platforms, and intelligent AI systems—from LangChain and LangGraph agents to traditional machine learning and deep learning workflows.",
  aboutParagraphs: [
    "I am a Backend & AI Engineer based in Lahore, Pakistan, with a Bachelor of Science in Data Science. I focus on combining reliable backend systems with practical AI engineering—building services, APIs, and agentic workflows that hold up cleanly in production.",
    "On the AI side, I work across AI agents, LangChain, LangGraph, traditional Machine Learning, and Deep Learning. On the backend side, I architect Python services, RESTful APIs, WebSockets, event-driven AWS serverless architectures, and modular AWS CDK infrastructure—backed by idempotency, automated validation, and property-based testing with Hypothesis.",
  ],
  focusAreas: [
    {
      title: "AI Engineering & Agentic Systems",
      description:
        "Designing AI agents and multi-step orchestration workflows with LangChain and LangGraph, alongside traditional Machine Learning and Deep Learning solutions.",
    },
    {
      title: "Event-Driven & Serverless Systems",
      description:
        "Architecting asynchronous fan-out platforms on AWS using Lambda, API Gateway, SNS, SQS, and Dead-Letter Queues for resilient execution.",
    },
    {
      title: "Python Backend Services & APIs",
      description:
        "Building structured backend services, RESTful APIs, WebSockets, and multi-tenant workflows with Python, Django, Flask, FastAPI, Celery, and Redis.",
    },
    {
      title: "Reliability & Cloud Automation",
      description:
        "Automating modular cloud infrastructure via AWS CDK and verifying correctness with Pytest, Hypothesis property-based testing, and idempotency patterns.",
    },
  ],
  contactIntro:
    "If you are hiring for a Backend or AI Engineering role—or want to collaborate on AI agents, ML/DL systems, or scalable cloud backends—email is the best way to reach me.",
  footerClosing: "Backend systems, AI engineering, and agentic workflows.",
};
