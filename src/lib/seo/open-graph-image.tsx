import { ImageResponse } from "next/og";
import { OpenGraphCard } from "@/components/seo/OpenGraphCard";
import { siteConfig } from "@/config/site.config";

interface ImageSize {
  width: number;
  height: number;
}

export function createOpenGraphImage(size: ImageSize) {
  return new ImageResponse(
    <OpenGraphCard name={siteConfig.name} role={siteConfig.role} host={siteConfig.url.replace("https://", "")} />,
    size,
  );
}
