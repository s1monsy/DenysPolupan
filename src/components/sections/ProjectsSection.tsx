import { useTranslations } from "next-intl";
import { projects } from "@/data/projects";
import { ProjectGallery } from "./projects/ProjectGallery";

export function ProjectsSection() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="projects-inner">
        <h2 id="projects-title">{t("title")}</h2>
        <ProjectGallery projects={projects} />
      </div>
    </section>
  );
}
