"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { X, Menu } from "lucide-react";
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
  const [menuOpen, setMenuOpen] = useState(false);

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

  // Close on resize to desktop, Esc key, and lock body scroll while open
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-fit transition-transform duration-300 ${
          hidden ? "-translate-y-[calc(100%+16px)]" : "translate-y-0"
        }`}
      >
        <nav className="flex items-center px-6 py-4 bg-bg/80 backdrop-blur-md border border-border rounded-full">
          {/* Desktop nav links */}
          <ul className="hidden lg:flex flex-1 text-[14px] gap-8 list-none w-[500px] justify-center">
            {navLinks.map((link) => (
              <li className="hover:text-accent" key={link.key}>
                <a href={link.href}>{t(link.key)}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LangSelect />
            {/* Burger button — mobile only */}
            <button
              type="button"
              className="lg:hidden flex items-center justify-center w-10 h-10 -mr-2 hover:text-accent transition-colors duration-base touch-manipulation"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay — rendered outside the pill so it gets full width */}
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-menu"
            className="lg:hidden fixed top-[80px] left-4 right-4 z-50 bg-bg/95 backdrop-blur-md border border-border rounded-2xl overflow-hidden"
          >
            <ul className="flex flex-col list-none py-2">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-6 py-3 text-[14px] hover:text-accent hover:bg-accent-light/30 transition-colors duration-base"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </>
  );
}
