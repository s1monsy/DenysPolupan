import Image from "next/image";
import { useTranslations } from "next-intl";
import { div as MotionDiv, h1 as MotionH1, p as MotionP } from "framer-motion/client";
import portrait from "../../../public/images/denys__polupan.png";
import { HeroLight } from "./HeroLight";
import { Button } from "@/components/ui/button";

const entrance = {
  initial: { opacity: 0.7, y: 13 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.58, ease: [0.2, 0.75, 0.25, 1] as const },
};

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section aria-labelledby="intro-title" className="hero">
      <HeroLight />
      <div className="hero-layout">
        <div className="hero-content">
          <MotionH1 {...entrance} id="intro-title" className="hero-title">
            {t("first_name")}
            <br />
            {t("last_name")}
          </MotionH1>
          <MotionP {...entrance} transition={{ ...entrance.transition, delay: 0.075 }} className="hero-role">{t("role")}</MotionP>
          <MotionP {...entrance} transition={{ ...entrance.transition, delay: 0.13 }} className="hero-introduction">
            {t.rich("introduction", {
              project: (name) => (
                <a href="#project-1" className="hero-project-link">
                  {name}
                </a>
              ),
            })}
          </MotionP>
          <MotionP {...entrance} transition={{ ...entrance.transition, delay: 0.185 }} className="hero-tagline">{t("tagline")}</MotionP>
          <MotionDiv {...entrance} transition={{ ...entrance.transition, delay: 0.24 }} className="hero-actions">
            <Button asChild variant="studio" size="auto" className="hero-projects-link">
              <a href="#projects">{t("cta_projects")}</a>
            </Button>
            <Button asChild variant="studio" size="auto" className="hero-contact-link">
              <a href="#contact">{t("cta_contact")}</a>
            </Button>
          </MotionDiv>
        </div>
        <MotionDiv {...entrance} className="hero-portrait-frame" data-holiday-portrait>
          <Image
            src={portrait}
            alt={`${t("first_name")} ${t("last_name")}`}
            sizes="(max-width: 680px) 29vw, (max-width: 1100px) 36vw, 365px"
            preload
            className="hero-portrait"
          />
        </MotionDiv>
      </div>
    </section>
  );
}
