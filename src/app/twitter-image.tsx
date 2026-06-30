import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Next.js App";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f172a",
          padding: "60px",
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: 64,
            fontWeight: 700,
            textAlign: "center",
            margin: 0,
          }}
        >
          Next.js App
        </h1>
        <p
          style={{
            color: "#94a3b8",
            fontSize: 32,
            marginTop: 24,
            textAlign: "center",
          }}
        >
          Built with the App Router
        </p>
      </div>
    ),
    { ...size },
  );
}
