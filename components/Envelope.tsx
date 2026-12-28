"use client";

import React, { useEffect, useRef } from "react";
import { PaperColor, StampId } from "@/lib/constants";

const PAPER_TO_COVER: Record<PaperColor, number> = {
  sky: 0,
  cream: 1,
  rose: 2,
  sage: 3,
};

interface EnvelopeProps {
  paper?: PaperColor;
  stamp?: StampId;
  tilt?: number;
  dateLabel?: string;
  categoryLabel?: string;
  recipientLine?: string;
  subtitle?: string;
  sealed?: boolean;
  opened?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Envelope({
  paper = "sky",
  tilt = -1.5,
  categoryLabel,
  subtitle,
  onClick,
  className = "",
}: EnvelopeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coverIdx = PAPER_TO_COVER[paper] ?? 0;

  useEffect(() => {
    let cancelled = false;
    const draw = () => {
      if (cancelled || !window.paintCover || !canvasRef.current) return false;
      window.paintCover(canvasRef.current, coverIdx);
      return true;
    };
    if (!draw()) {
      const t = setInterval(() => {
        if (draw()) clearInterval(t);
      }, 120);
      return () => {
        cancelled = true;
        clearInterval(t);
      };
    }
    return () => {
      cancelled = true;
    };
  }, [coverIdx]);

  const Tag = onClick ? "button" : "div";

  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`group relative flex flex-col items-center text-left transition-transform duration-300 ${
        onClick ? "cursor-pointer hover:-translate-y-1 active:scale-[0.99]" : ""
      } ${className}`}
    >
      <div
        style={{ transform: `rotate(${tilt}deg)` }}
        className="relative w-full transition-transform duration-300 group-hover:-rotate-2 group-hover:-translate-y-1"
      >
        <canvas
          ref={canvasRef}
          width={480}
          height={395}
          className="w-full h-auto block"
        />
        {categoryLabel && (
          <span className="absolute bottom-3 left-3 rounded-full bg-[#FBF8F1]/92 border border-[#731920]/25 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.04em] text-[#731920] shadow-xs">
            {categoryLabel}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="text-[10px] tracking-[0.06em] text-[#6C655D] mt-1">
          {subtitle}
        </p>
      )}
    </Tag>
  );
}
