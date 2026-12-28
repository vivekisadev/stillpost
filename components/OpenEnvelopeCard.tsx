"use client";

import React from "react";
import { PAPER_COLORS, PaperColor, StampId } from "@/lib/constants";
import { Stamp } from "./Stamp";
import { Postmark } from "./Postmark";

interface OpenEnvelopeCardProps {
  paper?: PaperColor;
  stamp?: StampId;
  message: string;
  why?: string | null;
  signature?: string | null;
  dateLabel?: string;
  onClick?: () => void;
  className?: string;
}

function BotanicalCorner({ stamp }: { stamp: StampId }) {
  const accent =
    stamp === "diya"
      ? "#C94A38"
      : stamp === "boat"
      ? "#7D9FB3"
      : "#D97B29";

  return (
    <svg
      viewBox="0 0 64 56"
      className="w-14 h-12 pointer-events-none select-none opacity-85"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 12C18 14 28 20 38 30M16 15C14 23 16 30 22 36"
        stroke="#586E4B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse
        cx="25"
        cy="17"
        rx="5"
        ry="2.4"
        transform="rotate(20 25 17)"
        fill="#6C825E"
      />
      <ellipse
        cx="13"
        cy="24"
        rx="4.5"
        ry="2.2"
        transform="rotate(-35 13 24)"
        fill="#7A916B"
      />
      <ellipse
        cx="33"
        cy="26"
        rx="4"
        ry="2"
        transform="rotate(40 33 26)"
        fill="#6C825E"
      />
      <circle cx="19" cy="14" r="4.2" fill={accent} />
      <circle cx="29" cy="23" r="3.6" fill={accent} fillOpacity="0.88" />
    </svg>
  );
}

export function OpenEnvelopeCard({
  paper = "sky",
  stamp = "marigold",
  message,
  why,
  signature,
  dateLabel = "31 DEC",
  onClick,
  className = "",
}: OpenEnvelopeCardProps) {
  const palette = PAPER_COLORS[paper] ?? PAPER_COLORS.sky;
  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`group relative w-full pt-5 text-left ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Back open top flap */}
      <svg
        viewBox="0 0 320 68"
        preserveAspectRatio="none"
        className="w-[92%] mx-auto block h-11 pointer-events-none"
      >
        <path
          d="M0 68 L160 4 L320 68 Z"
          fill={palette.flap}
          stroke={palette.border}
          strokeWidth="1.2"
        />
      </svg>

      {/* Cream deckle-style letter card rising from the pocket */}
      <div className="relative z-10 mx-auto w-[86%] -mt-6 mb-10 bg-[#FBF8F1] border border-[#23201C]/12 rounded-[3px] px-5 pt-4 pb-12 shadow-[0_6px_18px_rgba(35,32,28,0.12)] transition-transform duration-300 group-hover:-translate-y-1">
        {/* Top row: Botanical corner + Stamp/Postmark */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <BotanicalCorner stamp={stamp} />
          <div className="flex items-end shrink-0">
            <Postmark
              dateLabel={dateLabel}
              className="relative z-20 -mr-7 mb-0.5"
            />
            <Stamp stamp={stamp} size="sm" className="relative z-10" />
          </div>
        </div>

        {/* Centered italic serif quote */}
        <p className="font-letter text-[20px] leading-[1.42] text-[#23201C] text-center px-1 whitespace-pre-wrap break-words">
          {message}
        </p>

        {why && why.trim().length > 0 && (
          <p className="mt-2.5 text-xs text-[#6C655D] text-center italic line-clamp-2">
            “{why}”
          </p>
        )}

        {signature && signature.trim().length > 0 && (
          <p className="mt-2 text-xs text-[#731920] text-center font-medium">
            — {signature}
          </p>
        )}
      </div>

      {/* Front pastel envelope pocket overlapping the bottom of the card */}
      <div
        style={{
          backgroundColor: palette.hex,
          borderColor: palette.border,
        }}
        className="cotton-paper relative z-20 -mt-20 w-full h-28 rounded-b-[4px] border overflow-hidden"
      >
        <svg
          viewBox="0 0 320 112"
          preserveAspectRatio="none"
          className="w-full h-full pointer-events-none"
        >
          {/* Side pocket flaps */}
          <path
            d="M0 0 L132 76 L0 112 Z"
            fill={palette.pocket}
            stroke={palette.border}
            strokeWidth="1"
          />
          <path
            d="M320 0 L188 76 L320 112 Z"
            fill={palette.pocket}
            stroke={palette.border}
            strokeWidth="1"
          />
          {/* Bottom front fold */}
          <path
            d="M0 112 L145 48 Q160 40 175 48 L320 112 Z"
            fill={palette.hex}
            stroke={palette.border}
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </Wrapper>
  );
}
