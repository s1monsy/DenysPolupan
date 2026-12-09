"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";

const navigation = ["projects", "about", "contact"] as const;
type Section = (typeof navigation)[number];

export function HeaderNavigation() {
  const t = useTranslations("nav");
  const onHome = usePathname() === "/";
  const [active, setActive] = useState<Section>();

  useEffect(() => {
    if (!onHome) return;
    let frame = 0;
    const header = document.querySelector(".site-header");
    const sections = navigation.map((id) => document.getElementById(id));

    function measure() {
      frame = 0;
      const line = (header?.getBoundingClientRect().bottom ?? 67) + 24;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      if (end > 0 && window.scrollY >= end - 3) {
        setActive("contact");
        return;
      }
      const index = sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= line);
      setActive(index < 0 ? undefined : navigation[index]);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [onHome]);

  return (
    <nav className="site-header-nav" aria-label={t("navigation")}>
      {navigation.map((section) => onHome ? (
        <a key={section} href={`#${section}`} aria-current={active === section ? "location" : undefined}>{t(section)}</a>
      ) : (
        <Link key={section} href={`/#${section}`}>{t(section)}</Link>
      ))}
    </nav>
  );
}
