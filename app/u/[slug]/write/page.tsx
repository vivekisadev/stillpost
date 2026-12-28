import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import { Nav } from "@/components/Nav";
import { WriteCardClient } from "@/components/WriteCardClient";
import { getPublicBoxBySlug } from "@/lib/db";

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
