"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, routing, usePathname } from "@/i18n/routing";

const languageNames = { ua: "Українська", en: "English" };

export function LangSelect() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <div className="site-header-languages" role="group" aria-label={t("language")}>
      {routing.locales.map((code) => (
        <Link
          key={code}
          href={pathname}
          locale={code}
          replace
          lang={code === "ua" ? "uk" : "en"}
          aria-label={languageNames[code]}
          aria-current={code === locale ? "page" : undefined}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
