export type PersonalInfo = {
  name: string;
  monogram: string;
  role: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  /** Stored centrally for easy future toggling; hidden publicly by default. */
  phone?: string;
  showPhonePublicly: boolean;
  /** Only set once a public resume PDF is intentionally added to /public/resume. */
  resumeUrl?: string;
  summary: string;
  aboutParagraphs: readonly string[];
  focusAreas: readonly {
    title: string;
    description: string;
  }[];
  contactIntro: string;
  footerClosing: string;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  current?: boolean;
  highlights: readonly string[];
};

export type Project = {
  id: string;
  title: string;
  category: string;
  year: number;
  description: string;
  problemDomain?: string;
  highlights: readonly string[];
  technologies: readonly string[];
  image?: string;
  imageAlt?: string;
  /** Optional illustrative architecture nodes shown when no screenshot is supplied. */
  architectureNodes?: readonly {
    label: string;
    detail: string;
  }[];
  liveUrl?: string;
  repositoryUrl?: string;
  featured?: boolean;
};

export type SkillGroup = {
  id: string;
  category: string;
  skills: readonly string[];
};

export type EducationEntry = {
  id: string;
  institution: string;
  degree: string;
  dates: string;
  location: string;
};

export type AchievementEntry = {
  id: string;
  title: string;
  event: string;
  year: number;
  description: string;
};
