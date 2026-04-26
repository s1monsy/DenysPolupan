"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { NavLink } from "@/lib/types/nav";
import { ThemeToggle } from "./ThemeToggle";
import { LangSelect } from "./LangSelect";

const navLinks: NavLink[] = [
  { key: "home", href: "#" },
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "skills", href: "#skills" },
  { key: "contact", href: "#contact" },
];

export function HeaderClient() {
  const t = useTranslations("nav");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 50);
      lastY = y;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        hidden ? "-translate-y-[calc(100%+16px)]" : "translate-y-0"
      }`}
    >
      <nav className="flex items-center px-6 py-4 bg-bg/80 backdrop-blur-md border border-border rounded-full">
        <ul className="flex flex-1 text-[14px] gap-8 list-none w-[500px] justify-center">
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
