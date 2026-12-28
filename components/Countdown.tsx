"use client";

import React, { useEffect, useState } from "react";

interface CountdownProps {
  unlockAt: string;
  onUnlock?: () => void;
}

function getTimeLeft(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { diff, days, hours, minutes, seconds };
}

export function Countdown({ unlockAt, onUnlock }: CountdownProps) {
  const targetMs = new Date(unlockAt).getTime();
  const [left, setLeft] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    const update = () => {
      const next = getTimeLeft(targetMs);
      setLeft(next);
      return next;
    };
    const initial = update();
    if (initial.diff === 0) {
      onUnlock?.();
      return;
    }
    const timer = setInterval(() => {
      const next = update();
      if (next.diff === 0) {
        clearInterval(timer);
        onUnlock?.();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs, onUnlock]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#23201C]/80 tabular-nums">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="text-[#6C655D]"
        aria-hidden="true"
      >
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 1.5M9 3h6" strokeLinecap="round" />
      </svg>
      <span>
        {left ? (
          <>
            Closes in{" "}
            {left.days > 0 ? `${left.days}d ` : ""}
            {pad(left.hours)}:{pad(left.minutes)}:{pad(left.seconds)}
          </>
        ) : (
          "Closes at midnight"
        )}
      </span>
    </div>
  );
}
