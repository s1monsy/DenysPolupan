import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/Marquee";
import { ExperienceGrid } from "@/components/ui/cards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import type { Skill } from "@/lib/types";

interface SkillItemProps {
  skill: Skill;
  accent: boolean;
}

function SkillItem({ skill, accent }: SkillItemProps) {
  return (
    <span
      className={cn(
        "whitespace-nowrap px-4 lg:px-7 text-[16px] lg:text-[22px] font-light",
        accent ? "text-accent" : "text-fg-muted",
      )}
    >
      {skill.name} <span className="opacity-80">✦</span>
    </span>
  );
}

export function SkillsSection() {
  const t = useTranslations("skills");

  return (
    <section id="skills" className="relative w-full">
      <div className="w-full bg-bg2">
        <div className="container relative z-10 section flex flex-col gap-8 lg:gap-[50px]">
          <SectionHeading title={t("title")} size="text-[28px] lg:text-section" />
          <ExperienceGrid
            experience={experience}
            currentLabel={t("current")}
            showMoreLabel={t("show_more")}
            showLessLabel={t("show_less")}
          />
        </div>
      </div>
      <div className="border-y border-border py-4">
        <Marquee pauseOnHover>
          {skills.map((skill, i) => (
            <SkillItem key={skill.name} skill={skill} accent={i % 3 === 0} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
