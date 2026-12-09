import type { JSX } from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site.config";
import { GitHubIcon, InstagramIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons";
import { ContactEmailAction } from "@/components/ui/ContactEmailAction";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { KyivClock } from "./KyivClock";

const icons: Record<string, JSX.Element> = {
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
  telegram: <TelegramIcon />,
  instagram: <InstagramIcon />,
};

const availability = ["full_time", "freelance", "collaboration"] as const;

function FooterContact() {
  const t = useTranslations("contact");
  const { email, resumeUrl, socials } = siteConfig;

  return (
    <>
    <h2 id="footer-title">{t("title")}</h2>
    <div className="site-footer-grid">
      <Card className="site-footer-intro">
        <p>{t("description")}</p>
        <div className="site-footer-availability">
          <p>{t("availability")}</p>
          <ul>
            {availability.map((option) => <li key={option}>{t(option)}</li>)}
          </ul>
        </div>
        <div className="site-footer-clock">
          <p id="footer-clock-label">{t("kyiv_time")}</p>
          <KyivClock />
        </div>
      </Card>
      <Card className="site-footer-details">
        <ContactEmailAction
          email={email}
          copyLabel={t("copy_email")}
          copiedLabel={t("copied_email")}
          errorLabel={t("copy_error")}
        />
        <div className="site-footer-actions">
          <Button asChild variant="studio" size="auto">
            <a href={`mailto:${email}`}><Mail size={17} aria-hidden="true" />{t("write_letter")}</a>
          </Button>
          <Button asChild variant="studio" size="auto" className="site-footer-resume">
            <a href={resumeUrl} target="_blank" rel="noreferrer">
              {t("download_resume")} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </Button>
        </div>
        <ul className="site-footer-socials" aria-label={t("socials")}>
          {socials.map(({ label, url, icon }) => (
            <li key={label}>
              <a href={url} target="_blank" rel="noreferrer">
                <span aria-hidden="true">{icons[icon]}</span>
                <span>{label}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Card>
    </div>
    </>
  );
}

interface FooterProps {
  showContact?: boolean;
}

export function Footer({ showContact = false }: FooterProps) {
  const t = useTranslations("contact");
  const profile = useTranslations("hero");

  return (
    <footer
      id={showContact ? "contact" : undefined}
      className={showContact ? "site-footer" : "site-footer site-footer-compact"}
      aria-labelledby={showContact ? "footer-title" : undefined}
    >
      <div className="site-footer-inner">
        {showContact && <FooterContact />}
        <div className="site-footer-base">
          <small>© {new Date().getFullYear()} {profile("first_name")} {profile("last_name")}</small>
          <Button asChild variant="studio" size="icon" className="site-footer-top">
            <a href="#home" aria-label={t("back_to_top")}><ArrowUp size={19} aria-hidden="true" /></a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
