import type { Project } from "@/lib/types/project";

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Threedly",
    description:
      "Threedly - сучасний преміум-маркетплейс 3D-моделей, орієнтований на українську та англомовну аудиторію, з акцентом на якісний UI та зручний пошук активів",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "next-intl",
      "Motion",
      "GSAP",
      "Three.js",
      "Zod",
    ],
    githubUrl: "https://github.com/l0nerof/Threedly",
    liveUrl: "https://threedly.vercel.app/en",
    imageUrl: "/images/projects/project__1.png",
    featured: true,
  },
  {
    id: "project-2",
    title: "The Wild Oasis",
    description:
      "The Wild Oasis — це сервіс для відпочинку в горах/лісі, де люди можуть знайти затишну cabin, подивитися інформацію про неї і забронювати проживання.",
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "Supabase",
      "Auth.js",
      "Tailwind CSS",
      "Vercel",
    ],
    githubUrl: "https://github.com/s1monsy/the-wild-oasis-website",
    liveUrl: "https://the-wild-oasis-website-pied-ten.vercel.app/",
    imageUrl: "/images/projects/project___3.png",
    featured: false,
  },
  {
    id: "project-3",
    title: "Trade Point Data Dashboard",
    description:
      "Дашборд для управління торговою точкою: облік продажів по змінах, інвентаризація з мінімальними залишками, звіти з фільтрацією по датах та експортом. Автентифікація через Supabase, темна/світла тема, адаптивний інтерфейс.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "Recharts",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
    ],
    githubUrl: "https://github.com/s1monsy/store-analytics-platform",
    liveUrl: "",
    imageUrl: "/images/projects/project__2.png",
    featured: false,
  },
];
