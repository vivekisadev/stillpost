import Link from "next/link";
import { Nav } from "@/components/Nav";
import { LandingHeroClient } from "@/components/LandingHeroClient";
import { SavedBoxesSection } from "@/components/SavedBoxesSection";

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col pb-16">
      <Nav />

      <main className="flex-1 mx-auto w-full max-w-[1120px] px-5 pt-6 sm:pt-12 space-y-12">
        {/* Editorial Hero Split */}
        <section className="grid grid-cols-1 md:grid-cols-[46%_54%] gap-6 md:gap-4 items-center">
          <div className="space-y-6 md:pl-4 z-10 text-center md:text-left">
            <div className="inline-flex md:flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[2.2px] text-[#946841] justify-center md:justify-start">
              <span className="w-8 h-[1px] bg-[#b38963]" />
              <span>Private correspondence</span>
              <span className="w-8 h-[1px] bg-[#b38963] md:hidden" />
            </div>

            <h1 className="font-headline text-[44px] sm:text-[64px] lg:text-[82px] leading-[1.03] tracking-[-0.04em] text-[#351e1c]">
              A little letter
              <br />
              for{" "}
              <em className="font-display-italic not-italic text-[#651723] relative inline-block whitespace-nowrap">
                you
                <svg
                  className="pen-underline absolute w-[104%] left-0 top-[94%]"
                  viewBox="0 0 260 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 18Q90 -4 252 10Q227 7 130 20"
                    stroke="#b6573c"
                    strokeLinecap="round"
                    strokeWidth="3"
                  />
                </svg>
              </em>
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.58] text-[#694e43] max-w-[360px] mx-auto md:mx-0">
              Share a memory or a few kind words. Only they can break the wax
              seal and read your letter after midnight.
            </p>

            <div className="pt-1 flex flex-col items-center md:items-start gap-3">
              <Link
                href="/create"
                className="group inline-flex items-center justify-center gap-5 rounded-full bg-[#781b2b] hover:bg-[#61101e] active:scale-[0.98] text-[#fff8ec] font-headline italic text-[21px] min-h-[56px] px-8 shadow-[0_4px_12px_rgba(107,25,35,0.2),inset_0_1px_1px_rgba(255,255,255,0.28)] transition-all"
              >
                <span>Open a letterbox</span>
                <svg
                  width="24"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                  aria-hidden="true"
                >
                  <path d="M1 8.5h21M14.5 2l7.5 6.5-7.5 6.5" />
                </svg>
              </Link>
              <span className="text-xs text-[#765c50]">
                Under a minute • No sign-up required
              </span>
            </div>
          </div>

          {/* Animated 3-Envelope Fan + Swatches */}
          <div>
            <LandingHeroClient />
          </div>
        </section>

        {/* Saved Owner Letterboxes on this browser */}
        <SavedBoxesSection />

        {/* Quiet 3-Beat Strip */}
        <section className="pt-8 border-t border-dashed border-[#c3ab94] grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#731920] font-semibold">
              01 · Open a box
            </p>
            <p className="font-headline italic text-xl text-[#23201C]">
              Set your prompt &amp; unlock time
            </p>
            <p className="text-sm text-[#6C655D]">
              Pick New Year, a 24-hour drop, a birthday, or a farewell, with no
              account needed.
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#731920] font-semibold">
              02 · Share anywhere
            </p>
            <p className="font-headline italic text-xl text-[#23201C]">
              Built for Stories, WhatsApp &amp; X
            </p>
            <p className="text-sm text-[#6C655D]">
              Download a 1080×1920 Story card with room for your link sticker
              and watch envelopes arrive.
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#731920] font-semibold">
              03 · Break the seal
            </p>
            <p className="font-headline italic text-xl text-[#23201C]">
              Locked until the last second
            </p>
            <p className="text-sm text-[#6C655D]">
              Before unlock, only stamps and note categories are visible. Save
              your favourite cards as images.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
