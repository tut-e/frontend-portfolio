import { ImageResponse } from "next/og";

export const alt = "tut-e — Frontend Engineer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#0a0a0a",
        color: "#fafafa",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontSize: 22,
          color: "#34d399",
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#10b981",
          }}
        />
        <span>Available for opportunities</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-0.03em" }}
        >
          tut-e — Frontend Engineer
        </div>
        <div style={{ fontSize: 30, color: "#a3a3a3", lineHeight: 1.4 }}>
          Building fast, accessible, and interactive web interfaces with React,
          Next.js & TypeScript.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #262626",
          paddingTop: "32px",
          fontSize: 22,
          color: "#737373",
        }}
      >
        <span>Next.js • TypeScript • Tailwind CSS • Motion</span>
        <span>dev.portfolio</span>
      </div>
    </div>,
    { ...size },
  );
}
