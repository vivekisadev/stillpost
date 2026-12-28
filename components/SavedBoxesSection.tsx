"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  getSavedBoxes,
  removeSavedBox,
  SAVED_BOXES_EVENT,
  SavedBoxEntry,
} from "@/lib/saved-boxes";
import { OwnerBoxResponse } from "@/lib/db";
import { Countdown } from "./Countdown";

interface BoxWithStats {
  entry: SavedBoxEntry;
  stats: OwnerBoxResponse | null;
}

export function SavedBoxesSection() {
  const [items, setItems] = useState<BoxWithStats[]>([]);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      const saved = getSavedBoxes();
      if (saved.length === 0) {
        if (active) setItems([]);
        return;
      }

      const results = await Promise.all(
        saved.map(async (entry) => {
          try {
            const res = await fetch(
              `/api/open/${encodeURIComponent(entry.privateKey)}`,
              { cache: "no-store" }
            );
            if (res.status === 404) {
              removeSavedBox(entry.privateKey);
              return null;
            }
            if (!res.ok) return { entry, stats: null };
            const stats = (await res.json()) as OwnerBoxResponse;
            return { entry, stats };
          } catch {
            return { entry, stats: null };
          }
        })
      );

      if (active) {
        setItems(results.filter((r): r is BoxWithStats => r !== null));
      }
    }

    load();
    window.addEventListener(SAVED_BOXES_EVENT, load);
    return () => {
      active = false;
      window.removeEventListener(SAVED_BOXES_EVENT, load);
    };
  }, []);

  if (items.length === 0) return null;

  function copyPublic(slug: string) {
    const url = `${window.location.origin}/u/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 1800);
  }

  return (
    <section
      id="my-letterboxes"
      className="rounded-3xl border border-[#23201C]/12 bg-[#FBF8F1]/90 p-5 sm:p-8 shadow-[0_14px_34px_rgba(86,57,36,0.08)] space-y-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[2px] text-[#946841]">
            Saved on this browser
          </p>
          <h2 className="font-headline italic text-2xl sm:text-3xl text-[#731920]">
            Your letterbox dashboard
          </h2>
        </div>
        <p className="text-xs text-[#6C655D]">
          Your private admin links stay saved here so you can check arrivals anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map(({ entry, stats }) => {
          const locked = stats ? stats.locked : true;
          const total = stats ? stats.count : null;
          const unopened =
            stats && !stats.locked
              ? stats.letters.filter((l) => !l.opened_at).length
              : null;

          return (
            <div
              key={entry.privateKey}
              className="rounded-2xl border border-[#23201C]/12 bg-[#F7F3EA] p-4 sm:p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-headline italic text-xl text-[#351e1c]">
                      For {stats?.box.name ?? entry.name}
                    </h3>
                    {stats?.box.prompt && (
                      <p className="text-xs text-[#6C655D] line-clamp-1">
                        “{stats.box.prompt}”
                      </p>
                    )}
                  </div>

                  <span
                    className={`shrink-0 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      locked
                        ? "bg-[#FBF8F1] border border-[#731920]/20 text-[#731920]"
                        : "bg-[#8A9A83]/20 border border-[#8A9A83]/40 text-[#33462c]"
                    }`}
                  >
                    {locked ? (
                      <Countdown
                        unlockAt={stats?.box.unlock_at ?? entry.unlockAt}
                      />
                    ) : (
                      "Unlocked"
                    )}
                  </span>
                </div>

                {/* Live statistics row */}
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                  <div className="rounded-xl bg-[#FBF8F1] border border-[#23201C]/10 px-3 py-1.5">
                    <span className="font-semibold text-[#731920]">
                      {total === null ? "..." : total}
                    </span>{" "}
                    <span className="text-[#6C655D]">
                      {total === 1 ? "letter" : "letters"}
                    </span>
                  </div>
                  {unopened !== null && (
                    <div className="rounded-xl bg-[#FBF8F1] border border-[#23201C]/10 px-3 py-1.5">
                      <span className="font-semibold text-[#731920]">
                        {unopened}
                      </span>{" "}
                      <span className="text-[#6C655D]">unopened</span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => copyPublic(entry.slug)}
                    className="rounded-xl bg-[#FBF8F1] border border-[#23201C]/10 px-3 py-1.5 text-[#6C655D] hover:text-[#731920] transition-colors"
                  >
                    {copiedSlug === entry.slug
                      ? "Copied link!"
                      : `/u/${entry.slug}`}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#23201C]/10">
                <Link
                  href={`/open/${entry.privateKey}`}
                  className="inline-flex items-center justify-center rounded-full bg-[#731920] hover:bg-[#5D1218] text-[#FBF8F1] text-xs font-medium px-4 py-2 transition-colors"
                >
                  Open inbox
                </Link>
                <button
                  type="button"
                  onClick={() => removeSavedBox(entry.privateKey)}
                  className="text-[11px] text-[#6C655D] hover:text-[#731920]"
                >
                  Remove from device
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
