"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { HomeIcon, MoonIcon, ShareIcon, SunIcon } from "@heroicons/react/24/outline";
import { useMiniapp } from "~~/components/MiniappProvider";

export const Footer = () => {
  const { theme, setTheme } = useTheme();
  const { composeCast, context } = useMiniapp();
  const appUrl = process.env.NEXT_PUBLIC_URL || window.location.origin;
  const bottomInset = context?.client?.safeAreaInsets?.bottom ?? 8;

  const handleShare = () => {
    composeCast?.({
      text: "Check Neynar scores for any Farcaster user 🔍\n\ncreated with @viniapp",
      embeds: [appUrl],
    });
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-base-200 border-t border-base-300"
      style={{ paddingBottom: bottomInset }}
    >
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        <Link
          href="/"
          className="flex flex-col items-center gap-1 text-xs min-w-[56px] min-h-[48px] justify-center text-base-content/70 hover:text-primary"
        >
          <HomeIcon className="h-6 w-6" />
          <span>Home</span>
        </Link>

        <button
          onClick={handleShare}
          className="flex flex-col items-center gap-1 text-xs min-w-[56px] min-h-[48px] justify-center text-base-content/70 hover:text-primary"
        >
          <ShareIcon className="h-6 w-6" />
          <span>Share</span>
        </button>

        <button
          onClick={toggleTheme}
          className="flex flex-col items-center gap-1 text-xs min-w-[56px] min-h-[48px] justify-center text-base-content/70 hover:text-primary"
        >
          {theme === "dark" ? (
            <>
              <SunIcon className="h-6 w-6" />
              <span>Light</span>
            </>
          ) : (
            <>
              <MoonIcon className="h-6 w-6" />
              <span>Dark</span>
            </>
          )}
        </button>
      </div>
    </nav>
  );
};
