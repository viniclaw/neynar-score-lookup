import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface NeynarAuthorResponse {
  author: {
    fid: number;
    username: string;
    display_name: string;
    pfp_url: string;
    score: number;
    follower_count: number;
    following_count: number;
    verified_addresses?: {
      eth_addresses?: string[];
      primary?: { eth_address?: string };
    };
    profile?: {
      bio?: { text?: string };
    };
  };
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const identifier = searchParams.get("identifier");

    if (!identifier || identifier.trim().length === 0) {
      return NextResponse.json({ error: "Username or FID is required" }, { status: 400 });
    }

    const trimmedIdentifier = identifier.trim();

    // Fetch from Neynar public API (no API key needed)
    const response = await fetch(
      `https://dev.neynar.com/api/neynar/author?identifier=${encodeURIComponent(trimmedIdentifier)}`,
      { next: { revalidate: 300 } }, // Cache 5 minutes
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }
      return NextResponse.json({ error: "Failed to fetch user data" }, { status: 500 });
    }

    const data: NeynarAuthorResponse = await response.json();
    const { author } = data;

    // Determine score tier for color coding
    const score = author.score ?? 0;
    let tier: "very-low" | "low" | "medium" | "high" | "very-high";
    if (score >= 0.9) tier = "very-high";
    else if (score >= 0.7) tier = "high";
    else if (score >= 0.5) tier = "medium";
    else if (score >= 0.3) tier = "low";
    else tier = "very-low";

    return NextResponse.json({
      fid: author.fid,
      username: author.username,
      displayName: author.display_name,
      pfpUrl: author.pfp_url,
      score: author.score,
      scoreTier: tier,
      followerCount: author.follower_count,
      followingCount: author.following_count,
      bio: author.profile?.bio?.text ?? null,
      primaryAddress: author.verified_addresses?.primary?.eth_address ?? null,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
