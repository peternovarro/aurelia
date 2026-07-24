import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "#0A0A09",
          color: "#F1EBDD",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 120,
            top: 90,
            width: 320,
            height: 320,
            borderRadius: 9999,
            border: "2px solid #A88651",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 180,
            top: 150,
            width: 200,
            height: 200,
            borderRadius: 9999,
            background: "#F1EBDD",
            opacity: 0.92,
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 34,
            letterSpacing: 14,
            color: "#A88651",
            display: "flex",
          }}
        >
          AURELIA
        </div>
        <div style={{ fontSize: 84, marginTop: 18, display: "flex" }}>
          An evening, considered.
        </div>
        <div style={{ fontSize: 28, marginTop: 22, color: "#A59E90", display: "flex" }}>
          Seasonal ingredients. Precise technique. {site.address.city}.
        </div>
      </div>
    ),
    size
  );
}
