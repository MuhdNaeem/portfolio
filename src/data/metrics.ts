export type MetricItem = {
  id: string;
  value?: number;
  displayText?: string;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  isPlaceholder?: boolean;
};

/**
 * Portfolio impact metrics strip.
 * Update placeholder values in this file anytime with your exact numbers.
 */
export const METRICS: readonly MetricItem[] = [
  {
    id: "projects-delivered",
    value: 12,
    suffix: "+",
    label: "Projects & Systems Built",
    detail: "Production backends, APIs & AI prototypes",
    isPlaceholder: true,
  },
  {
    id: "freelance-clients",
    value: 8,
    suffix: "+",
    label: "Freelance Clients",
    detail: "Automation, scraping & custom AI workflows",
    isPlaceholder: true,
  },
  {
    id: "jurisdictions-verified",
    value: 16,
    suffix: "",
    label: "Jurisdictions Verified",
    detail: "Deterministic property-based test suites",
    isPlaceholder: false,
  },
  {
    id: "poc-velocity",
    displayText: "2–4 Wks",
    label: "Idea to Working MVP",
    detail: "Rapid architecture, build & deployment",
    isPlaceholder: true,
  },
];
