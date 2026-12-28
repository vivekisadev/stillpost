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
  title: "Stillpost — Write them something they'll keep.",
  description:
    "A small post office for the things people mean but don't say. Sealed cards that open at midnight.",
  openGraph: {
    title: "Stillpost — Write them something they'll keep.",
    description:
      "A small post office for the things people mean but don't say. Sealed cards that open at midnight.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stillpost — Write them something they'll keep.",
    description:
      "A small post office for the things people mean but don't say.",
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
        {children}
        <Script src="/postmark/postmark.js" strategy="afterInteractive" />
        <Script src="/postmark/extras.js" strategy="afterInteractive" />
        <Script src="/postmark/inbox.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
