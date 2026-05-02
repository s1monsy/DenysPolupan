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
  description: string;
  socials: SocialLink[];
}
