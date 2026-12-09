import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { siteConfig } from "./src/config/site.config";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/resume.pdf", destination: siteConfig.resumeUrl, permanent: false }];
  },
};

export default withNextIntl(nextConfig);
