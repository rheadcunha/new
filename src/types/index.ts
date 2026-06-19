export interface Stat {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroData {
  eyebrow: string;
  headlineLead: string;
  headlineEmphasis: string;
  bio: string;
  focusAreas: string[];
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  ctaTertiary: { label: string; href: string };
  stats: Stat[];
}

export interface ExperienceItem {
  dateRange: string;
  org: string;
  role: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  highlight?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Publication {
  venue: string;
  year: string;
  title: string;
  authors: string;
  url: string;
}

export interface Recommendation {
  org: string;
  name: string;
  title: string;
  quote: string;
  url: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  gpa: string;
  date: string;
  focus: string[];
  url: string;
}

export interface AwardsData {
  academic: string[];
  presentations: string[];
  professional: string[];
  extracurricular: string[];
}

export interface ContactData {
  blurb: string;
  email: string;
  phone: { display: string; href: string };
  linkedin: string;
  cvUrl: string;
}
