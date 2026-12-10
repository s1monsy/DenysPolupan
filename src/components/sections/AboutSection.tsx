import Image from "next/image";
import { ArrowUpRight, BriefcaseBusiness, Check, GraduationCap, ScanLine, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";
import { commercialExperienceYears, experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { AboutTopics } from "./about/AboutTopics";
import { SkillsPanel } from "./about/SkillsPanel";
import { LocationPanel } from "./about/LocationPanel";
import { siteConfig } from "@/config/site.config";
import { ExperienceDot } from "./about/ExperienceDot";
import { Card } from "@/components/ui/card";

const process = [
  { key: "clarify", Icon: ScanLine },
  { key: "build", Icon: Wrench },
  { key: "review", Icon: Check },
] as const;

export function AboutSection() {
  const t = useTranslations("about");
  const entries = useTranslations("experience");
  const project = projects.find(({ id }) => id === "project-1");
  const current = experience.find(({ current }) => current);

  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-inner">
        <h2 id="about-title">{t("title")}</h2>
        <div className="about-grid">
          <Card className="about-intro">
            <div>
              <p>{t("p1")}</p>
              <div className="about-experience-summary">
                <strong>{t("commercial_experience_duration", { years: commercialExperienceYears })}</strong>
                <span>{t("commercial_experience")}</span>
              </div>
            </div>
          </Card>
          {project && current && (
            <Card asChild className="about-current">
              <article>
                <p>{entries(`${current.id}.period`)} · {entries(`${current.id}.type`)}</p>
                <h3>{project.title}</h3>
                <p>{entries(`${current.id}.title`)}</p>
                <a href={`#${project.id}`}>{t("project_link")} <ArrowUpRight size={15} aria-hidden="true" /></a>
              </article>
            </Card>
          )}
          <SkillsPanel />
          <LocationPanel country={siteConfig.locationCountry} />
        </div>

        <AboutTopics />

        <section className="about-process" aria-labelledby="process-title">
          <h3 id="process-title">{t("process.title")}</h3>
          <ol>
            {process.map(({ key, Icon }, index) => (
              <li key={key}>
                <div className="about-process-marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={21} />
                </div>
                <h4>{t(`process.${key}.title`)}</h4>
                <p>{t(`process.${key}.description`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="experience" className="about-experience" aria-labelledby="experience-title">
          <h3 id="experience-title">{t("experience")}</h3>
          <ol className="about-timeline">
            {experience.map((entry) => {
              const Icon = entry.current ? BriefcaseBusiness : GraduationCap;
              return (
                <li key={entry.id}>
                  <div className="about-timeline-icon" aria-hidden="true">
                    <Icon size={19} />
                    {entry.current && <ExperienceDot />}
                  </div>
                  <Card asChild className="about-timeline-card"><article>
                    <div>
                      <h4>{entries(`${entry.id}.title`)}</h4>
                      <p className="about-timeline-meta">{entries(`${entry.id}.company`)}</p>
                      <p className="about-timeline-meta">{entries(`${entry.id}.period`)} · {entries(`${entry.id}.type`)}</p>
                      <p>{entries(`${entry.id}.description`)}</p>
                    </div>
                    <div className="about-timeline-visual" aria-hidden="true">
                      {entry.current && project?.imageUrl ? (
                        <Image src={project.imageUrl} alt="" fill sizes="(max-width: 720px) 240px, 210px" />
                      ) : (
                        <Icon size={44} strokeWidth={1.25} />
                      )}
                    </div>
                  </article></Card>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </section>
  );
}
