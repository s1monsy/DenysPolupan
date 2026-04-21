import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site.config";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center">
      {/* background */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg to-bg-subtle" />

      <div className="container relative pt-nav">
        <p className="text-text-muted text-lg mb-2">
          {t("greeting")}
        </p>

        <h1 className="font-display text-4xl font-bold text-text mb-3">
          {siteConfig.name}
        </h1>

        <h2 className="text-2xl font-medium text-accent mb-6">
          {t("role")}
        </h2>

        <p className="text-text-muted text-lg max-w-prose mb-10">
          {t("description")}
        </p>

        <div className="flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-md bg-accent text-white font-medium hover:bg-accent-hover transition-colors duration-base"
          >
            {t("cta_projects")}
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-md border border-border text-text font-medium hover:border-accent hover:text-accent transition-colors duration-base"
          >
            {t("cta_contact")}
          </a>
        </div>
      </div>
    </section>
  );
}
