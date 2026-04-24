"use client";

import { useState, useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { ChevronIcon } from "@/components/ui/ChevronIcon";

const locales = ["ua", "en", "pl"] as const;

const labels: Record<string, Record<string, string>> = {
  ua: { ua: "Українська", en: "Англійська", pl: "Польська" },
  en: { ua: "Ukrainian", en: "English", pl: "Polish" },
  pl: { ua: "Ukraiński", en: "Angielski", pl: "Polski" },
};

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
        {labels[currentLocale]?.[currentLocale] ?? currentLocale}
        <ChevronIcon open={open} />
      </button>

      {open && (
        <ul className="absolute top-full left-1/2 -translate-x-1/2 mt-2 py-1 rounded-sm bg-bg border border-border shadow-sm min-w-[4rem]">
          {locales.map((code) => (
            <li key={code} className="px-2 py-0.5">
              <button
                onClick={() => handleSelect(code)}
                className={`w-full px-3 py-1.5 rounded-sm text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                  code === currentLocale
                    ? "text-accent"
                    : "bg-transparent text-neutral-400 hover:text-amber-500"
                }`}
              >
                {labels[currentLocale]?.[code] ?? code}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
