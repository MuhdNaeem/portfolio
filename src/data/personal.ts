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
    "Building scalable Python backends, AWS serverless platforms, and AI systems—from LangChain and LangGraph agents to ML/DL pipelines.",
  aboutParagraphs: [
    "Based in Lahore with a BS in Data Science, I build production backends and practical AI systems—connecting clean APIs and event-driven AWS infrastructure with agentic and ML/DL workflows.",
  ],
  focusAreas: [
    {
      title: "AI Agents & ML",
      description:
        "LangChain, LangGraph, agentic workflows, Machine Learning, and Deep Learning.",
    },
    {
      title: "AWS Serverless",
      description:
        "Event-driven platforms with Lambda, API Gateway, SNS, SQS, and DLQs.",
    },
    {
      title: "Backend APIs",
      description:
        "Python services, REST APIs, and WebSockets using Django, Flask, FastAPI, Celery, and Redis.",
    },
    {
      title: "Reliability & IaC",
      description:
        "Modular AWS CDK infrastructure, idempotency, Pytest, and Hypothesis testing.",
    },
  ],
  contactIntro:
    "Open to Backend and AI Engineering roles, collaborations, and interesting technical problems.",
  footerClosing: "Backend systems, AI engineering, and agentic workflows.",
};
