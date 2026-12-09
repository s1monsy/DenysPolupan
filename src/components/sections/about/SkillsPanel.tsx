"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { skills } from "@/data/skills";
import { SwarmText } from "@/components/ui/swarm/SwarmText";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const groups = ["frontend", "backend", "tools"] as const;
type SkillGroup = (typeof groups)[number];

interface Selection {
  group: SkillGroup;
  name?: string;
}

export function SkillsPanel() {
  const t = useTranslations("skills");
  const about = useTranslations("about");
  const [selection, setSelection] = useState<Selection>({ group: "frontend" });
  const { group, name: selected } = selection;
  const visible = skills.filter((skill) => skill.category === group);
  const preview = selected ?? visible[0]?.name ?? "";

  function selectGroup(next: string) {
    const category = groups.find((group) => group === next);
    if (category) setSelection((current) => current.group === category ? current : { group: category });
  }

  function selectSkill(name: string) {
    if (name) setSelection((current) => ({ ...current, name }));
  }

  return (
    <Card id="skills" className="about-stack" role="group" aria-labelledby="about-stack-title">
      <h3 id="about-stack-title">{about("stack")}</h3>
      <div>
        <ToggleGroup type="single" value={group} onValueChange={selectGroup} className="about-stack-groups" aria-label={about("stack")}>
          {groups.map((category) => (
            <ToggleGroupItem key={category} value={category}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") selectGroup(category); }}>
              {t(`categories.${category}`)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup type="single" value={preview} onValueChange={selectSkill} className="about-stack-options" aria-label={t(`categories.${group}`)}>
          {visible.map(({ name }) => (
            <ToggleGroupItem key={name} value={name}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") selectSkill(name); }}>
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
