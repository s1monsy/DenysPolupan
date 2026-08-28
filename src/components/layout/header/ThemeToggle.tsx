"use client";

import { SunIcon, MoonIcon } from "@/components/ui/icons";
import { DARK_THEME, LIGHT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";

export function ThemeToggle() {
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? DARK_THEME : LIGHT_THEME);
    } catch {}
  };

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className="flex items-center justify-center w-8 h-8 rounded-sm border border-border text-fg-muted hover:text-fg hover:border-accent transition-colors duration-[--duration-base]"
    >
      <span className="dark:hidden" aria-hidden="true">
        <MoonIcon />
      </span>
      <span className="hidden dark:block" aria-hidden="true">
        <SunIcon />
      </span>
    </button>
  );
}
