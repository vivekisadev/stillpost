"use client";

import React, { useState } from "react";
import { ALL_SUGGESTION_LINES, SUGGESTIONS } from "@/lib/suggestions";

interface SuggestionTrayProps {
  onPick: (line: string) => void;
}

export function SuggestionTray({ onPick }: SuggestionTrayProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [offset, setOffset] = useState(0);

  const pool =
    selectedCategory === "All"
      ? ALL_SUGGESTION_LINES
      : (
          SUGGESTIONS.find((g) => g.category === selectedCategory)?.lines ?? []
        ).map((line) => ({ category: selectedCategory, line }));

  const visible: { category: string; line: string }[] = [];
  if (pool.length > 0) {
    for (let i = 0; i < Math.min(3, pool.length); i++) {
      visible.push(pool[(offset + i) % pool.length]);
    }
  }

  return (
    <div className="glass p-3.5 text-[#23201C]">
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {["All", ...SUGGESTIONS.map((s) => s.category)].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setOffset(0);
                }}
                className={`px-2.5 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#731920] text-[#FBF8F1] font-medium"
                    : "bg-[#23201C]/6 text-[#23201C]/75 hover:bg-[#23201C]/12"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() =>
            setOffset((prev) => (prev + 3) % Math.max(1, pool.length))
          }
          className="shrink-0 text-xs font-medium text-[#731920] hover:opacity-80 px-2.5 py-1 rounded-lg border border-[#731920]/25"
        >
          More
        </button>
      </div>

      <div className="space-y-1.5">
        {visible.map((item) => (
          <button
            key={item.line}
            type="button"
            onClick={() => onPick(item.line)}
            className="w-full text-left text-xs sm:text-sm text-[#23201C]/90 bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#23201C]/10 rounded-xl px-3 py-2 transition-colors leading-snug"
          >
            “{item.line}”
          </button>
        ))}
      </div>
    </div>
  );
}
