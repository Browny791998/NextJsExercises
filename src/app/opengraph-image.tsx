import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Next.js App";

export default function OgImage() {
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
          background: "#18181b",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 100,
            height: 100,
            background: "white",
            borderRadius: "20px",
            marginBottom: 40,
          }}
        >
          <span style={{ fontSize: 64, fontWeight: 700 }}>N</span>
        </div>
        <h1
          style={{
            color: "white",
            fontSize: 60,
            fontWeight: 700,
            textAlign: "center",
            margin: 0,
          }}
        >
          Next.js App
        </h1>
        <p
          style={{
            color: "#a1a1aa",
            fontSize: 30,
            marginTop: 20,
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
