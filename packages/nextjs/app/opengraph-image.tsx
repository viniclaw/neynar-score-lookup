import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const runtime = "nodejs";
export const alt = "Neynar Score Lookup";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  // Try to read the cover.png file
  try {
    const publicDir = join(process.cwd(), "public");
    const coverPath = join(publicDir, "cover.png");
    const coverBuffer = await readFile(coverPath);

    return new Response(coverBuffer, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    // If cover.png doesn't exist, generate a simple OG image
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
            color: "white",
            padding: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "64px",
              fontWeight: "bold",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            Neynar Score Lookup
          </h1>
          <p
            style={{
              fontSize: "32px",
              opacity: 0.9,
              textAlign: "center",
            }}
          >
            Check trust scores for any Farcaster user
          </p>
          <p
            style={{
              fontSize: "24px",
              marginTop: "40px",
              opacity: 0.7,
            }}
          >
            created with @viniapp
          </p>
        </div>
      ),
      {
        ...size,
      },
    );
  }
}
