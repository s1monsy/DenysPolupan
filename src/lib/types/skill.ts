export type SkillCategory = "frontend" | "backend" | "tools";

export interface Skill {
  name: string;
  category: SkillCategory;
}
