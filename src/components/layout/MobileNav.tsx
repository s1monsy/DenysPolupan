"use client";

import { useTranslations } from "next-intl";
import { Home, User, Briefcase, Wrench, Mail } from "lucide-react";
import type { JSX } from "react";

interface MobileNavItem {
  key: string;
  href: string;
  icon: JSX.Element;
}

const navItems: MobileNavItem[] = [
  { key: "home", href: "#", icon: <Home size={20} /> },
  { key: "about", href: "#about", icon: <User size={20} /> },
  { key: "projects", href: "#projects", icon: <Briefcase size={20} /> },
  { key: "skills", href: "#skills", icon: <Wrench size={20} /> },
  { key: "contact", href: "#contact", icon: <Mail size={20} /> },
];

export function MobileNav() {
  const t = useTranslations("nav");

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md border-t border-border">
      <ul className="flex justify-around items-center py-3 px-6 list-none">
        {navItems.map((item) => (
          <li key={item.key}>
            <a
              href={item.href}
              className="flex flex-col items-center gap-1 text-fg-muted hover:text-accent transition-colors duration-base"
            >
              {item.icon}
              <span className="text-[10px]">{t(item.key)}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
