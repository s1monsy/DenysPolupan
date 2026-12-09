"use client";

import { MessagesSquare, ScanLine, Wrench } from "lucide-react";
import { useTranslations } from "next-intl";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const topics = [
  { key: "tools", copy: "p2", Icon: Wrench },
  { key: "details", copy: "p3", Icon: ScanLine },
  { key: "team", copy: "p4", Icon: MessagesSquare },
] as const;

export function AboutTopics() {
  const t = useTranslations("about");
  return (
    <Tabs className="about-topics" defaultValue="tools">
      <TabsList className="about-topic-controls" aria-label={t("title")}>
        {topics.map(({ key, Icon }) => (
          <TabsTrigger key={key} value={key}>
            <Icon size={17} aria-hidden="true" />
            {t(`topics.${key}`)}
          </TabsTrigger>
        ))}
      </TabsList>
      {topics.map(({ key, copy }) => (
        <TabsContent key={key} value={key} className="about-topic-panel">
          <p>{t(copy)}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}
