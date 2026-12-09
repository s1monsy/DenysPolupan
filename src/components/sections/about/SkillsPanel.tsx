"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { skills } from "@/data/skills";

const groups = ["frontend", "backend", "tools"] as const;

export function SkillsPanel() {
  const t = useTranslations("skills");
  const about = useTranslations("about");
  const [group, setGroup] = useState<(typeof groups)[number]>("frontend");
  const [selected, setSelected] = useState("TypeScript");
  const visible = skills.filter((skill) => skill.category === group);
  const preview = visible.find(({ name }) => name === selected)?.name ?? visible[0]?.name;

  return (
    <div id="skills" className="about-stack" role="group" aria-labelledby="about-stack-title">
      <h3 id="about-stack-title">{about("stack")}</h3>
      <div className="about-stack-groups" role="group" aria-label={about("stack")}>
        {groups.map((category) => (
          <button key={category} type="button" aria-pressed={group === category} onClick={() => setGroup(category)}>
            {t(`categories.${category}`)}
          </button>
        ))}
      </div>
      <div className="about-stack-options">
        {visible.map(({ name }) => (
          <button key={name} type="button" aria-pressed={preview === name} onClick={() => setSelected(name)}>{name}</button>
        ))}
      </div>
      <div className="about-stack-preview" aria-live="polite">{preview}</div>
    </div>
  );
}
