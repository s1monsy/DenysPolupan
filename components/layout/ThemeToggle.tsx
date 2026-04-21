"use client";

import { useState, useEffect } from "react";

import { SunIcon } from "@/components/ui/SunIcon";
import { MoonIcon } from "@/components/ui/MoonIcon";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
  };

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className="flex items-center justify-center w-8 h-8 rounded-lg border border-border text-fg-muted hover:text-fg hover:border-accent transition-colors duration-[--duration-base]"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
