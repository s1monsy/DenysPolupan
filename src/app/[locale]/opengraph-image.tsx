import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site.config";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#faf9f7",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* grid lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(oklch(88% 0.008 85) 1px, transparent 1px), linear-gradient(90deg, oklch(88% 0.008 85) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            opacity: 0.6,
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative" }}>
          {/* accent line */}
          <div style={{ width: "48px", height: "2px", backgroundColor: "#c47d2e" }} />

          <div
            style={{
              fontSize: "80px",
              fontWeight: 300,
              color: "#1a1a2e",
              lineHeight: 1,
              letterSpacing: "-2px",
            }}
          >
            {siteConfig.name}
          </div>

          <div
            style={{
              fontSize: "28px",
              color: "#c47d2e",
              fontFamily: "system-ui, sans-serif",
              fontWeight: 400,
              letterSpacing: "4px",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.role}
          </div>

          <div
            style={{
              marginTop: "32px",
              fontSize: "18px",
              color: "#888",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {siteConfig.url.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
