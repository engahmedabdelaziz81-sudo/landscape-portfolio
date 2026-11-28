import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social-share image generated at build time (no external assets needed). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0c1a13 0%, #1a3427 60%, #335c45 100%)",
          color: "#faf8f3",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              border: "2px solid rgba(250,248,243,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
            }}
          >
            {siteConfig.initials}
          </div>
          <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#e3d4b6" }}>
            Landscape Engineering
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 74, lineHeight: 1.05, maxWidth: 950 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 34, marginTop: 18, color: "#b3c2a8" }}>{siteConfig.title}</div>
        </div>
        <div style={{ fontSize: 24, color: "#e3d4b6" }}>{siteConfig.tagline}</div>
      </div>
    ),
    size,
  );
}
