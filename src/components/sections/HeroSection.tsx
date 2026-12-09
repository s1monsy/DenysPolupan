import Image from "next/image";
import { useTranslations } from "next-intl";
import { div as MotionDiv, h1 as MotionH1 } from "framer-motion/client";
import portrait from "../../../public/images/denys__polupan.png";

const entrance = {
  initial: { opacity: 0.7, y: 13 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.58, ease: [0.2, 0.75, 0.25, 1] as const },
};

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section aria-labelledby="intro-title" className="hero">
      <div className="hero-layout">
        <div className="hero-content">
          <MotionH1 {...entrance} id="intro-title" className="hero-title">
            {t("first_name")}
            <br />
            {t("last_name")}
          </MotionH1>
          <p className="hero-role">{t("role")}</p>
          <p className="hero-introduction">
            {t.rich("introduction", {
              project: (name) => (
                <a href="#project-1" className="hero-project-link">
                  {name}
                </a>
              ),
            })}
          </p>
          <p className="hero-tagline">{t("tagline")}</p>
          <div className="hero-actions">
            <a href="#projects" className="hero-projects-link">
              {t("cta_projects")}
            </a>
            <a href="#contact" className="hero-contact-link">
              {t("cta_contact")}
            </a>
          </div>
        </div>
        <MotionDiv {...entrance} className="hero-portrait-frame">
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
