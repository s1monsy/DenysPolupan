"use client";

import { useState, useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { ChevronIcon } from "@/components/ui/ChevronIcon";

const locales = [
  { code: "ua", label: "Ukraine" },
  { code: "en", label: "English" },
  { code: "pl", label: "Poland" },
];

export function LangSelect() {
  const [open, setOpen] = useState(false);
  const currentLocale = useLocale();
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

  const handleSelect = (code: string) => {
    router.replace(pathname, { locale: code });
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="btn-lang flex items-center gap-10 rounded-sm border border-border text-fg-muted hover:text-fg hover:border-accent transition-colors duration-[--duration-base]"
      >
        {locales.find((l) => l.code === currentLocale)?.label ?? currentLocale.toUpperCase()}
        <ChevronIcon open={open} />
      </button>

      {open && (
        <ul className="absolute top-full left-1/2 -translate-x-1/2 mt-2 py-1 rounded-sm bg-bg border border-border shadow-sm min-w-[4rem]">
          {locales.map((locale) => (
            <li key={locale.code} className="px-2 py-0.5">
              <button
                onClick={() => handleSelect(locale.code)}
                className={`w-full px-3 py-1.5 rounded-sm text-[13px] font-medium uppercase tracking-wider  transition-colors duration-200 cursor-pointer ${
                  locale.code === currentLocale
                    ? "text-accent border-accent"
                    : "bg-transparent text-neutral-400 border-neutral-200  hover:text-amber-500"
                }`}
              >
                {locale.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
