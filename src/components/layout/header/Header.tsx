import { useLocale, useTranslations } from "next-intl";
import { getPathname } from "@/i18n/routing";
import { Monogram } from "@/components/ui/icons/Monogram";
import { LangSelect } from "./LangSelect";
import { ThemeToggle } from "./ThemeToggle";
import { HeaderNavigation } from "./HeaderNavigation";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const homePath = getPathname({ href: "/", locale });

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href={`${homePath}#home`} className="site-header-mark" data-holiday-dock aria-label={t("home")}>
          <Monogram />
        </a>
        <HeaderNavigation />
        <div className="site-header-controls">
          <LangSelect />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
