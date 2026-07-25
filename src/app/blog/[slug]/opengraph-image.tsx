import { ImageResponse } from "next/og";
import { getPost } from "../data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// File-based convention: this route segment's opengraph-image overrides
// the root one for every /blog/[slug] page, and generateStaticParams
// makes it produce one static PNG per known post at build time.
export function generateStaticParams() {
  return [{ slug: "hello-metadata" }, { slug: "static-og-images" }];
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#18181b",
          padding: "80px",
        }}
      >
        <span style={{ color: "#a1a1aa", fontSize: 28 }}>Blog</span>
        <h1
          style={{
            color: "white",
            fontSize: 64,
            fontWeight: 700,
            marginTop: 20,
          }}
        >
          {title}
        </h1>
      </div>
    ),
    { ...size },
  );
}
