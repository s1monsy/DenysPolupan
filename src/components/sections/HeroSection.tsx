import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site.config";
import { GridBackground } from "@/components/ui/GridBackground";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 bg-bg" />
      <GridBackground />

      <div className="fog-blob absolute -top-[150px] -right-[125px] bg-accent/30 rounded-pill blur-3xl pointer-events-none" />

      <div className="container relative pt-[--spacing-nav]">
        <p className="text-fg-muted text-lg mb-2">{t("greeting")}</p>

        <h1 className="font-display text-4xl font-bold text-fg mb-3">{siteConfig.name}</h1>

        <h2 className="text-2xl font-medium text-accent mb-6">{t("role")}</h2>

        <p className="text-fg-muted text-lg max-w-prose mb-10">{t("description")}</p>

        <div className="flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-md bg-accent text-white font-medium hover:opacity-90 transition-colors duration-[--duration-base]"
          >
            {t("cta_projects")}
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-md border border-border text-fg font-medium hover:border-accent hover:text-accent transition-colors duration-[--duration-base]"
          >
            {t("cta_contact")}
          </a>
        </div>
      </div>
    </section>
  );
}
