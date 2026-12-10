"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState, useSyncExternalStore } from "react";
import { SunIcon, MoonIcon } from "@/components/ui/icons";
import { Switch } from "@/components/ui/switch";
import { DARK_THEME, LIGHT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

let preferredDark: boolean | undefined;

function readStoredTheme() {
  try {
    const theme = localStorage.getItem(THEME_STORAGE_KEY);
    if (theme === DARK_THEME || theme === LIGHT_THEME) return theme === DARK_THEME;
  } catch {}
  return undefined;
}

function subscribe(notify: () => void) {
  const root = document.documentElement;

  function syncTheme() {
    preferredDark ??= readStoredTheme();
    if (preferredDark !== undefined && root.classList.contains(DARK_THEME) !== preferredDark) {
      root.classList.toggle(DARK_THEME, preferredDark);
    }
    notify();
  }

  const observer = new MutationObserver(syncTheme);
  observer.observe(root, { attributeFilter: ["class"] });
  syncTheme();
  return () => observer.disconnect();
}

function isDark() {
  return preferredDark ?? document.documentElement.classList.contains(DARK_THEME);
}

export function ThemeToggle() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const checked = useSyncExternalStore(subscribe, isDark, () => false);
  const [animationLocale, setAnimationLocale] = useState<string>();

  function toggle(next: boolean) {
    setAnimationLocale(locale);
    preferredDark = next;
    document.documentElement.classList.toggle(DARK_THEME, next);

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
      data-animate={animationLocale === locale ? "" : undefined}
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
