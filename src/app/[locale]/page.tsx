import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { Footer } from "@/components/layout/Footer";
import { HolidayDecoration } from "@/components/layout/HolidayDecoration";
import { showHolidayDecoration } from "@/config/site.config";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <main id="home" className="flex-1">
        {showHolidayDecoration && <HolidayDecoration />}
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
      </main>
      <Footer showContact />
    </>
  );
}
