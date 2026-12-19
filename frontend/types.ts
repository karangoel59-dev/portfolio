export interface Experience {
  title: string;
  company: string;
  location: string;
  dates: string;
  /** Marks the current role with the "Now" pill. */
  current?: boolean;
  /** Short descriptive lead under the role title. */
  lead?: string;
  /** Main tools for the role, shown as chips. */
  stack: string[];
  highlights: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  /** Host name used in the screen-reader suffix, e.g. "GitHub". */
  host: string;
}

export interface Project {
  title: string;
  category: string;
  date: string;
  techStack: string[];
  /** Single external link shown on the title. */
  link?: string;
  /** Host name used in the title link's screen-reader suffix. */
  linkHost?: string;
  /** Multiple links rendered below the description (plain title heading). */
  links?: ProjectLink[];
  description?: string;
  /** Short line under a flagship title, e.g. repository/visibility note. */
  subtitle?: string;
  status?: string;
  /** Short evidence-backed callout, e.g. "Adopted by other users". */
  badge?: string;
  /** Visibility/status note on a flagship card. */
  note?: string;
  /** Full bullet list on a flagship card; backticks mark inline code. */
  bullets?: string[];
  /** Rendered as the full-width accent-topped card. */
  flagship?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface Education {
  dates: string;
  degree: string;
  institution: string;
  detail: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  contact: {
    location: string;
    email: string;
    linkedin: string;
    github: string;
  };
  heroLead: string;
  summary: string;
  heroNote: string;
  glance: {
    nowTitle: string;
    nowDetail: string;
    focus: string;
    relocation: string;
    stack: string;
  };
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  languages: string;
  contactSection: {
    eyebrow: string;
    title: string;
    body: string;
  };
}
