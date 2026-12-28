import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Nav } from "@/components/Nav";
import { OwnerBoxClient } from "@/components/OwnerBoxClient";
import { getOwnerBoxByKeyHash } from "@/lib/db";
import { hashPrivateKey } from "@/lib/validate";

export const metadata: Metadata = {
  title: "Your Letterbox — Stillpost",
  robots: {
    index: false,
    follow: false,
  },
  referrer: "no-referrer",
};

async function OpenBoxContent({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  await connection();
  const { key } = await params;
  const data = await getOwnerBoxByKeyHash(hashPrivateKey(key));
  if (!data) {
    notFound();
  }
  return <OwnerBoxClient privateKey={key} initialData={data} />;
}

export default function OpenBoxPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  return (
    <div className="min-h-dvh flex flex-col">
      <Nav />
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-[430px] px-5 pt-10 text-sm text-[#F3EBDD]/60">
            Unlocking letterbox…
          </div>
        }
      >
        <OpenBoxContent params={params} />
      </Suspense>
    </div>
  );
}
