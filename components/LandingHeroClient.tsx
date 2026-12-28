"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const PAINTS = [
  { name: "Sky", hex: "#aac4d7" },
  { name: "Butter", hex: "#f3d9a2" },
  { name: "Rose", hex: "#eebaaa" },
  { name: "Sage", hex: "#bdc8ac" },
];

export function LandingHeroClient() {
  const router = useRouter();
  const [color, setColor] = useState(0);
  const leftRef = useRef<HTMLCanvasElement>(null);
  const rightRef = useRef<HTMLCanvasElement>(null);
  const midRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    const renderFan = () => {
      if (cancelled || !window.paintCover) return false;
      const canvases = [leftRef.current, rightRef.current, midRef.current];
      const order = [(color + 1) % 4, (color + 2) % 4, color];
      canvases.forEach((c, idx) => {
        if (c) window.paintCover?.(c, order[idx]);
      });
      return true;
    };

    if (!renderFan()) {
      const interval = setInterval(() => {
        if (renderFan()) clearInterval(interval);
      }, 120);
      return () => {
        cancelled = true;
        clearInterval(interval);
      };
    }
    return () => {
      cancelled = true;
    };
  }, [color]);

  function handlePick(i: number) {
    setColor(i);
    const mid = midRef.current;
    if (
      mid &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      mid.animate(
        [
          { translate: "0 0" },
          { translate: "0 -7%", rotate: "-4deg" },
          { translate: "0 0" },
        ],
        { duration: 430, easing: "ease-out" }
      );
    }
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* Paper-plane flight trail + stars */}
      <svg
        className="absolute -top-6 left-0 w-full pointer-events-none -z-10"
        viewBox="0 0 600 320"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="trail-dash"
          d="M-12 258Q135 170 80 119C28 72 21 190 135 107S355 140 506 30"
          stroke="#93614b"
          strokeWidth="1.5"
        />
        <path
          d="M503 28l29 -20 -9 28 -6 -10 -9 4 5 -8Z"
          fill="#933546"
        />
        <path d="M514 24l16 -14" stroke="#fff9ed" strokeWidth="1.5" />
        <path
          fill="#ac7947"
          d="M84 49q1 14 12 16 -11 1 -12 16 -2 -15 -12 -16 10 -2 12 -16M110 39q1 8 7 10 -6 1 -7 10 -1 -9 -7 -10 6 -2 7 -10M551 246q2 16 14 18 -12 2 -14 18 -2 -16 -14 -18 12 -2 14 -18"
        />
      </svg>

      {/* 3-Envelope Fan */}
      <button
        type="button"
        onClick={() => router.push("/create")}
        aria-label="Open your letterbox"
        className="fan-stage relative w-full aspect-[1.56] cursor-pointer"
      >
        <canvas
          ref={leftRef}
          width={720}
          height={593}
          className="fan-mail fan-left"
        />
        <canvas
          ref={rightRef}
          width={720}
          height={593}
          className="fan-mail fan-right"
        />
        <canvas
          ref={midRef}
          width={720}
          height={593}
          className="fan-mail fan-middle"
        />
        <span className="fan-seal" aria-hidden="true">
          <svg
            width="48%"
            height="48%"
            viewBox="0 0 24 24"
            fill="#a33738"
            style={{ filter: "drop-shadow(0 1px 0 #fc9789)" }}
          >
            <path d="M22.9 1.6a1.4 1.4 0 0 0-1.5-.25L1.9 9.55a1.4 1.4 0 0 0 .06 2.6l5.4 2.05 9.8-8.1c.35-.28.82.18.54.54l-7.95 9.95 4.4 5.95a1.4 1.4 0 0 0 2.42-.3l6.58-19.2a1.4 1.4 0 0 0-.25-1.44Z" />
            <path d="M7.6 15.8v4.6a1.1 1.1 0 0 0 1.95.7l2.2-2.65-4.15-2.65Z" />
          </svg>
        </span>
      </button>

      {/* Pick an envelope swatch selector */}
      <div className="flex items-center justify-center gap-2 text-[#734836] font-hand text-[22px] mt-1">
        <span>Pick an envelope</span>
        <div className="flex items-center" role="group" aria-label="Choose stationery">
          {PAINTS.map((p, i) => {
            const active = color === i;
            return (
              <button
                key={p.name}
                type="button"
                title={p.name}
                aria-label={`${p.name} envelope`}
                aria-pressed={active}
                onClick={() => handlePick(i)}
                className="w-10 h-10 grid place-items-center"
              >
                <span
                  className={`w-6 h-6 rounded-full border border-[#603b25]/20 transition-all ${
                    active ? "ring-1 ring-[#651723] ring-offset-4 ring-offset-[#F7F3EA]" : ""
                  }`}
                  style={{ backgroundColor: p.hex }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
