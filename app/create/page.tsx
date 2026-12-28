"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { DEFAULT_PROMPT, DEFAULT_UNLOCK_AT, PaperColor } from "@/lib/constants";
import { saveBoxToBrowser } from "@/lib/saved-boxes";

interface CreatedResult {
  slug: string;
  privateKey: string;
  unlockAt: string;
}

const INDEX_TO_PAPER: PaperColor[] = ["sky", "cream", "rose", "sage"];

export default function CreatePage() {
  const [name, setName] = useState("");
  const [unlockDate, setUnlockDate] = useState("2027-01-01T00:00");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedResult | null>(null);
  const [copiedPrivate, setCopiedPrivate] = useState(false);
  const inviteRef = useRef<HTMLElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Read the exact Question & Stationery chosen inside <postmark-invite>
      const shadow = inviteRef.current?.shadowRoot;
      const questionInput = shadow?.querySelector("input") as
        | HTMLInputElement
        | undefined;
      const themeIdx = Number(inviteRef.current?.dataset.theme ?? 0);

      const prompt = questionInput?.value.trim() || DEFAULT_PROMPT;
      const paper = INDEX_TO_PAPER[themeIdx] ?? "sky";

      const unlockIso = unlockDate
        ? new Date(`${unlockDate}:00+05:30`).toISOString()
        : DEFAULT_UNLOCK_AT;

      const res = await fetch("/api/boxes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          prompt,
          paper,
          unlockAt: unlockIso,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not create letterbox.");
        return;
      }
      const createdResult = data as CreatedResult;
      setCreated(createdResult);
      saveBoxToBrowser({
        slug: createdResult.slug,
        name: name.trim(),
        privateKey: createdResult.privateKey,
        unlockAt: unlockIso,
      });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const [origin, setOrigin] = useState("");
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);
  const publicUrl = created ? `${origin}/u/${created.slug}` : "";
  const privateUrl = created ? `${origin}/open/${created.privateKey}` : "";

  async function copyPrivateKey() {
    try {
      await navigator.clipboard.writeText(privateUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = privateUrl;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedPrivate(true);
    setTimeout(() => setCopiedPrivate(false), 2000);
  }

  return (
    <div className="min-h-dvh flex flex-col pb-16">
      <Nav />

      <main className="flex-1 mx-auto w-full max-w-[960px] px-5 pt-7 sm:pt-10 space-y-8">
        {/* Top bar: Name + Occasion + Save */}
        {!created ? (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#23201C]/14 bg-[#FBF8F1] p-5 space-y-4"
          >
            <div className="flex flex-wrap items-end gap-4">
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs uppercase tracking-[0.12em] text-[#6C655D] mb-1.5">
                  Your name
                </label>
                <input
                  type="text"
                  required
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Vivek"
                  className="w-full rounded-xl bg-[#fffcf6] border border-[#cbb8a4] px-4 py-2.5 text-[#23201C] placeholder:text-[#6C655D]/50 focus:outline-none focus:border-[#731920]"
                />
              </div>

              <div className="flex-1 min-w-[220px]">
                <label className="block text-xs uppercase tracking-[0.12em] text-[#6C655D] mb-1.5">
                  Opens at (IST)
                </label>
                <input
                  type="datetime-local"
                  value={unlockDate}
                  onChange={(e) => setUnlockDate(e.target.value)}
                  className="w-full rounded-xl bg-[#fffcf6] border border-[#cbb8a4] px-4 py-2.5 text-sm text-[#23201C] focus:outline-none focus:border-[#731920]"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !name.trim()}
                className="w-full sm:w-auto rounded-full bg-[#731920] hover:bg-[#5D1218] disabled:opacity-50 text-[#FBF8F1] font-medium text-sm py-3 px-7 shadow-[0_6px_16px_rgba(115,25,32,0.22)] transition-all"
              >
                {loading ? "Saving…" : "Save & generate link"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#6C655D] mr-1">
                Presets:
              </span>
              {[
                { label: "New Year", date: "2027-01-01T00:00" },
                { label: "24h Drop", date: "24h" },
                { label: "Birthday", date: "2027-01-01T00:00" },
                { label: "Farewell", date: "2027-01-01T00:00" },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    if (preset.date === "24h") {
                      const d = new Date(
                        Date.now() +
                          24 * 60 * 60 * 1000 -
                          new Date().getTimezoneOffset() * 60000
                      );
                      setUnlockDate(d.toISOString().slice(0, 16));
                    } else {
                      setUnlockDate(preset.date);
                    }
                  }}
                  className="px-2.5 py-1 rounded-full text-[11px] border border-[#23201C]/15 bg-[#F7F3EA] text-[#23201C]/80 hover:border-[#731920] hover:text-[#731920] transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {error && (
              <p className="text-sm text-[#731920] bg-[#E8C3BE]/45 border border-[#731920]/35 rounded-xl px-3.5 py-2">
                {error}
              </p>
            )}
          </form>
        ) : (
          /* Private key warning + quick links after saving */
          <div className="rounded-2xl border border-[#731920]/30 bg-[#FBF8F1] p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#731920]">
                  Your letterbox is ready. Save your private key.
                </p>
                <p className="text-xs text-[#6C655D]">
                  Use this private link to open your notes after midnight.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href={`/u/${created.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-[#23201C]/20 bg-[#F7F3EA] text-[#23201C] text-xs font-medium px-3.5 py-1.5 hover:bg-[#EFE9DC] transition-colors"
                >
                  Public box
                </Link>
                <Link
                  href={`/open/${created.privateKey}`}
                  className="inline-flex items-center justify-center rounded-full bg-[#731920] text-[#FBF8F1] text-xs font-medium px-3.5 py-1.5 hover:bg-[#5D1218] transition-colors"
                >
                  Open letterbox
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={copyPrivateKey}
              className="w-full text-left rounded-xl bg-[#F7F3EA] hover:bg-[#EFE9DC] active:scale-[0.99] border border-[#23201C]/12 px-3 py-2 text-[11px] sm:text-xs text-[#23201C] break-all font-mono transition-all flex items-center justify-between gap-2"
              title="Tap to copy private key"
            >
              <span className="min-w-0 break-all line-clamp-2">{privateUrl}</span>
              <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.1em] font-semibold text-[#731920]">
                {copiedPrivate ? "Copied!" : "Tap to copy"}
              </span>
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copyPrivateKey}
                className="rounded-full bg-[#23201C] text-[#FBF8F1] font-medium text-xs py-1.5 px-3.5 hover:opacity-90"
              >
                {copiedPrivate ? "Copied key!" : "Copy private key"}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `My private Stillpost key (keep safe, opens at midnight): ${privateUrl}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#23201C]/20 bg-[#F7F3EA] text-[#23201C] font-medium text-xs py-1.5 px-3.5 hover:bg-[#EFE9DC]"
              >
                Send key to my WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* Exact <postmark-invite> Story Studio from the HTML kit */}
        <section className="pt-2">
          <postmark-invite
            ref={inviteRef}
            suppressHydrationWarning
            public-url={publicUrl}
            recipient={name.trim()}
          />
        </section>
      </main>
    </div>
  );
}
