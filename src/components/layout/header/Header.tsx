import { useTranslations } from "next-intl";
import { LangSelect } from "./LangSelect";
import { ThemeToggle } from "./ThemeToggle";

const navigation = ["projects", "about", "contact"] as const;
const monogram = [
  "1111000011110",
  "1000100010001",
  "1000100010001",
  "1000100011110",
  "1000100010000",
  "1111000010000",
];

export function Header() {
  const t = useTranslations("nav");

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#home" className="site-header-mark" aria-label={t("home")}>
          <svg viewBox="0 0 60 34" fill="currentColor" aria-hidden="true">
            {monogram.flatMap((row, y) =>
              [...row].map((dot, x) =>
                dot === "1" ? (
                  <circle key={y * row.length + x} cx={6 + x * 4} cy={7 + y * 4} r={1.5} />
                ) : null,
              ),
            )}
          </svg>
        </a>
        <nav className="site-header-nav" aria-label={t("navigation")}>
          {navigation.map((section) => (
            <a key={section} href={`#${section}`}>{t(section)}</a>
          ))}
        </nav>
        <div className="site-header-controls">
          <LangSelect />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
