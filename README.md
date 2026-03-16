# Neynar Score Lookup

A simple miniapp to check Neynar trust/reputation scores for any Farcaster user.

## Features

- Search by username or FID
- View Neynar score (0-100%) with visual progress bar
- See user profile (PFP, display name, bio)
- Follower/following counts
- Color-coded trust tiers (Very Low → Very High)
- Share results via Farcaster composeCast

## Tech Stack

- Next.js 15 + React 19
- TypeScript
- Tailwind CSS + DaisyUI
- Scaffold-ETH 2 + MiniApp Extension
- Neynar API (public endpoint)

## Project Structure

```
app/
├── page.tsx              # Main UI - search & score display
├── api/neynar-score/     # API route for Neynar lookups
├── layout.tsx            # Root layout with metadata
└── opengraph-image.tsx   # OG image for social sharing
components/
├── Footer.tsx            # Floating bottom nav with share
└── MiniappProvider.tsx   # Farcaster SDK context
```

## Environment Variables

```env
NEXT_PUBLIC_APP_NAME='Neynar Score Lookup'
NEXT_PUBLIC_APP_SUBTITLE="Check trust scores for any Farcaster user"
NEXT_PUBLIC_APP_DESCRIPTION="A simple tool to lookup Neynar trust scores"
NEXT_PUBLIC_APP_PRIMARY_CATEGORY=utility
NEXT_PUBLIC_SPLASH_BACKGROUND_COLOR="#0f172a"
```

## API

### GET /api/neynar-score?identifier={username_or_fid}

Returns user data with Neynar score:

```json
{
  "fid": 366713,
  "username": "nikolaii.eth",
  "displayName": "nikolaii.eth 🚀",
  "pfpUrl": "https://...",
  "score": 0.87,
  "scoreTier": "high",
  "followerCount": 65101,
  "followingCount": 1234,
  "bio": "Building cool stuff",
  "primaryAddress": "0x..."
}
```

## Score Tiers

| Range | Tier | Color |
|-------|------|-------|
| 0.9-1.0 | Very High | Blue |
| 0.7-0.9 | High | Emerald |
| 0.5-0.7 | Medium | Yellow |
| 0.3-0.5 | Low | Orange |
| 0.0-0.3 | Very Low | Red |

## Design

Mobile-first design optimized for Farcaster miniapp frame (~375px width):
- Blue/purple color scheme for trust/tech feel
- Large touch targets (48px minimum)
- Floating bottom navigation
- Dark/light mode support

## Attribution

Built with @viniapp
