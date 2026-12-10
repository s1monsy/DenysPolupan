import type { CountryCode } from "@/lib/locations";

interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

type Availability = "full_time" | "part_time" | "freelance" | "collaboration";

export interface SiteConfig {
  name: string;
  url: string;
  role: string;
  email: string;
  resumeUrl: string;
  locationCountry: CountryCode;
  availability: readonly Availability[];
  socials: SocialLink[];
}
