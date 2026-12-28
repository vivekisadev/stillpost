"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { StampId } from "@/lib/constants";
import { OwnerBoxResponse } from "@/lib/db";
import { removeSavedBox, saveBoxToBrowser } from "@/lib/saved-boxes";
import type {
  PostmarkInboxElement,
  PostmarkWallElement,
} from "@/types/postmark";
import { Countdown } from "./Countdown";

const STAMP_TO_THEME: Record<StampId, number> = {
  marigold: 0,
  chai: 1,
  diya: 2,
  boat: 3,
  kite: 2,
  moon: 0,
};
interface OwnerBoxClientProps {
  privateKey: string;
  initialData: OwnerBoxResponse;
}

export function OwnerBoxClient({
  privateKey,
  initialData,
}: OwnerBoxClientProps) {
  const router = useRouter();
  const wallRef = useRef<PostmarkWallElement>(null);
  const inboxRef = useRef<PostmarkInboxElement>(null);
  const [data, setData] = useState<OwnerBoxResponse>(initialData);
  const [activeTab, setActiveTab] = useState<"inbox" | "studio">("inbox");
  const [copied, setCopied] = useState(false);
  const [deletingBox, setDeletingBox] = useState(false);

  useEffect(() => {
    saveBoxToBrowser({
      slug: data.box.slug,
      name: data.box.name,
      privateKey,
      unlockAt: data.box.unlock_at,
    });
  }, [data.box.slug, data.box.name, data.box.unlock_at, privateKey]);

  async function refreshBox() {
    const res = await fetch(`/api/open/${encodeURIComponent(privateKey)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const next = (await res.json()) as OwnerBoxResponse;
      setData(next);
    }
  }

  async function markOpenedByIndex(idx: number) {
    if (data.locked) return;
    const target = data.letters[idx];
    if (!target || target.opened_at) return;
    await fetch(`/api/letters/${target.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-dakghar-key": privateKey,
      },
    });
    setData((prev) => {
      if (prev.locked) return prev;
      return {
        ...prev,
        letters: prev.letters.map((l) =>
          l.id === target.id
            ? { ...l, opened_at: new Date().toISOString() }
            : l
        ),
      };
    });
  }

  useEffect(() => {
    if (!data.locked || data.letters.length === 0) return;
    let mounted = true;
    customElements.whenDefined("postmark-wall").then(() => {
      if (!mounted || !wallRef.current) return;
      wallRef.current.themes = data.letters.map(
        (l) => STAMP_TO_THEME[l.stamp] ?? 0
      );
      wallRef.current.count = data.letters.length;
    });
    return () => {
      mounted = false;
    };
  }, [data.locked, data.letters]);

  useEffect(() => {
    if (data.locked || data.letters.length === 0) return;
    const el = inboxRef.current;
    if (!el) return;

    let mounted = true;
    customElements.whenDefined("postmark-inbox").then(() => {
      if (!mounted || !inboxRef.current) return;
      inboxRef.current.letters = data.letters.map((l) => ({
        id: l.id,
        sender: l.signature?.trim() || "",
        text: l.why?.trim() ? `${l.message}\n\n“${l.why.trim()}”` : l.message,
        theme: STAMP_TO_THEME[l.stamp] ?? 0,
        opened: Boolean(l.opened_at),
      }));
    });

    const onLetterOpened = async (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (!id) return;
      await fetch(`/api/letters/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-dakghar-key": privateKey,
        },
      });
    };

    el.addEventListener("letter-opened", onLetterOpened);
    return () => {
      mounted = false;
      el.removeEventListener("letter-opened", onLetterOpened);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.locked, data.letters.length]);

  async function handleDeleteBox() {
    if (
      !window.confirm(
        "Delete this entire letterbox and all notes inside? This cannot be undone."
      )
    ) {
      return;
    }
    setDeletingBox(true);
    const res = await fetch(`/api/boxes/${encodeURIComponent(privateKey)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      removeSavedBox(privateKey);
      router.push("/");
    } else {
      setDeletingBox(false);
    }
  }

  const [publicOrigin, setPublicOrigin] = useState("");
  useEffect(() => {
    setPublicOrigin(window.location.origin);
  }, []);
  const publicUrl = `${publicOrigin}/u/${data.box.slug}`;

  function copyPublicLink() {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="flex-1 mx-auto w-full max-w-[1120px] px-5 pt-7 pb-16 space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-4">
            <h1 className="font-headline italic text-[36px] leading-none text-[#731920]">
              {data.locked ? `${data.count} sealed notes` : "For your eyes only"}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6C655D]">
              <span>Only you</span>
              <span>|</span>
              {data.locked ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FBF8F1] border border-[#731920]/20 px-3 py-1 text-[#731920] font-medium">
                  <Countdown unlockAt={data.box.unlock_at} onUnlock={refreshBox} />
                </span>
              ) : (
                <span>
                  Unlocked • {data.count}{" "}
                  {data.count === 1 ? "note" : "notes"}
                </span>
              )}
            </div>
          </div>
          <p className="text-xs text-[#6C655D]">
            For {data.box.name} • “{data.box.prompt}”
            {data.locked && (
              <>
                {" "}
                • Opens{" "}
                {new Date(data.box.unlock_at).toLocaleString("en-IN", {
                  day: "numeric",
                  month: "short",
                  hour: "numeric",
                  minute: "2-digit",
                  timeZone: "Asia/Kolkata",
                })}{" "}
                IST
              </>
            )}
          </p>
        </div>

        {/* Studio sliding pill tab switcher */}
        <div
          role="tablist"
          aria-label="Owner views"
          className="relative grid grid-cols-2 rounded-full p-0.5 sm:p-1 bg-[#eee5d7] w-[190px] sm:w-[214px]"
        >
          <span
            aria-hidden="true"
            className={`absolute top-0.5 bottom-0.5 left-0.5 sm:top-1 sm:bottom-1 sm:left-1 w-[calc(50%-2px)] sm:w-[calc(50%-4px)] rounded-full bg-[#fffdf8] shadow-[0_1px_4px_rgba(86,57,36,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              activeTab === "studio" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "inbox"}
            onClick={() => setActiveTab("inbox")}
            className={`relative z-10 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-colors duration-200 ${
              activeTab === "inbox"
                ? "text-[#731920]"
                : "text-[#731920]/70 hover:text-[#731920]"
            }`}
          >
            Inbox
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "studio"}
            onClick={() => setActiveTab("studio")}
            className={`relative z-10 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-colors duration-200 ${
              activeTab === "studio"
                ? "text-[#731920]"
                : "text-[#731920]/70 hover:text-[#731920]"
            }`}
          >
            Story studio
          </button>
        </div>
      </section>

      <div className="overflow-hidden">
        <div
          className={`flex w-[200%] items-start transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            activeTab === "studio" ? "-translate-x-1/2" : "translate-x-0"
          }`}
        >
          {/* Panel 1: Inbox */}
          <div className="w-1/2 pr-0.5">
            {data.letters.length === 0 ? (
              <section className="rounded-2xl border border-[#23201C]/14 bg-[#FBF8F1] p-8 text-center space-y-2">
                <p className="font-headline italic text-xl text-[#731920]">
                  No notes yet
                </p>
                <p className="text-xs text-[#6C655D]">
                  Share your public link or open the Story studio tab so friends
                  can leave a note.
                </p>
              </section>
            ) : data.locked ? (
              <section className="rounded-2xl border border-[#23201C]/14 bg-[#FBF8F1] p-5 sm:p-7">
                <postmark-wall
                  ref={wallRef}
                  until={data.box.unlock_at}
                  show-all="true"
                />
              </section>
            ) : (
              /* Exact <postmark-inbox> from StillPost-Inbox.html (preview stage + animations + native share modal + filterable envelope grid) */
              <section className="rounded-2xl border border-[#23201C]/14 bg-[#FBF8F1] p-4 sm:p-6">
                <postmark-inbox
                  ref={inboxRef}
                  recipient={data.box.name}
                  hide-header="true"
                />
              </section>
            )}
          </div>

          {/* Panel 2: Story Studio */}
          <div className="w-1/2 pl-0.5">
            <section className="rounded-2xl border border-[#23201C]/14 bg-[#FBF8F1] p-5 sm:p-8 space-y-4">
              <postmark-invite
                suppressHydrationWarning
                public-url={publicUrl}
                recipient={data.box.name}
                default-question={
                  data.count === 0
                    ? "I have 0 letters so far — write me one before midnight."
                    : `I have ${data.count} ${
                        data.count === 1 ? "letter" : "letters"
                      } waiting — add yours before midnight.`
                }
              />
              <div className="pt-3 border-t border-[#23201C]/10 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#6C655D]">
                  Copy your public link above, then tap Share Story PNG to post
                  to your story.
                </p>
                <button
                  type="button"
                  onClick={copyPublicLink}
                  className="rounded-full border border-[#23201C]/20 bg-[#F7F3EA] text-[#23201C] text-xs font-medium py-2 px-4 hover:bg-[#EFE9DC]"
                >
                  {copied ? "Copied!" : "Copy public link"}
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>

      <footer className="pt-6 border-t border-[#23201C]/10 flex items-center justify-between text-xs text-[#6C655D]">
        <span>Private key view</span>
        <button
          type="button"
          onClick={handleDeleteBox}
          disabled={deletingBox}
          className="text-[#731920]/80 hover:text-[#731920] underline underline-offset-4"
        >
          {deletingBox ? "Deleting…" : "Delete letterbox"}
        </button>
      </footer>
    </main>
  );
}
