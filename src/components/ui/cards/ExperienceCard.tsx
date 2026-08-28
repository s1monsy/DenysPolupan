import { useTranslations } from "next-intl";
import type { Experience } from "@/lib/types/experience";
import { StatusDot } from "@/components/ui/StatusDot";

interface ExperienceCardProps {
  experience: Experience;
  currentLabel: string;
}

export function ExperienceCard({ experience, currentLabel }: ExperienceCardProps) {
  const t = useTranslations(`experience.${experience.id}`);

  return (
    <div className="flex h-full flex-col text-fg gap-3 lg:gap-3.5 p-4 lg:p-8 bg-bg2 border border-border rounded-lg hover:border-accent transition-transform duration-200 hover:scale-[1.02] will-change-transform">
      <div className="flex items-start justify-between">
        <span className="text-sm text-accent shrink-0">{t("period")}</span>
        {experience.current && <StatusDot label={currentLabel} />}
      </div>
      <h3 className="text-2xl lg:text-3xl font-body font-light">{t("title")}</h3>
      <p className="text-sm text-fg-muted">{t("type")}</p>
      <p className="text-sm text-fg-muted leading-6">{t("description")}</p>
    </div>
  );
}
