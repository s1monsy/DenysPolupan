"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { NavLink } from "@/lib/types/nav";
import { ThemeToggle } from "./ThemeToggle";
import { LangSelect } from "./LangSelect";

const navLinks: NavLink[] = [
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "skills", href: "#skills" },
  { key: "contact", href: "#contact" },
];

export function HeaderClient() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-center gap-16 h-nav">
        <ul className="flex gap-6 list-none">
          {navLinks.map((link) => (
            <li key={link.key}>
              <a href={link.href}>{t(link.key)}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LangSelect />
        </div>
      </nav>
    </header>
  );
}
