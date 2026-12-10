import type { Skill, SkillCategory } from "@/lib/types/skill";

export const skillCategories = ["frontend", "backend", "tools", "ai"] as const satisfies readonly SkillCategory[];

export const skills: Skill[] = [
  { name: "HTML5", category: "frontend", previewIcon: "html5" },
  { name: "CSS3", category: "frontend", previewIcon: "css" },
  { name: "JavaScript", category: "frontend", previewIcon: "javascript" },
  { name: "TypeScript", category: "frontend", previewIcon: "typescript" },
  { name: "React", category: "frontend", previewIcon: "react" },
  { name: "Next.js", category: "frontend", previewIcon: "nextdotjs" },
  { name: "Tailwind CSS", category: "frontend", previewIcon: "tailwindcss" },
  { name: "Node.js", category: "backend", previewIcon: "nodedotjs" },
  { name: "NestJS", category: "backend", previewIcon: "nestjs" },
  { name: "Express", category: "backend", previewIcon: "express" },
  { name: "Python", category: "backend", previewIcon: "python" },
  { name: "Supabase", category: "backend", previewIcon: "supabase" },
  { name: "MySQL", category: "backend", previewIcon: "mysql" },
  { name: "MongoDB", category: "backend", previewIcon: "mongodb" },
  { name: "Git", category: "tools", previewIcon: "git" },
  { name: "GitHub", category: "tools", previewIcon: "github" },
  { name: "Docker", category: "tools", previewIcon: "docker" },
  { name: "Vercel", category: "tools", previewIcon: "vercel" },
  { name: "Netlify", category: "tools", previewIcon: "netlify" },
  { name: "Figma", category: "tools", previewIcon: "figma" },
  { name: "OpenAI Codex", category: "ai", previewIcon: "codex" },
  { name: "Claude", category: "ai", previewIcon: "claude" },
  { name: "Cursor", category: "ai", previewIcon: "cursor" },
];
