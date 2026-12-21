export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  rating: number;
  quote: string;
  projectTag: string;
  isPlaceholder?: boolean;
};

/**
 * Sample / placeholder client reviews requested by the owner.
 * Replace these entries with verified client testimonials whenever ready.
 */
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "review-1",
    name: "Alex Morgan",
    role: "Founder",
    company: "SaaS Operations Team",
    initials: "AM",
    rating: 5,
    projectTag: "AI Agent Workflow",
    isPlaceholder: true,
    quote:
      "Naeem turned a vague automation idea into a reliable LangGraph agent pipeline ahead of schedule. Clear architecture, fast communication, and zero surprises in production.",
  },
  {
    id: "review-2",
    name: "Sarah Khan",
    role: "Engineering Lead",
    company: "Growth Analytics Studio",
    initials: "SK",
    rating: 5,
    projectTag: "Backend APIs & n8n",
    isPlaceholder: true,
    quote:
      "He delivered clean, rate-limited ingestion pipelines and webhook integrations that replaced hours of manual syncing every week. Very easy to collaborate with.",
  },
  {
    id: "review-3",
    name: "Daniel Chen",
    role: "Product Manager",
    company: "Logistics Platform",
    initials: "DC",
    rating: 5,
    projectTag: "Django & Celery",
    isPlaceholder: true,
    quote:
      "Strong grasp of backend reliability and distributed task queues. He cares about testing, edge cases, and maintainability—not just getting a demo working.",
  },
];
