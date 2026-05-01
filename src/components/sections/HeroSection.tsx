import { useTranslations } from "next-intl";
import { GridBackground } from "@/components/ui/GridBackground";
import { ArrowIcon } from "@/components/ui/icons";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 bg-bg" />
      <GridBackground />
      <div className="fog-blob absolute -top-[150px] -right-[125px] bg-accent/30 rounded-pill blur-3xl pointer-events-none hidden lg:block" />
      <div className="container relative z-10 flex flex-col gap-6 lg:gap-9">
        <div className="flex flex-col gap-3 lg:gap-5">
          <h2 className="reveal relative leading-5 font-body font-medium pl-10 text-accent before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-[30px] before:h-px before:bg-accent">
            {t("role")}
          </h2>
          <h1 className="reveal reveal-delay-1 text-hero leading-tight font-light">
            {t("tagline")}
          </h1>
        </div>
        <div className="reveal reveal-delay-2 flex items-center gap-3.5">
          <a
            href="#projects"
            className="leading-5 bg-accent text-white rounded-sm pt-2 pb-2 pl-3 pr-3 lg:pt-4 lg:pb-4 lg:pl-5 lg:pr-5 flex items-center font-medium text-[13px] lg:text-[14px] gap-[5px] transition-transform duration-base hover:-translate-y-1"
          >
            {t("cta_projects")} <ArrowIcon size={16} />
          </a>
          <a
            href="#contact"
            className="leading-5 border border-border rounded-sm px-2 py-1.5 lg:pt-4 lg:pb-4 lg:pl-5 lg:pr-5 text-[13px] lg:text-[14px] hover:border-accent hover:text-accent"
          >
            {t("cta_contact")}
          </a>
        </div>
      </div>
    </section>
  );
}
