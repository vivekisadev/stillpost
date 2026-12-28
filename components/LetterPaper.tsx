import React from "react";
import {
  CARD_TYPES,
  CardTypeId,
  PAPER_COLORS,
  PaperColor,
  StampId,
} from "@/lib/constants";
import { Stamp } from "./Stamp";
import { Postmark } from "./Postmark";

interface LetterPaperProps {
  paper?: PaperColor;
  type: CardTypeId;
  message: string;
  why?: string | null;
  signature?: string | null;
  stamp: StampId;
  dateLabel?: string;
  className?: string;
}

export function LetterPaper({
  paper = "sky",
  type,
  message,
  why,
  signature,
  stamp,
  dateLabel = "31 DEC",
  className = "",
}: LetterPaperProps) {
  const palette = PAPER_COLORS[paper] ?? PAPER_COLORS.sky;
  const cardType = CARD_TYPES.find((c) => c.id === type) ?? CARD_TYPES[0];

  return (
    <article
      style={{ borderColor: palette.border }}
      className={`cotton-paper rounded-[6px] border bg-[#FBF8F1] p-6 sm:p-8 text-[#23201C] ${className}`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#23201C]/12 pb-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#731920] font-semibold">
            {cardType.label}
          </span>
          <p className="font-headline italic text-lg text-[#23201C]/75 mt-0.5">
            {cardType.opening}
          </p>
        </div>
        <div className="flex items-end shrink-0">
          <Postmark dateLabel={dateLabel} className="relative z-20 -mr-7 mb-0.5" />
          <Stamp stamp={stamp} size="sm" className="relative z-10" />
        </div>
      </div>

      <div className="py-6">
        <p className="font-letter text-[23px] leading-[1.5] text-[#23201C] whitespace-pre-wrap break-words text-center">
          {message}
        </p>
      </div>

      {why && why.trim().length > 0 && (
        <div className="mt-2 pt-4 border-t border-dashed border-[#23201C]/18">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6C655D] mb-1">
            {cardType.followUp}
          </p>
          <p className="font-headline italic text-[17px] leading-[1.45] text-[#23201C]/90 whitespace-pre-wrap break-words">
            {why}
          </p>
        </div>
      )}

      <div className="mt-6 pt-3 flex items-center justify-between text-[#6C655D]">
        <span className="text-[11px] uppercase tracking-[0.14em]">
          Stillpost • Postmark
        </span>
        <p className="font-letter text-[20px] text-[#731920]">
          — {signature?.trim() ? signature : "A friend"}
        </p>
      </div>
    </article>
  );
}
