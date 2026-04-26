import { useTranslations } from "next-intl";
import { Mail, FileText } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { GitHubIcon, LinkedInIcon, TelegramIcon, InstagramIcon } from "@/components/ui/icons";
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
        <div className="reveal reveal-delay-2 flex items-center gap-3.5">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white rounded-sm pt-4 pb-4 pl-5 pr-5 flex items-center gap-[10px] font-medium text-[14px] transition-transform duration-base hover:-translate-y-1"
          >
            {t("download_resume")} <FileText size={16} />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="border border-border rounded-sm pt-4 pb-4 pr-6 pl-6 flex items-center gap-[10px] hover:border-accent hover:text-accent"
          >
            {t("write_letter")} <Mail size={16} />
          </a>
        </div>
        <ul className="reveal reveal-delay-3 flex items-center gap-4 list-none mt-4">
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
