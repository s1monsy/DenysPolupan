export type SkillCategory = "frontend" | "backend" | "tools" | "other";
export type SkillLevel = "beginner" | "intermediate" | "advanced";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}
