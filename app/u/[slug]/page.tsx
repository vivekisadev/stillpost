import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Nav } from "@/components/Nav";
import { WriteCardClient } from "@/components/WriteCardClient";
import { getPublicBoxBySlug } from "@/lib/db";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const box = await getPublicBoxBySlug(slug);
  if (!box) {
    return { title: "Letterbox not found — Stillpost" };
  }

  return {
    title: `Leave ${box.name} a note — Stillpost`,
    description: box.prompt,
    openGraph: {
      title: `Leave ${box.name} a note for midnight`,
      description: box.prompt,
      images: [`/api/og/${box.slug}`],
    },
    twitter: {
      card: "summary_large_image",
      title: `Leave ${box.name} a note for midnight`,
      description: box.prompt,
      images: [`/api/og/${box.slug}`],
    },
  };
}

async function PublicLetterboxContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const box = await getPublicBoxBySlug(slug);
  if (!box) {
    notFound();
  }

  return (
    <WriteCardClient
      slug={box.slug}
      ownerName={box.name}
      prompt={box.prompt}
      paper={box.paper}
      count={box.count}
      unlockAt={box.unlock_at}
    />
  );
}

export default function PublicLetterboxPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Nav />
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-[1120px] px-5 pt-10 text-sm text-[#6C655D]">
            Opening letterbox…
          </div>
        }
      >
        <PublicLetterboxContent params={params} />
      </Suspense>
    </div>
  );
}
