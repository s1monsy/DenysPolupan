import { Onest } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { Header } from "@/components/layout/header";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { SwarmProvider } from "@/components/ui/swarm/SwarmProvider";
import "../globals.css";

export { generateMetadata } from "@/lib/seo/metadata";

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
  if (!hasLocale(routing.locales, locale)) notFound();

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
            {children}
          </SwarmProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
