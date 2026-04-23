import type { Project } from "@/lib/types/project";

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Portfolio",
    description: "Особистий сайт-портфоліо з підтримкою трьох мов",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/DenysPolupan/portfolio",
    liveUrl: "",
    imageUrl: "",
    featured: true,
  },
  {
    id: "project-2",
    title: "Placeholder Project",
    description: "Опис проєкту — замінити на реальний",
    technologies: ["React", "TypeScript"],
    githubUrl: "",
    liveUrl: "",
    imageUrl: "",
    featured: false,
  },
];
