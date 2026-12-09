"use client";

import { useTranslations } from "next-intl";
import { SunIcon, MoonIcon } from "@/components/ui/icons";
import { DARK_THEME, LIGHT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

export function ThemeToggle() {
  const t = useTranslations("nav");
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? DARK_THEME : LIGHT_THEME);
    } catch {}
  };

  return (
    <button
      type="button"
      aria-label={t("toggle_theme")}
      onClick={toggle}
      className="site-header-theme"
    >
      <span aria-hidden="true">
        <SunIcon size={16} />
      </span>
      <span aria-hidden="true">
        <MoonIcon size={16} />
      </span>
    </button>
  );
}
