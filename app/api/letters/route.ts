import { NextResponse } from "next/server";
import { createLetter, getPublicBoxBySlug } from "@/lib/db";
import {
  checkRateLimit,
  hasSentToBox,
  markSentToBox,
} from "@/lib/rate-limit";
import { validateLetterInput } from "@/lib/validate";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "local";
}

function getCookieFlag(request: Request, name: string): boolean {
  const cookie = request.headers.get("cookie") ?? "";
  return cookie.split(";").some((part) => part.trim().startsWith(`${name}=1`));
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `You've sent a few cards already. Try again in ${
            limit.retryAfterSeconds ?? 60
          }s.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const validated = validateLetterInput(body);
    if (!validated.ok) {
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const cookieName = `stillpost_sent_${validated.data.slug}`;
    if (
      getCookieFlag(request, cookieName) ||
      hasSentToBox(ip, validated.data.slug)
    ) {
      return NextResponse.json(
        { error: "You've already sent a card to this letterbox." },
        { status: 409 }
      );
    }

    const box = await getPublicBoxBySlug(validated.data.slug);
    if (!box) {
      return NextResponse.json(
        { error: "This letterbox does not exist." },
        { status: 404 }
      );
    }

    const created = await createLetter({
      boxId: box.id,
      type: validated.data.type,
      message: validated.data.message,
      why: validated.data.why,
      signature: validated.data.signature,
      stamp: validated.data.stamp,
    });

    markSentToBox(ip, validated.data.slug);

    const response = NextResponse.json(
      {
        id: created.id,
        createdAt: created.created_at,
      },
      { status: 201 }
    );
    response.cookies.set(cookieName, "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  } catch (err) {
    console.error("POST /api/letters error:", err);
    return NextResponse.json(
      { error: "Could not deliver your card. Please try again." },
      { status: 500 }
    );
  }
}
