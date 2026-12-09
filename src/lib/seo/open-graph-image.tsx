import { ImageResponse } from "next/og";
import { OpenGraphCard } from "@/components/seo/OpenGraphCard";
import { siteConfig } from "@/config/site.config";

export const openGraphImageSize = { width: 1200, height: 630 };
export const openGraphImageContentType = "image/png";

export function createOpenGraphImage() {
  return new ImageResponse(
    <OpenGraphCard name={siteConfig.name} role={siteConfig.role} host={siteConfig.url.replace("https://", "")} />,
    openGraphImageSize,
  );
}
