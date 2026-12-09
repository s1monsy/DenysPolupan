"use client";

import { useState } from "react";
import { MessagesSquare, ScanLine, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";

const topics = [
  { key: "tools", copy: "p2", Icon: Wrench },
  { key: "details", copy: "p3", Icon: ScanLine },
  { key: "team", copy: "p4", Icon: MessagesSquare },
] as const;

export function AboutTopics() {
  const t = useTranslations("about");
  const [selected, setSelected] = useState(0);

  return (
    <div className="about-topics">
      <div className="about-topic-controls" role="group" aria-label={t("title")}>
        {topics.map(({ key, Icon }, index) => (
          <button key={key} type="button" aria-pressed={selected === index}
            aria-controls="about-topic-panel" onClick={() => setSelected(index)}>
            <Icon size={17} aria-hidden="true" />
            {t(`topics.${key}`)}
          </button>
        ))}
      </div>
      <div id="about-topic-panel" className="about-topic-panel" aria-live="polite">
        <p key={selected}>{t(topics[selected].copy)}</p>
      </div>
    </div>
  );
}
