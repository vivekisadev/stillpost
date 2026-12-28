import { NextResponse } from "next/server";
import { createBox } from "@/lib/db";
import {
  generatePrivateKey,
  generateSlug,
  hashPrivateKey,
  validateBoxInput,
} from "@/lib/validate";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = validateBoxInput(body);
    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const privateKey = generatePrivateKey();
    const keyHash = hashPrivateKey(privateKey);
    const slug = generateSlug(validated.data.name);

    const box = await createBox({
      slug,
      name: validated.data.name,
      prompt: validated.data.prompt,
      paper: validated.data.paper,
      keyHash,
      unlockAt: validated.data.unlockAt,
    });

    return NextResponse.json(
      {
        slug: box.slug,
        privateKey,
        unlockAt: box.unlock_at,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/boxes error:", err);
    const msg =
      err instanceof Error && err.message.includes("DATABASE_URL")
        ? "Server database configuration is missing (DATABASE_URL)."
        : "Could not create your letterbox. Please try again.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
