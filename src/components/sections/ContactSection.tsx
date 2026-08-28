import { useTranslations } from "next-intl";
import { FileText } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { GitHubIcon, LinkedInIcon, TelegramIcon, InstagramIcon } from "@/components/ui/icons";
import { ContactEmailAction } from "@/components/ui/ContactEmailAction";
import type { JSX } from "react";

const iconMap: Record<string, JSX.Element> = {
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
  telegram: <TelegramIcon />,
  instagram: <InstagramIcon />,
};

export function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="relative w-full">
      <div className="absolute inset-0 bg-bg" />
      <div className="container flex flex-col items-center text-center gap-7 relative z-10 section">
        <h2 className="reveal reveal-slow text-section font-light">{t("title")}</h2>
        <p className="reveal reveal-fade reveal-delay-1 text-fg-muted">{t("description")}</p>
        <div className="flex w-full max-w-[430px] flex-col items-stretch gap-3.5 sm:max-w-none sm:flex-row sm:justify-center">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 items-center justify-center gap-[10px] rounded-sm bg-accent px-5 py-3 text-[14px] font-medium text-white transition-transform duration-base hover:-translate-y-1"
          >
            {t("download_resume")} <FileText size={16} />
          </a>
          <ContactEmailAction
            email={siteConfig.email}
            label={t("write_letter")}
            copyLabel={t("copy_email")}
            copiedLabel={t("copied_email")}
          />
        </div>
        <ul className="flex items-center gap-4 list-none mt-4">
          {siteConfig.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="hover:text-accent transition-colors duration-base"
              >
                {iconMap[social.icon]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
