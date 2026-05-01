import { useTranslations } from "next-intl";
import { projects } from "@/data/projects";
import { ProjectsGrid } from "@/components/ui/cards";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProjectsSection() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="relative w-full bg-bg">
      <div className="container relative z-10 section flex flex-col gap-8 lg:gap-[50px]">
        <SectionHeading title={t("title")} size="text-[28px] lg:text-section" />
        <ProjectsGrid
          projects={projects}
          githubLabel={t("github")}
          liveLabel={t("live")}
          showMoreLabel={t("show_more")}
          showLessLabel={t("show_less")}
        />
      </div>
    </section>
  );
}
