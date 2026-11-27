import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Nargiza Imanalieva — Portfolio";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: 80, color: "#F5F1EA",
          background: "radial-gradient(circle at 80% 30%, #C9A7FF 0%, transparent 45%), radial-gradient(circle at 20% 90%, #FF8FB1 0%, transparent 45%)",
          backgroundColor: "#07060B",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, opacity: 0.7 }}>PORTFOLIO</div>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1, marginTop: 20 }}>Nargiza</div>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1 }}>Imanalieva</div>
        <div style={{ fontSize: 34, marginTop: 30, opacity: 0.85 }}>English Teacher · Teacher Trainer · AI Creator</div>
      </div>
    ),
    size,
  );
}
