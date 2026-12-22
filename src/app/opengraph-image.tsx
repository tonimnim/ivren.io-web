import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Emits og:image:alt — what a text-only LLM fetcher reads in place of the image.
export const alt =
  "Ivren, the interface engine for hospitals. See what breaks before you ship it.";

export default async function OgImage() {
  const logoData = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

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
          background: "#000000",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={64} height={64} alt="" />
        <div
          style={{
            marginTop: 40,
            fontSize: 108,
            fontWeight: 600,
            color: "#f5f5f5",
            letterSpacing: "-0.045em",
            lineHeight: 1,
            maxWidth: 1000,
          }}
        >
          See what breaks before you ship it.
        </div>
        <div style={{ marginTop: 28, fontSize: 32, color: "#a3a3a3" }}>
          Ivren, the interface engine for hospitals
        </div>
      </div>
    ),
    { ...size },
  );
}
