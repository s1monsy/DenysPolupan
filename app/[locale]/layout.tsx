import { NextIntlClientProvider } from "next-intl";

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function Layout({ children, params }: Props) {
  const { locale } = await params;

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider locale={locale}>
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
