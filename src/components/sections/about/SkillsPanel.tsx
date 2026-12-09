"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { skills } from "@/data/skills";
import { SwarmText } from "@/components/ui/swarm/SwarmText";

const groups = ["frontend", "backend", "tools"] as const;

export function SkillsPanel() {
  const t = useTranslations("skills");
  const about = useTranslations("about");
  const [group, setGroup] = useState<(typeof groups)[number]>("frontend");
  const [selected, setSelected] = useState("TypeScript");
  const [temporary, setTemporary] = useState<{ group: typeof group; name?: string }>();
  const activeGroup = temporary?.group ?? group;
  const visible = skills.filter((skill) => skill.category === activeGroup);
  const defaultSkill = activeGroup === "frontend" ? "TypeScript" : visible[0]?.name;
  const preview = temporary?.name ?? visible.find(({ name }) => name === selected)?.name ?? defaultSkill ?? "";

  return (
    <div id="skills" className="about-stack" role="group" aria-labelledby="about-stack-title">
      <h3 id="about-stack-title">{about("stack")}</h3>
      <div onPointerLeave={() => setTemporary(undefined)}>
      <div className="about-stack-groups" role="group" aria-label={about("stack")}>
        {groups.map((category) => (
          <button key={category} type="button" aria-pressed={activeGroup === category}
            onPointerEnter={(event) => { if (event.pointerType !== "touch") setTemporary({ group: category }); }}
            onClick={() => { setGroup(category); setTemporary(undefined); }}>
            {t(`categories.${category}`)}
          </button>
        ))}
      </div>
      <div className="about-stack-options">
        {visible.map(({ name }) => (
          <button key={name} type="button" aria-pressed={preview === name}
            onPointerEnter={(event) => { if (event.pointerType !== "touch") setTemporary({ group: activeGroup, name }); }}
            onClick={() => { setGroup(activeGroup); setSelected(name); setTemporary(undefined); }}>{name}</button>
        ))}
      </div>
      </div>
      <div className="about-stack-preview" aria-live="polite">
        <span className="swarm-fallback">{preview}</span>
        <SwarmText kind="stack" text={preview} />
      </div>
    </div>
  );
}
