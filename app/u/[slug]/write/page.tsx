import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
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
    return { title: "Letterbox not found" };
  }
  const title = `Write to ${box.name}`;
  const description = `"${box.prompt}" Seal a card for ${box.name} before midnight on Stillpost.`;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Stillpost`,
      description,
      images: [`/api/og/${box.slug}`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Stillpost`,
      description,
      images: [`/api/og/${box.slug}`],
    },
  };
}

async function WritePageContent({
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
    <>
      <Nav
        rightAction={
          <Link
            href={`/u/${box.slug}`}
            className="text-xs text-[#C39A55] hover:text-[#F3EBDD]"
          >
            Cancel
          </Link>
        }
      />
      <WriteCardClient
        slug={box.slug}
        ownerName={box.name}
        prompt={box.prompt}
        paper={box.paper}
        count={box.count}
        unlockAt={box.unlock_at}
      />
    </>
  );
}

export default function WritePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-[430px] px-5 pt-10 text-sm text-[#F3EBDD]/60">
            Preparing paper…
          </div>
        }
      >
        <WritePageContent params={params} />
      </Suspense>
    </div>
  );
}
