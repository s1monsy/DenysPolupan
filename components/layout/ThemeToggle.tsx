"use client";

import { useState, useEffect } from "react";

import { SunIcon } from "@/components/ui/SunIcon";
import { MoonIcon } from "@/components/ui/MoonIcon";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    document.documentElement.classList.toggle("dark", saved);
    setIsDark(saved);
  }, []);

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className="flex items-center justify-center w-8 h-8 rounded-sm border border-border text-fg-muted hover:text-fg hover:border-accent transition-colors duration-[--duration-base]"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
