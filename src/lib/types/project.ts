export interface Project {
  id: string;
  title: string;
  category: "commercial" | "pet";
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
}
