import localFont from "next/font/local";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { div as MotionDiv, h1 as MotionH1 } from "framer-motion/client";
import portrait from "../../../public/images/denys__polupan.png";
import styles from "./HeroSection.module.css";

const onest = localFont({
  src: "../../app/fonts/onest.ttf",
  weight: "100 900",
  display: "swap",
});

const entrance = {
  initial: { opacity: 0.7, y: 13 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.58, ease: [0.2, 0.75, 0.25, 1] as const },
};

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section aria-labelledby="intro-title" className={`${onest.className} ${styles.section}`}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <MotionH1 {...entrance} id="intro-title" className={styles.title}>
            {t("first_name")}
            <br />
            {t("last_name")}
          </MotionH1>
          <p className={styles.role}>{t("role")}</p>
          <p className={styles.introduction}>
            {t.rich("introduction", {
              project: (name) => (
                <a href="#project-1" className={styles.projectLink}>
                  {name}
                </a>
              ),
            })}
          </p>
          <p className={styles.tagline}>{t("tagline")}</p>
          <div className={styles.actions}>
            <a href="#projects" className={styles.projectsLink}>
              {t("cta_projects")}
            </a>
            <a href="#contact" className={styles.contactLink}>
              {t("cta_contact")}
            </a>
          </div>
        </div>
        <MotionDiv {...entrance} className={styles.portraitFrame}>
          <Image
            src={portrait}
            alt={`${t("first_name")} ${t("last_name")}`}
            sizes="(max-width: 680px) 29vw, (max-width: 1100px) 36vw, 365px"
            preload
            className={styles.portrait}
          />
        </MotionDiv>
      </div>
    </section>
  );
}
