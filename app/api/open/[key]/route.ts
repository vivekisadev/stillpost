import { NextResponse } from "next/server";
import { getOwnerBoxByKeyHash } from "@/lib/db";
import { hashPrivateKey } from "@/lib/validate";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await params;
    if (!key) {
      return NextResponse.json({ error: "Missing key." }, { status: 400 });
    }

    const data = await getOwnerBoxByKeyHash(hashPrivateKey(key));
    if (!data) {
      return NextResponse.json(
        { error: "Letterbox not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (err) {
    console.error("GET /api/open/[key] error:", err);
    return NextResponse.json(
      { error: "Could not load letterbox." },
      { status: 500 }
    );
  }
}
