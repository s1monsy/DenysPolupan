"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { skillCategories, skills } from "@/data/skills";
import type { SkillCategory } from "@/lib/types/skill";
import { skillIconSprite } from "@/lib/swarm/skill-icon";
import { SwarmText } from "@/components/ui/swarm/SwarmText";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface Selection {
  group: SkillCategory;
  name?: string;
}

export function SkillsPanel() {
  const t = useTranslations("skills");
  const about = useTranslations("about");
  const [selection, setSelection] = useState<Selection>({ group: "frontend" });
  const { group, name: selected } = selection;
  const visible = skills.filter((skill) => skill.category === group);
  const activeSkill = visible.find(({ name }) => name === selected) ?? visible[0];
  const preview = activeSkill?.name ?? "";

  function selectGroup(next: string) {
    const category = skillCategories.find((group) => group === next);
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
          {skillCategories.map((category) => (
            <ToggleGroupItem key={category} value={category}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") selectGroup(category); }}>
              {t(`categories.${category}`)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup key={group} type="single" value={preview} onValueChange={selectSkill} className="about-stack-options" aria-label={t(`categories.${group}`)}>
          {visible.map(({ name }) => (
            <ToggleGroupItem key={name} value={name}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") selectSkill(name); }}>
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div className="about-stack-preview" data-icon={activeSkill?.previewIcon} aria-live="polite">
        <span className="swarm-fallback about-stack-label">
          {activeSkill && (
            <svg className="about-stack-icon" viewBox="0 0 24 24" aria-hidden="true">
              <use href={`${skillIconSprite}#${activeSkill.previewIcon}`} width="24" height="24" />
            </svg>
          )}
          {preview}
        </span>
        <SwarmText kind="stack" text={preview} icon={activeSkill?.previewIcon} />
      </div>
    </Card>
  );
}
