import { useTranslations } from "next-intl";
import { StatItem } from "@/components/ui/StatItem";

export function AboutSection() {
  const t = useTranslations("about");

  return (
    <section id="about" className="relative w-full">
      <div className="absolute inset-0 bg-bg2" />
      <div className="container relative z-10 section">
        <div className="grid grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-7">
            <div>
              <h2 className="reveal leading-20 font-light text-6xl">{t("title")}</h2>
            </div>
            <div className="flex flex-col gap-4">
              <p className="reveal reveal-delay-1 leading-5">{t("p1")}</p>
              <p className="reveal reveal-delay-2 leading-5">{t("p2")}</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="reveal reveal-fade w-[475px] h-[600px] bg-accent/20 rounded-sm" />
            <dl className="flex justify-between gap-6">
              <StatItem value="1+" label={t("stat_experience")} className="reveal reveal-delay-1" />
              <StatItem value="5+" label={t("stat_projects")} className="reveal reveal-delay-2" />
              <StatItem value="5" label={t("stat_repos")} className="reveal reveal-delay-3" />
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
