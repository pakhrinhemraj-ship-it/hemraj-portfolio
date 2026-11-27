export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type Highlight = {
  title: string;
  description: string;
  icon: "code" | "database" | "wrench";
};

export type EducationItem = {
  institution: string;
  qualification: string;
  period: string;
  description: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  duration: string;
  highlights: readonly string[];
};

export type SkillGroup = {
  title: string;
  description: string;
  icon: "code" | "database" | "wrench" | "bot";
  skills: readonly string[];
};

export type Project = {
  title: string;
  description: string;
  tags: readonly string[];
  kind: string;
  href?: string;
  linkLabel?: string;
};

export type ContactMethod = {
  label: string;
  value: string;
  href: string;
  icon: "facebook" | "mail" | "phone";
  external?: boolean;
};
