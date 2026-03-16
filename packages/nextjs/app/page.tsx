"use client";

import { useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useMiniapp } from "~~/components/MiniappProvider";

interface UserScore {
  fid: number;
  username: string;
  displayName: string;
  pfpUrl: string;
  score: number;
  scoreTier: "very-low" | "low" | "medium" | "high" | "very-high";
  followerCount: number;
  followingCount: number;
  bio: string | null;
  primaryAddress: string | null;
}

const TIER_COLORS = {
  "very-low": "bg-red-500",
  low: "bg-orange-500",
  medium: "bg-yellow-500",
  high: "bg-emerald-500",
  "very-high": "bg-blue-500",
};

const TIER_LABELS = {
  "very-low": "Very Low",
  low: "Low",
  medium: "Medium",
  high: "High",
  "very-high": "Very High",
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<UserScore | null>(null);
  const { composeCast } = useMiniapp();

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setUser(null);

    try {
      const response = await fetch(`/api/neynar-score?identifier=${encodeURIComponent(query.trim())}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("User not found");
        }
        throw new Error("Failed to fetch score");
      }

      const data: UserScore = await response.json();
      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    if (!user) return;

    const shareText = `${user.displayName} (@${user.username}) has a Neynar score of ${(user.score * 100).toFixed(0)}% — ${TIER_LABELS[user.scoreTier]} trust level\n\nCheck any Farcaster user&apos;s score`;

    composeCast?.({
      text: shareText,
      embeds: [window.location.origin],
    });
  };

  return (
    <main className="flex flex-col min-h-screen bg-base-100 pb-24">
      {/* Header */}
      <div className="px-4 py-6 border-b border-base-200">
        <h1 className="text-2xl font-bold text-center">Neynar Score Lookup</h1>
        <p className="text-center text-base-content/60 mt-1 text-sm">Check trust scores for any Farcaster user</p>
      </div>

      {/* Search Section */}
      <div className="px-4 py-6">
        <form onSubmit={handleSearch} className="relative">
          <div className="relative flex items-center">
            <MagnifyingGlassIcon className="absolute left-4 w-5 h-5 text-base-content/40" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Enter username or FID..."
              className="input input-bordered w-full pl-12 pr-4 py-3 text-base rounded-2xl"
              disabled={loading}
            />
          </div>
          <button type="submit" disabled={loading || !query.trim()} className="btn btn-primary w-full mt-3 rounded-xl">
            {loading ? <span className="loading loading-spinner loading-sm" /> : "Lookup Score"}
          </button>
        </form>

        {/* Error */}
        {error && (
          <div className="alert alert-error mt-4 rounded-xl">
            <span>{error}</span>
          </div>
        )}

        {/* User Result Card */}
        {user && (
          <div className="mt-6 bg-base-200 rounded-2xl p-5">
            {/* Profile Header */}
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.pfpUrl}
                alt={user.displayName}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-primary"
              />
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold truncate">{user.displayName}</h2>
                <p className="text-base-content/60">@{user.username}</p>
                <p className="text-xs text-base-content/40 mt-0.5">FID: {user.fid}</p>
              </div>
            </div>

            {/* Bio */}
            {user.bio && <p className="mt-4 text-sm text-base-content/70 line-clamp-2">{user.bio}</p>}

            {/* Score Section */}
            <div className="mt-5 bg-base-100 rounded-xl p-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-base-content/50 uppercase tracking-wide">Neynar Score</p>
                  <p className="text-3xl font-bold mt-1">{(user.score * 100).toFixed(0)}%</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium text-white ${TIER_COLORS[user.scoreTier]}`}
                >
                  {TIER_LABELS[user.scoreTier]}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mt-3 h-3 bg-base-300 rounded-full overflow-hidden">
                <div
                  className={`h-full ${TIER_COLORS[user.scoreTier]} transition-all duration-500`}
                  style={{ width: `${user.score * 100}%` }}
                />
              </div>

              {/* Score Legend */}
              <div className="flex justify-between mt-2 text-xs text-base-content/40">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-base-100 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">{user.followerCount.toLocaleString()}</p>
                <p className="text-xs text-base-content/50">Followers</p>
              </div>
              <div className="bg-base-100 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">{user.followingCount.toLocaleString()}</p>
                <p className="text-xs text-base-content/50">Following</p>
              </div>
            </div>

            {/* Share Button */}
            <button onClick={handleShare} className="btn btn-outline w-full mt-4 rounded-xl">
              Share Result
            </button>
          </div>
        )}

        {/* Empty State */}
        {!user && !error && !loading && (
          <div className="mt-8 text-center text-base-content/40">
            <div className="w-20 h-20 mx-auto bg-base-200 rounded-full flex items-center justify-center mb-4">
              <MagnifyingGlassIcon className="w-10 h-10" />
            </div>
            <p className="text-sm">Search for any Farcaster user</p>
            <p className="text-xs mt-1">Try: nikolaii.eth, dwr.eth, or any FID</p>
          </div>
        )}
      </div>
    </main>
  );
}
