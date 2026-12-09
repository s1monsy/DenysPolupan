import { ImageResponse } from "next/og";
import { OpenGraphCard } from "@/components/seo/OpenGraphCard";
import { siteConfig } from "@/config/site.config";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    <OpenGraphCard name={siteConfig.name} role={siteConfig.role} host={siteConfig.url.replace("https://", "")} />,
    size,
  );
}
