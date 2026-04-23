import { siteConfig } from "@/config/site.config";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { TelegramIcon } from "@/components/ui/TelegramIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import type { JSX } from "react";

const iconMap: Record<string, JSX.Element> = {
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
  telegram: <TelegramIcon />,
  instagram: <InstagramIcon />,
};

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="container py-8 flex items-center justify-between text-sm text-fg-muted">
        <p>Copyright &copy;{new Date().getFullYear()} Денис Полупан</p>
        <ul className="flex items-center gap-4 list-none">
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
    </footer>
  );
}
