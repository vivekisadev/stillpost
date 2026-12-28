import { NextResponse } from "next/server";
import { deleteBoxByKeyHash } from "@/lib/db";
import { hashPrivateKey } from "@/lib/validate";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await params;
    if (!key) {
      return NextResponse.json({ error: "Missing key." }, { status: 400 });
    }
    const deleted = await deleteBoxByKeyHash(hashPrivateKey(key));
    if (!deleted) {
      return NextResponse.json(
        { error: "Letterbox not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/boxes/[key] error:", err);
    return NextResponse.json(
      { error: "Could not delete letterbox." },
      { status: 500 }
    );
  }
}
