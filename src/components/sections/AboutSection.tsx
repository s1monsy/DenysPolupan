import { useTranslations } from "next-intl";

export function AboutSection() {
  const t = useTranslations("about");

  return (
    <section className="relative w-full">
      <div className="absolute inset-0 bg-bg2" />
      <div className="container relative z-10 section">
        <h2 className="text-section">{t("title")}</h2>
      </div>
    </section>
  );
}
