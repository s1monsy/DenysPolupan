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
      className={`fixed top-0 left-0 right-0 z-50 border-b border-border transition-all duration-300 ${
        scrolled ? "bg-bg shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center py-5">
        <ul className="flex flex-1 text-[14px] gap-8 list-none w-[400px] justify-center">
          {navLinks.map((link) => (
            <li className="hover:text-accent" key={link.key}>
              <a href={link.href}>{t(link.key)}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LangSelect />
        </div>
      </nav>
    </header>
  );
}
