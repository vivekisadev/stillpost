"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CARD_TYPES, CardTypeId, PaperColor, StampId } from "@/lib/constants";
import type { PostmarkWriterElement } from "@/types/postmark";
import { PublicWallClient } from "./PublicWallClient";
import { SuggestionTray } from "./SuggestionTray";
import { Countdown } from "./Countdown";

const THEME_TO_STAMP: StampId[] = ["marigold", "chai", "diya", "boat"];
const PAPER_TO_THEME: Record<PaperColor, number> = {
  sky: 0,
  cream: 1,
  rose: 2,
  sage: 3,
};

interface WriteCardClientProps {
  slug: string;
  ownerName: string;
  prompt: string;
  paper: PaperColor;
  count: number;
  unlockAt: string;
}

export function WriteCardClient({
  slug,
  ownerName,
  prompt,
  paper,
  count,
  unlockAt,
}: WriteCardClientProps) {
  const writerRef = useRef<PostmarkWriterElement>(null);
  const [type, setType] = useState<CardTypeId>("thank_you");
  const [website, setWebsite] = useState(""); // honeypot
  const [sent, setSent] = useState(false);
  const [alreadySent, setAlreadySent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(`stillpost:sent:${slug}`) === "1") {
        setAlreadySent(true);
      }
    } catch {
      // ignore storage restrictions
    }
  }, [slug]);

  const stateRef = useRef({ type, website });
  useEffect(() => {
    stateRef.current = { type, website };
  }, [type, website]);

  useEffect(() => {
    const el = writerRef.current;
    if (!el) return;

    let mounted = true;
    const onSent = () => {
      if (mounted) {
        try {
          localStorage.setItem(`stillpost:sent:${slug}`, "1");
        } catch {
          // ignore
        }
        setSent(true);
      }
    };
    el.addEventListener("sent", onSent);

    customElements.whenDefined("postmark-writer").then(() => {
      if (!mounted || !writerRef.current) return;
      writerRef.current.onSend = async ({ text, signature, theme }) => {
        setError(null);
        const current = stateRef.current;
        const stamp = THEME_TO_STAMP[theme] ?? "marigold";
        const res = await fetch("/api/letters", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug,
            type: current.type,
            message: text.trim(),
            why: "",
            signature: signature.trim(),
            stamp,
            website: current.website,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          const msg = data.error ?? "Could not seal your note.";
          if (res.status === 409) {
            try {
              localStorage.setItem(`stillpost:sent:${slug}`, "1");
            } catch {
              // ignore
            }
            setAlreadySent(true);
          }
          setError(msg);
          throw new Error(msg);
        }
      };
    });

    return () => {
      mounted = false;
      el.removeEventListener("sent", onSent);
    };
  }, [slug]);

  function handlePickSuggestion(line: string) {
    const el = writerRef.current;
    if (!el?.paper) return;
    el.paper.value = line;
    el.paper.dispatchEvent(new Event("input", { bubbles: true }));
    el.paper.focus();
  }

  const unlockDateLabel = new Date(unlockAt).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="flex-1 mx-auto w-full max-w-[1120px] px-5 pt-6 pb-14">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.05fr] gap-8 items-start">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <h1 className="font-headline italic text-[32px] leading-tight text-[#731920]">
              Leave {ownerName} a note
            </h1>
            <p className="text-xs text-[#6C655D]">“{prompt}”</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-[#6C655D]">
              <Countdown unlockAt={unlockAt} />
              <span>•</span>
              <span>Opens {unlockDateLabel} IST</span>
            </div>
          </div>

          {/* Card Type Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CARD_TYPES.map((ct) => {
              const active = type === ct.id;
              return (
                <button
                  key={ct.id}
                  type="button"
                  onClick={() => setType(ct.id)}
                  className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap border transition-colors ${
                    active
                      ? "bg-[#731920] border-[#731920] text-[#FBF8F1] font-medium"
                      : "bg-[#FBF8F1] border-[#23201C]/15 text-[#23201C]/80 hover:border-[#731920]/40"
                  }`}
                >
                  {ct.label}
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Postmark Writer + Tab Draft */}
          {alreadySent && !sent ? (
            <div className="animate-letter-slide rounded-2xl border border-[#731920]/25 bg-[#FBF8F1] p-6 text-center space-y-3">
              <p className="font-headline italic text-2xl text-[#731920]">
                Your card for {ownerName} is already sealed.
              </p>
              <p className="text-xs text-[#6C655D]">
                One card per person keeps the letterbox special.
              </p>
              <div className="pt-1">
                <Link
                  href="/create"
                  className="inline-flex rounded-full bg-[#731920] hover:bg-[#5D1218] text-[#FBF8F1] text-xs font-medium py-2.5 px-6"
                >
                  Open your own letterbox
                </Link>
              </div>
            </div>
          ) : (
            <div className="w-full space-y-3">
              <postmark-writer
                id="writer"
                ref={writerRef}
                recipient={ownerName}
                theme={String(PAPER_TO_THEME[paper] ?? 0)}
              />
              <postmark-draft for="writer" link-id={slug} />
              {!sent && <SuggestionTray onPick={handlePickSuggestion} />}
            </div>
          )}

          {/* Hidden Honeypot */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {error && (
            <p className="text-sm text-[#731920] bg-[#E8C3BE]/45 border border-[#731920]/35 rounded-xl px-3.5 py-2.5 text-center">
              {error}
            </p>
          )}

          {sent && (
            <div className="animate-letter-slide rounded-2xl border border-[#731920]/25 bg-[#FBF8F1] p-5 text-center space-y-3">
              <p className="font-headline italic text-xl text-[#731920]">
                Delivered. Want a letterbox of your own?
              </p>
              <div className="flex items-center justify-center gap-3">
                <Link
                  href="/create"
                  className="rounded-full bg-[#731920] hover:bg-[#5D1218] text-[#FBF8F1] text-xs font-medium py-2.5 px-5"
                >
                  Open your letterbox
                </Link>
                <Link
                  href={`/u/${slug}`}
                  className="text-xs text-[#6C655D] hover:text-[#731920]"
                >
                  Back to box
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right Studio Aside: Sealed Wall + Prompt Ideas */}
        <aside className="pt-4 md:pt-2 md:pl-8 border-t md:border-t-0 md:border-l border-dashed border-[#c7ac94] space-y-5">
          <PublicWallClient count={count + (sent ? 1 : 0)} unlockAt={unlockAt} />
          <postmark-ideas />
        </aside>
      </div>
    </div>
  );
}
