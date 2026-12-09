import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site.config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const fullTitle = `${siteConfig.name} — ${t("title")}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: fullTitle,
      template: `%s — ${siteConfig.name}`,
    },
    description: t("description"),
    robots: { index: false },
    authors: [{ name: siteConfig.name }],
    keywords: t("keywords").split(", "),
    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: {
        "uk-UA": `${siteConfig.url}/ua`,
        "en": `${siteConfig.url}/en`,
        "x-default": `${siteConfig.url}/ua`,
      },
    },
    openGraph: {
      title: fullTitle,
      description: t("description"),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: t("description"),
    },
    icons: {
      icon: "/favicon.png",
    },
  };
}
