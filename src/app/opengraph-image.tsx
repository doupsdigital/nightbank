import { ImageResponse } from "next/og";
import { CRESCENT_PATH } from "@/components/brand/Logo";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 80, background: "#070b16", color: "#eef1f6" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 36, color: "#a9b4cc" }}>nightbank</div>
          <div style={{ fontSize: 76, marginTop: 24 }}>Sleep well.</div>
          <div style={{ fontSize: 76 }}>Your money’s awake.</div>
        </div>
        <svg width="320" height="320" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="14" fill="#24386b" />
          <path d={CRESCENT_PATH} fill="#d9b25f" />
        </svg>
      </div>
    ),
    size,
  );
}
