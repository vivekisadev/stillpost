import { NextResponse } from "next/server";
import { deleteLetterForOwner, markLetterOpened } from "@/lib/db";
import { hashPrivateKey } from "@/lib/validate";

function extractKey(request: Request, body?: unknown): string {
  const headerKey = request.headers.get("x-dakghar-key");
  if (headerKey) return headerKey.trim();
  if (body && typeof body === "object" && "key" in body) {
    const k = (body as { key?: unknown }).key;
    if (typeof k === "string") return k.trim();
  }
  return "";
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const key = extractKey(request, body);
    if (!key) {
      return NextResponse.json({ error: "Missing key." }, { status: 401 });
    }

    const ok = await markLetterOpened(id, hashPrivateKey(key));
    if (!ok) {
      return NextResponse.json(
        { error: "Card not found or still sealed." },
        { status: 403 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("PATCH /api/letters/[id] error:", err);
    return NextResponse.json(
      { error: "Could not update card." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const key = extractKey(request, body);
    if (!key) {
      return NextResponse.json({ error: "Missing key." }, { status: 401 });
    }

    const ok = await deleteLetterForOwner(id, hashPrivateKey(key));
    if (!ok) {
      return NextResponse.json({ error: "Card not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/letters/[id] error:", err);
    return NextResponse.json(
      { error: "Could not delete card." },
      { status: 500 }
    );
  }
}
