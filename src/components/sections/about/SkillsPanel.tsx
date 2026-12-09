"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { skills } from "@/data/skills";
import { SwarmText } from "@/components/ui/swarm/SwarmText";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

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
    <Card id="skills" className="about-stack" role="group" aria-labelledby="about-stack-title">
      <h3 id="about-stack-title">{about("stack")}</h3>
      <div onPointerLeave={() => setTemporary(undefined)}>
        <ToggleGroup type="single" value={group} className="about-stack-groups" aria-label={about("stack")}>
          {groups.map((category) => (
            <ToggleGroupItem key={category} value={category} data-preview-active={activeGroup === category}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setTemporary({ group: category }); }}
              onClick={() => { setGroup(category); setTemporary(undefined); }}>
              {t(`categories.${category}`)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup type="single" value={preview} className="about-stack-options" aria-label={t(`categories.${activeGroup}`)}>
          {visible.map(({ name }) => (
            <ToggleGroupItem key={name} value={name} data-preview-active={preview === name}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setTemporary({ group: activeGroup, name }); }}
              onClick={() => { setGroup(activeGroup); setSelected(name); setTemporary(undefined); }}>
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="about-stack-preview" aria-live="polite">
        <span className="swarm-fallback">{preview}</span>
        <SwarmText kind="stack" text={preview} />
      </div>
    </Card>
  );
}
