"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { StatItem } from "@/components/ui/StatItem";
import { ReadMoreButton } from "@/components/ui/ReadMoreButton";

export function AboutSection() {
  const t = useTranslations("about");
  const [expanded, setExpanded] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  function toggle() {
    if (expanded) {
      setExpanded(false);
      setTimeout(() => {
        btnRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 0);
    } else {
      setExpanded(true);
    }
  }

  return (
    <section id="about" className="relative w-full">
      <div className="absolute inset-0 bg-bg2" />
      <div className="container relative z-10 section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="flex flex-col gap-5 lg:gap-7">
            <div>
              <h2 className="reveal font-normal text-[28px] lg:text-section text-center lg:text-left">
                {t("title")}
              </h2>
            </div>
            <div className="flex flex-col gap-3 lg:gap-4">
              <p className="reveal reveal-delay-1 leading-5">{t("p1")}</p>
              <p className="hidden lg:block reveal reveal-delay-2 leading-5">{t("p2")}</p>
              <p className="hidden lg:block reveal reveal-delay-3 leading-5">{t("p3")}</p>
              <p className="hidden lg:block reveal reveal-delay-4 leading-5">{t("p4")}</p>
              {expanded && (
                <div className="flex flex-col gap-3 lg:hidden">
                  <p className="leading-5">{t("p2")}</p>
                  <p className="leading-5">{t("p3")}</p>
                  <p className="leading-5">{t("p4")}</p>
                </div>
              )}
              <ReadMoreButton
                ref={btnRef}
                expanded={expanded}
                onToggle={toggle}
                moreLabel={t("read_more")}
                lessLabel={t("read_less")}
              />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="reveal reveal-fade relative w-full aspect-2/3 lg:aspect-3/4 rounded-sm overflow-hidden">
              <Image
                src="/images/img__1.jpg"
                alt="Денис Полупан"
                fill
                loading="lazy"
                className="object-cover object-[center_50%]"
              />
            </div>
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
