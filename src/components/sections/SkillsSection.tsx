import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/Marquee";
import { skills } from "@/data/skills";
import type { Skill } from "@/lib/types";

interface SkillItemProps {
  skill: Skill;
  accent: boolean;
}

function SkillItem({ skill, accent }: SkillItemProps) {
  return (
    <span
      className={cn(
        "whitespace-nowrap px-7 text-[22px] font-light",
        accent ? "text-accent" : "text-fg-muted",
      )}
    >
      {skill.name} <span className="opacity-80">✦</span>
    </span>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-y border-border py-4">
      <Marquee pauseOnHover>
        {skills.map((skill, i) => (
          <SkillItem key={skill.name} skill={skill} accent={i % 3 === 0} />
        ))}
      </Marquee>
    </section>
  );
}
