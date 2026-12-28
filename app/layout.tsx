import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Fraunces,
  Caveat,
  Instrument_Sans,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

const tiroHindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: ["400"],
  variable: "--font-tiro",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Stillpost | Write them something they will keep",
    template: "%s | Stillpost",
  },
  description:
    "Stillpost is a quiet digital post office for honest letters, sealed in wax until midnight. Open your own letterbox in seconds, share it on your story, and keep every note friends write for you.",
  keywords: [
    "Stillpost",
    "digital letterbox",
    "midnight letters",
    "New Year cards",
    "keepable notes",
    "story link",
    "WhatsApp story",
    "Instagram story",
  ],
  authors: [{ name: "Vivek", url: "https://thisisvivek.in" }],
  creator: "Vivek",
  openGraph: {
    title: "Stillpost | Write them something they will keep",
    description:
      "A small post office for the things people mean. Friends drop sealed letters into your letterbox, and every card opens together at midnight.",
    siteName: "Stillpost",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stillpost | Write them something they will keep",
    description:
      "Open your letterbox in seconds, share it on your story, and unseal every letter from your friends at midnight.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#F7F3EA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${caveat.variable} ${instrumentSans.variable} ${tiroHindi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#C39A55]/30 selection:text-[#F3EBDD]">
        <div className="flex-1 flex flex-col">{children}</div>
        <footer className="border-t border-[#23201C]/10 bg-[#F7F3EA]/90 py-6 px-5 text-xs text-[#6C655D]">
          <div className="mx-auto max-w-[1120px] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <p>
              Stillpost is a quiet post office for the things people mean, sealed until midnight.
            </p>
            <p>
              Made with care by{" "}
              <a
                href="https://thisisvivek.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#731920] underline decoration-[#731920]/35 underline-offset-4 hover:decoration-[#731920]"
              >
                Vivek
              </a>{" "}
              for moments worth keeping.
            </p>
          </div>
        </footer>
        <Script src="/postmark/postmark.js" strategy="afterInteractive" />
        <Script src="/postmark/extras.js" strategy="afterInteractive" />
        <Script src="/postmark/inbox.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
