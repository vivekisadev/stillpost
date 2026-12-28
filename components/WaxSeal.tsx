import React from "react";

interface WaxSealProps {
  cracked?: boolean;
  size?: number;
  className?: string;
}

export function WaxSeal({
  cracked = false,
  size = 56,
  className = "",
}: WaxSealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`drop-shadow-[0_4px_8px_rgba(0,0,0,0.38)] select-none ${className}`}
      aria-hidden="true"
    >
      {/* Organic wax outer rim */}
      <path
        d="M32 4C37.5 3.6 42.4 6.2 46.8 8.6C51.4 11.1 56.2 14.2 58 19.3C59.8 24.4 58.2 29.8 58.5 35.1C58.8 40.6 58.5 46.4 54.6 50.4C50.7 54.4 44.8 55.6 39.4 57.5C34 59.4 28.4 60.2 23.2 57.8C18 55.4 13.4 51.8 10.1 47C6.8 42.2 4.6 36.4 5.4 30.6C6.2 24.8 7.5 18.8 11.5 14.3C15.5 9.8 21.4 7.4 26.8 5.4C28.5 4.8 30.2 4.1 32 4Z"
        fill="#9E2B25"
      />
      {/* Subtle top-left highlight */}
      <path
        d="M17 17C22 12 31 10 39 12"
        stroke="#C55B54"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      {/* Inner pressed ring */}
      <circle
        cx="32"
        cy="32"
        r="19"
        fill="#88221D"
        stroke="#701814"
        strokeWidth="1.5"
      />
      <circle
        cx="32"
        cy="32"
        r="15.5"
        stroke="#B8443E"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Embossed star / postmark motif */}
      <path
        d="M32 21L34.5 28.5L42 31L34.5 33.5L32 41L29.5 33.5L22 31L29.5 28.5L32 21Z"
        fill="#B63D36"
        stroke="#6B1612"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Crack line when opened */}
      {cracked && (
        <path
          d="M22 11L29 24L25 34L36 44L33 56"
          stroke="#141A2E"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
