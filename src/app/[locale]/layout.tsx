import { Onest } from "next/font/google";
import Script from "next/script";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { SwarmProvider } from "@/components/ui/swarm/SwarmProvider";
import { HolidayDecoration } from "@/components/layout/HolidayDecoration";
import { showHolidayDecoration } from "@/config/site.config";
import "../globals.css";

export { generateMetadata } from "./metadata";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Layout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${onest.variable} flex flex-col min-h-screen`}>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SwarmProvider>
            <RevealObserver />
            <Header />
            {showHolidayDecoration && <HolidayDecoration />}
            <main id="home" className="flex-1">{children}</main>
            <Footer />
          </SwarmProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
