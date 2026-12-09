"use client";

import { useState, useEffect, useRef } from "react";
import { hasLocale, useLocale } from "next-intl";
import { routing, useRouter, usePathname } from "@/i18n/routing";
import { ChevronIcon } from "@/components/ui/icons";

const { locales, defaultLocale } = routing;
type Locale = (typeof locales)[number];

const flags: Record<Locale, string> = {
  ua: "🇺🇦",
  en: "🇬🇧",
};

const labels: Record<Locale, Record<Locale, string>> = {
  ua: { ua: "Українська", en: "Англійська" },
  en: { ua: "Ukrainian", en: "English" },
};

export function LangSelect() {
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const currentLocale = hasLocale(locales, locale) ? locale : defaultLocale;
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: Locale) => {
    router.replace(pathname, { locale: code });
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="btn-lang flex items-center gap-1 rounded-sm border border-border text-fg-muted hover:text-fg hover:border-accent transition-colors duration-[--duration-base]"
      >
        {/* Mobile: flag only */}
        <span className="text-base leading-none lg:hidden">{flags[currentLocale]}</span>
        {/* Desktop: text label */}
        <span className="hidden lg:inline">{labels[currentLocale][currentLocale]}</span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <ul className="absolute top-full left-1/2 -translate-x-1/2 mt-2 py-1 rounded-sm bg-bg border border-border shadow-sm min-w-[4rem]">
          {locales.map((code) => (
            <li key={code} className="px-2 py-0.5">
              <button
                onClick={() => handleSelect(code)}
                className={`w-full px-3 py-1.5 rounded-sm transition-colors duration-200 ${
                  code === currentLocale
                    ? "text-accent"
                    : "text-fg-muted hover:text-accent"
                }`}
              >
                {/* Mobile: flag only */}
                <span className="text-base leading-none lg:hidden">{flags[code]}</span>
                {/* Desktop: text label */}
                <span className="hidden lg:inline text-[13px] font-medium">{labels[currentLocale][code]}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
