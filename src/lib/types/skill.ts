export type SkillCategory = "frontend" | "backend" | "tools" | "ai";

export interface Skill {
  name: string;
  category: SkillCategory;
  previewIcon: string;
}
