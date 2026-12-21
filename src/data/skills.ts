import type { SkillGroup } from "@/types/portfolio";

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "ai-ml",
    category: "AI Engineering & Machine Learning",
    skills: [
      "AI Engineering",
      "AI Agents",
      "LangChain",
      "LangGraph",
      "Machine Learning",
      "Deep Learning",
    ],
  },
  {
    id: "languages",
    category: "Languages",
    skills: ["Python", "SQL", "JavaScript", "C/C++", "Bash", "HTML/CSS"],
  },
  {
    id: "backend-frameworks",
    category: "Backend & Frameworks",
    skills: [
      "Django",
      "Flask",
      "FastAPI",
      "Celery",
      "Redis",
      "RESTful APIs",
      "Webhooks",
      "Microservices",
    ],
  },
  {
    id: "cloud-devops",
    category: "Cloud & DevOps",
    skills: [
      "AWS Lambda",
      "API Gateway",
      "Cognito",
      "SNS",
      "SQS",
      "CloudWatch",
      "AWS CDK",
      "Docker",
      "Linux",
      "CI/CD",
    ],
  },
  {
    id: "databases-tools",
    category: "Databases & Tools",
    skills: [
      "PostgreSQL",
      "MySQL",
      "DynamoDB",
      "MongoDB",
      "Redis",
      "Pytest",
      "Hypothesis",
      "Git",
      "GitHub",
      "Postman",
      "n8n",
    ],
  },
];
