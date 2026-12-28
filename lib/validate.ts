import crypto from "crypto";
import {
  CARD_TYPES,
  CardTypeId,
  DEFAULT_PROMPT,
  DEFAULT_UNLOCK_AT,
  PAPER_COLORS,
  PaperColor,
  STAMPS,
  StampId,
} from "./constants";

const VALID_PAPERS = new Set<string>(Object.keys(PAPER_COLORS));
const VALID_CARD_TYPES = new Set<string>(CARD_TYPES.map((c) => c.id));
const VALID_STAMPS = new Set<string>(STAMPS.map((s) => s.id));

export function generatePrivateKey(): string {
  return crypto.randomBytes(24).toString("base64url");
}

export function hashPrivateKey(key: string): string {
  return crypto.createHash("sha256").update(key).digest("hex");
}

export function generateSlug(name: string): string {
  const base =
    name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/[\s_]+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 18) || "box";
  const suffix = crypto.randomBytes(2).toString("hex");
  return `${base}-${suffix}`;
}

export interface ValidatedBoxInput {
  name: string;
  prompt: string;
  paper: PaperColor;
  unlockAt: string;
}

export function validateBoxInput(body: unknown):
  | { ok: true; data: ValidatedBoxInput }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body." };
  }
  const b = body as Record<string, unknown>;

  const name = typeof b.name === "string" ? b.name.trim() : "";
  if (name.length < 1 || name.length > 40) {
    return { ok: false, error: "Name must be between 1 and 40 characters." };
  }

  const rawPrompt =
    typeof b.prompt === "string" ? b.prompt.trim() : DEFAULT_PROMPT;
  const prompt = rawPrompt.length > 0 ? rawPrompt : DEFAULT_PROMPT;
  if (prompt.length > 140) {
    return { ok: false, error: "Line must be 140 characters or fewer." };
  }

  const paper =
    typeof b.paper === "string" && VALID_PAPERS.has(b.paper)
      ? (b.paper as PaperColor)
      : "cream";

  const rawUnlock =
    typeof b.unlockAt === "string" && b.unlockAt.trim()
      ? b.unlockAt.trim()
      : DEFAULT_UNLOCK_AT;
  const parsedDate = new Date(rawUnlock);
  if (Number.isNaN(parsedDate.getTime())) {
    return { ok: false, error: "Invalid unlock date." };
  }

  return {
    ok: true,
    data: {
      name,
      prompt,
      paper,
      unlockAt: parsedDate.toISOString(),
    },
  };
}

export interface ValidatedLetterInput {
  slug: string;
  type: CardTypeId;
  message: string;
  why: string | null;
  signature: string | null;
  stamp: StampId;
}

export function validateLetterInput(body: unknown):
  | { ok: true; data: ValidatedLetterInput }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body." };
  }
  const b = body as Record<string, unknown>;

  // Honeypot check
  if (typeof b.website === "string" && b.website.trim().length > 0) {
    return { ok: false, error: "Submission rejected." };
  }

  const slug = typeof b.slug === "string" ? b.slug.trim() : "";
  if (!slug || slug.length > 64) {
    return { ok: false, error: "Invalid letterbox." };
  }

  const type =
    typeof b.type === "string" && VALID_CARD_TYPES.has(b.type)
      ? (b.type as CardTypeId)
      : "thank_you";

  const message = typeof b.message === "string" ? b.message.trim() : "";
  if (message.length < 1 || message.length > 600) {
    return {
      ok: false,
      error: "Your card must be between 1 and 600 characters.",
    };
  }

  const rawWhy = typeof b.why === "string" ? b.why.trim() : "";
  if (rawWhy.length > 300) {
    return { ok: false, error: "The 'Why?' note must be 300 characters or fewer." };
  }

  const rawSig = typeof b.signature === "string" ? b.signature.trim() : "";
  if (rawSig.length < 1 || rawSig.length > 40) {
    return {
      ok: false,
      error: "Please sign your name (between 1 and 40 characters).",
    };
  }

  const stamp =
    typeof b.stamp === "string" && VALID_STAMPS.has(b.stamp)
      ? (b.stamp as StampId)
      : "diya";

  return {
    ok: true,
    data: {
      slug,
      type,
      message,
      why: rawWhy.length > 0 ? rawWhy : null,
      signature: rawSig,
      stamp,
    },
  };
}
