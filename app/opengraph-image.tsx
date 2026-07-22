import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bars = [32, 48, 40, 61, 55, 74, 68, 89];

export default function Image() {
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
          background: "#0b0b0b",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "#898781",
            letterSpacing: 2,
            textTransform: "uppercase",
            display: "flex",
          }}
        >
          CSV Insights
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            marginTop: 24,
            maxWidth: 760,
            lineHeight: 1.15,
            display: "flex",
          }}
        >
          Turn a spreadsheet into a clear dashboard.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 12,
            height: 140,
            marginTop: 56,
          }}
        >
          {bars.map((height, i) => (
            <div
              key={i}
              style={{
                width: 44,
                height: `${height}%`,
                background: "#3987e5",
                borderRadius: "6px 6px 0 0",
                display: "flex",
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
