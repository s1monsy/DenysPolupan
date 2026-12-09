"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { SunIcon, MoonIcon } from "@/components/ui/icons";
import { Switch } from "@/components/ui/switch";
import { DARK_THEME, LIGHT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function isDark() {
  return document.documentElement.classList.contains("dark");
}

export function ThemeToggle() {
  const t = useTranslations("nav");
  const checked = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle(next: boolean) {
    document.documentElement.classList.toggle("dark", next);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? DARK_THEME : LIGHT_THEME);
    } catch {}
  }

  return (
    <Switch
      checked={checked}
      aria-label={t("toggle_theme")}
      onCheckedChange={toggle}
      className="site-header-theme"
      thumbClassName="site-header-theme-thumb"
    >
      <span className="site-header-theme-icon" aria-hidden="true">
        <SunIcon size={16} />
      </span>
      <span className="site-header-theme-icon" aria-hidden="true">
        <MoonIcon size={16} />
      </span>
    </Switch>
  );
}
