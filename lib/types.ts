export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}

export type SkillCategory = "frontend" | "backend" | "tools" | "other";
export type SkillLevel = "beginner" | "intermediate" | "advanced";

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  email: string;
  description: string;
  socials: SocialLink[];
}
