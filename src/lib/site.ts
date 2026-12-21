import { PERSONAL_INFO } from "@/data/personal";

export type NavItem = {
  label: string;
  href: string;
  sectionId: string;
};

export type SocialLinkItem = {
  label: string;
  href: string;
  kind: "email" | "github" | "linkedin";
  external?: boolean;
};

/**
 * Resolves the canonical base URL across local development, Vercel preview
 * deployments, and production deployments without hardcoding a domain.
 */
export function getSiteUrl(): URL {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    return new URL(
      explicitUrl.startsWith("http") ? explicitUrl : `https://${explicitUrl}`
    );
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdUrl) {
    return new URL(`https://${vercelProdUrl}`);
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return new URL(`https://${vercelUrl}`);
  }

  return new URL("http://localhost:3000");
}

export const SITE_CONFIG = {
  ownerName: PERSONAL_INFO.name,
  brandMonogram: PERSONAL_INFO.monogram,
  role: PERSONAL_INFO.role,
  location: PERSONAL_INFO.location,
  title: `${PERSONAL_INFO.name} | ${PERSONAL_INFO.role}`,
  description: `Portfolio of ${PERSONAL_INFO.name}, ${PERSONAL_INFO.role} based in ${PERSONAL_INFO.location}. Explore backend systems, AI agents, LangChain, LangGraph, machine learning, deep learning, Python, AWS serverless architecture, and projects.`,
  email: PERSONAL_INFO.email,
  linkedinUrl: PERSONAL_INFO.linkedinUrl,
  githubUrl: PERSONAL_INFO.githubUrl,
  footerClosing: PERSONAL_INFO.footerClosing,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Experience", href: "#experience", sectionId: "experience" },
  { label: "Projects", href: "#projects", sectionId: "projects" },
  { label: "Skills", href: "#skills", sectionId: "skills" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    label: "GitHub",
    href: PERSONAL_INFO.githubUrl,
    kind: "github",
    external: true,
  },
  {
    label: "LinkedIn",
    href: PERSONAL_INFO.linkedinUrl,
    kind: "linkedin",
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${PERSONAL_INFO.email}`,
    kind: "email",
    external: false,
  },
] as const;
