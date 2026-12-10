"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Skill } from "@/lib/types/skill";

interface SkillOptionsProps {
  label: string;
  options: Skill[];
  selected: string;
  onSelect: (name: string) => void;
}

export function SkillOptions({ label, options, selected, onSelect }: SkillOptionsProps) {
  const t = useTranslations("skills");
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [firstRowCount, setFirstRowCount] = useState(options.length);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const group = list.current;
    if (!group) return;

    const buttons = Array.from(group.querySelectorAll("button"));
    const observer = new ResizeObserver(() => {
      const firstTop = buttons[0]?.offsetTop;
      const firstWrapped = buttons.findIndex((button) => button.offsetTop !== firstTop);
      setFirstRowCount(firstWrapped < 0 ? buttons.length : firstWrapped);
    });
    observer.observe(group);
    buttons.forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [options]);

  const extraCount = options.length - firstRowCount;
  const collapsed = extraCount > 0 && !expanded;

  return (
    <>
      <ToggleGroup
        ref={list}
        id={id}
        type="single"
        value={selected}
        onValueChange={onSelect}
        className="about-stack-options"
        aria-label={label}
        data-collapsed={collapsed}
      >
        {options.map(({ name }, index) => {
          const hidden = collapsed && index >= firstRowCount;
          return (
            <ToggleGroupItem
              key={name}
              value={name}
              disabled={hidden}
              className={hidden ? "invisible" : undefined}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") onSelect(name); }}
            >
              {name}
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>
      {extraCount > 0 && (
        <Button
          variant="studio"
          size="auto"
          className="about-stack-more"
          aria-controls={id}
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? t("show_less") : t("show_more", { count: extraCount })}
        </Button>
      )}
    </>
  );
}
