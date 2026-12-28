import Link from "next/link";
import React from "react";
import { NavMyBoxesLink } from "./NavMyBoxesLink";

interface NavProps {
  rightAction?: React.ReactNode;
}

export function Nav({ rightAction }: NavProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F3EA]/90 backdrop-blur-md border-b border-[#731920]/15">
      <nav className="mx-auto w-full max-w-[960px] flex items-center justify-between px-5 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-[#731920] hover:opacity-85 transition-opacity"
        >
          <span className="font-headline italic text-[22px] leading-none">
            Stillpost
          </span>
          {/* Paper-plane icon */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="#731920"
            aria-hidden="true"
          >
            <path d="M22.9 1.6a1.4 1.4 0 0 0-1.5-.25L1.9 9.55a1.4 1.4 0 0 0 .06 2.6l5.4 2.05 9.8-8.1c.35-.28.82.18.54.54l-7.95 9.95 4.4 5.95a1.4 1.4 0 0 0 2.42-.3l6.58-19.2a1.4 1.4 0 0 0-.25-1.44Z" />
            <path d="M7.6 15.8v4.6a1.1 1.1 0 0 0 1.95.7l2.2-2.65-4.15-2.65Z" />
          </svg>
        </Link>

        {rightAction ? (
          <div>{rightAction}</div>
        ) : (
          <div className="flex items-center gap-3">
            <NavMyBoxesLink />
            <Link
              href="/create"
              className="text-xs sm:text-sm font-medium text-[#23201C]/80 hover:text-[#731920] transition-colors"
            >
              Open a box
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
