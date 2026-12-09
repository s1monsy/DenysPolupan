import type { Skill, SkillCategory } from "@/lib/types/skill";

export const skillCategories = ["frontend", "backend", "tools"] as const satisfies readonly SkillCategory[];

export const skills: Skill[] = [
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Git", category: "tools" },
  { name: "Figma", category: "tools" },
];
