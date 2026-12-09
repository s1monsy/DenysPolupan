import type { CountryCode } from "@/lib/locations";

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  url: string;
  role: string;
  email: string;
  resumeUrl: string;
  description: string;
  locationCountry: CountryCode;
  socials: SocialLink[];
}
