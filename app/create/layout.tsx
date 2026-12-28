import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Your Letterbox",
  description:
    "Create your personal Stillpost letterbox in under a minute, pick your stationery palette, and share your Story PNG so friends can leave sealed notes before midnight.",
  openGraph: {
    title: "Open Your Letterbox | Stillpost",
    description:
      "Pick your stationery, ask one question, and invite friends to drop sealed letters before midnight.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Your Letterbox | Stillpost",
    description:
      "Pick your stationery, ask one question, and invite friends to drop sealed letters before midnight.",
  },
};

export default function CreateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
