import React from "react";

interface PostmarkProps {
  dateLabel?: string;
  className?: string;
}

export function Postmark({ dateLabel = "31 DEC", className = "" }: PostmarkProps) {
  return (
    <svg
      viewBox="0 0 86 44"
      className={`w-[66px] h-[34px] pointer-events-none select-none opacity-65 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Circular postmark */}
      <circle cx="22" cy="22" r="18" stroke="#23201C" strokeWidth="1" />
      <circle
        cx="22"
        cy="22"
        r="13.5"
        stroke="#23201C"
        strokeWidth="0.7"
        strokeDasharray="1.8 1.4"
      />
      <text
        x="22"
        y="20"
        textAnchor="middle"
        fill="#23201C"
        fontSize="4.5"
        fontWeight="600"
        letterSpacing="0.5"
      >
        STILLPOST
      </text>
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fill="#23201C"
        fontSize="4.8"
        fontWeight="600"
      >
        {dateLabel}
      </text>

      {/* 4 wavy cancellation lines */}
      <path
        d="M38 12C45 9 50 15 57 12C64 9 69 15 76 12C80 10 83 12 85 13"
        stroke="#23201C"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M39 18C46 15 51 21 58 18C65 15 70 21 77 18C81 16 83 18 85 19"
        stroke="#23201C"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M39 24C46 21 51 27 58 24C65 21 70 27 77 24C81 22 83 24 85 25"
        stroke="#23201C"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M38 30C45 27 50 33 57 30C64 27 69 33 76 30C80 28 83 30 85 31"
        stroke="#23201C"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </svg>
  );
}
