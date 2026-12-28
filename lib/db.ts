import { neon } from "@neondatabase/serverless";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { CardTypeId, PaperColor, StampId } from "./constants";

export interface BoxRecord {
  id: string;
  slug: string;
  name: string;
  prompt: string;
  paper: PaperColor;
  key_hash: string;
  unlock_at: string;
  created_at: string;
}

export interface LetterRecord {
  id: string;
  box_id: string;
  type: CardTypeId;
  message: string;
  why: string | null;
  signature: string | null;
  stamp: StampId;
  opened_at: string | null;
  created_at: string;
}

export interface SealedLetterPreview {
  id: string;
  type: CardTypeId;
  stamp: StampId;
  created_at: string;
}

export type OwnerBoxResponse =
  | {
      locked: true;
      box: {
        slug: string;
        name: string;
        prompt: string;
        paper: PaperColor;
        unlock_at: string;
      };
      count: number;
      letters: SealedLetterPreview[];
    }
  | {
      locked: false;
      box: {
        slug: string;
        name: string;
        prompt: string;
        paper: PaperColor;
        unlock_at: string;
      };
      count: number;
      letters: Omit<LetterRecord, "box_id">[];
    };

async function resolveDatabaseUrl(): Promise<string | undefined> {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }
  try {
    const ctx = await getCloudflareContext({ async: true });
    const cfUrl = (ctx?.env as Record<string, string | undefined> | undefined)
      ?.DATABASE_URL;
    if (cfUrl) return cfUrl;
  } catch {
    // Not running inside Cloudflare Workers
  }
  return undefined;
}

async function resolveSql() {
  const url = await resolveDatabaseUrl();
  if (!url && process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is required in production.");
  }
  return url ? neon(url) : null;
}

// Local dev-only JSON store when DATABASE_URL is not yet configured
const DEV_STORE_PATH = path.join(process.cwd(), ".next", "dakghar-dev.json");

interface DevStore {
  boxes: BoxRecord[];
  letters: LetterRecord[];
}

function readDevStore(): DevStore {
  try {
    if (fs.existsSync(DEV_STORE_PATH)) {
      return JSON.parse(fs.readFileSync(DEV_STORE_PATH, "utf8")) as DevStore;
    }
  } catch {
    // ignore corrupt dev file
  }
  return { boxes: [], letters: [] };
}

function writeDevStore(store: DevStore) {
  fs.mkdirSync(path.dirname(DEV_STORE_PATH), { recursive: true });
  fs.writeFileSync(DEV_STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

export async function createBox(input: {
  slug: string;
  name: string;
  prompt: string;
  paper: PaperColor;
  keyHash: string;
  unlockAt: string;
}): Promise<BoxRecord> {
  const sql = await resolveSql();
  if (sql) {
    const rows = (await sql`
      insert into boxes (slug, name, prompt, paper, key_hash, unlock_at)
      values (${input.slug}, ${input.name}, ${input.prompt}, ${input.paper}, ${input.keyHash}, ${input.unlockAt})
      returning id, slug, name, prompt, paper, key_hash, unlock_at, created_at
    `) as BoxRecord[];
    return rows[0];
  }

  const store = readDevStore();
  const box: BoxRecord = {
    id: crypto.randomUUID(),
    slug: input.slug,
    name: input.name,
    prompt: input.prompt,
    paper: input.paper,
    key_hash: input.keyHash,
    unlock_at: input.unlockAt,
    created_at: new Date().toISOString(),
  };
  store.boxes.push(box);
  writeDevStore(store);
  return box;
}

export async function getPublicBoxBySlug(slug: string): Promise<{
  id: string;
  slug: string;
  name: string;
  prompt: string;
  paper: PaperColor;
  unlock_at: string;
  count: number;
} | null> {
  const sql = await resolveSql();
  if (sql) {
    const rows = (await sql`
      select
        b.id,
        b.slug,
        b.name,
        b.prompt,
        b.paper,
        b.unlock_at,
        count(l.id)::int as count
      from boxes b
      left join letters l on l.box_id = b.id
      where b.slug = ${slug}
      group by b.id
      limit 1
    `) as {
      id: string;
      slug: string;
      name: string;
      prompt: string;
      paper: PaperColor;
      unlock_at: string;
      count: number;
    }[];
    return rows[0] ?? null;
  }

  const store = readDevStore();
  const box = store.boxes.find((b) => b.slug === slug);
  if (!box) return null;
  const count = store.letters.filter((l) => l.box_id === box.id).length;
  return {
    id: box.id,
    slug: box.slug,
    name: box.name,
    prompt: box.prompt,
    paper: box.paper,
    unlock_at: box.unlock_at,
    count,
  };
}

export async function createLetter(input: {
  boxId: string;
  type: CardTypeId;
  message: string;
  why: string | null;
  signature: string | null;
  stamp: StampId;
}): Promise<{ id: string; created_at: string }> {
  const sql = await resolveSql();
  if (sql) {
    const rows = (await sql`
      insert into letters (box_id, type, message, why, signature, stamp)
      values (${input.boxId}, ${input.type}, ${input.message}, ${input.why}, ${input.signature}, ${input.stamp})
      returning id, created_at
    `) as { id: string; created_at: string }[];
    return rows[0];
  }

  const store = readDevStore();
  const letter: LetterRecord = {
    id: crypto.randomUUID(),
    box_id: input.boxId,
    type: input.type,
    message: input.message,
    why: input.why,
    signature: input.signature,
    stamp: input.stamp,
    opened_at: null,
    created_at: new Date().toISOString(),
  };
  store.letters.push(letter);
  writeDevStore(store);
  return { id: letter.id, created_at: letter.created_at };
}

export async function getOwnerBoxByKeyHash(
  keyHash: string
): Promise<OwnerBoxResponse | null> {
  const sql = await resolveSql();
  if (sql) {
    const boxes = (await sql`
      select id, slug, name, prompt, paper, unlock_at
      from boxes
      where key_hash = ${keyHash}
      limit 1
    `) as {
      id: string;
      slug: string;
      name: string;
      prompt: string;
      paper: PaperColor;
      unlock_at: string;
    }[];
    const box = boxes[0];
    if (!box) return null;

    const isLocked = Date.now() < new Date(box.unlock_at).getTime();
    if (isLocked) {
      const sealed = (await sql`
        select id, type, stamp, created_at
        from letters
        where box_id = ${box.id}
        order by created_at asc
      `) as SealedLetterPreview[];
      return {
        locked: true,
        box: {
          slug: box.slug,
          name: box.name,
          prompt: box.prompt,
          paper: box.paper,
          unlock_at: box.unlock_at,
        },
        count: sealed.length,
        letters: sealed,
      };
    }

    const letters = (await sql`
      select id, type, message, why, signature, stamp, opened_at, created_at
      from letters
      where box_id = ${box.id}
      order by created_at asc
    `) as Omit<LetterRecord, "box_id">[];

    return {
      locked: false,
      box: {
        slug: box.slug,
        name: box.name,
        prompt: box.prompt,
        paper: box.paper,
        unlock_at: box.unlock_at,
      },
      count: letters.length,
      letters,
    };
  }

  const store = readDevStore();
  const box = store.boxes.find((b) => b.key_hash === keyHash);
  if (!box) return null;

  const boxLetters = store.letters
    .filter((l) => l.box_id === box.id)
    .sort((a, b) => a.created_at.localeCompare(b.created_at));

  const isLocked = Date.now() < new Date(box.unlock_at).getTime();
  if (isLocked) {
    return {
      locked: true,
      box: {
        slug: box.slug,
        name: box.name,
        prompt: box.prompt,
        paper: box.paper,
        unlock_at: box.unlock_at,
      },
      count: boxLetters.length,
      letters: boxLetters.map((l) => ({
        id: l.id,
        type: l.type,
        stamp: l.stamp,
        created_at: l.created_at,
      })),
    };
  }

  return {
    locked: false,
    box: {
      slug: box.slug,
      name: box.name,
      prompt: box.prompt,
      paper: box.paper,
      unlock_at: box.unlock_at,
    },
    count: boxLetters.length,
    letters: boxLetters.map(({ box_id: _ignored, ...rest }) => rest),
  };
}

export async function markLetterOpened(
  letterId: string,
  keyHash: string
): Promise<boolean> {
  const sql = await resolveSql();
  if (sql) {
    const rows = (await sql`
      update letters l
      set opened_at = coalesce(l.opened_at, now())
      from boxes b
      where l.id = ${letterId}
        and l.box_id = b.id
        and b.key_hash = ${keyHash}
        and now() >= b.unlock_at
      returning l.id
    `) as { id: string }[];
    return rows.length > 0;
  }

  const store = readDevStore();
  const box = store.boxes.find((b) => b.key_hash === keyHash);
  if (!box || Date.now() < new Date(box.unlock_at).getTime()) return false;
  const letter = store.letters.find(
    (l) => l.id === letterId && l.box_id === box.id
  );
  if (!letter) return false;
  if (!letter.opened_at) letter.opened_at = new Date().toISOString();
  writeDevStore(store);
  return true;
}

export async function deleteLetterForOwner(
  letterId: string,
  keyHash: string
): Promise<boolean> {
  const sql = await resolveSql();
  if (sql) {
    const rows = (await sql`
      delete from letters l
      using boxes b
      where l.id = ${letterId}
        and l.box_id = b.id
        and b.key_hash = ${keyHash}
      returning l.id
    `) as { id: string }[];
    return rows.length > 0;
  }

  const store = readDevStore();
  const box = store.boxes.find((b) => b.key_hash === keyHash);
  if (!box) return false;
  const before = store.letters.length;
  store.letters = store.letters.filter(
    (l) => !(l.id === letterId && l.box_id === box.id)
  );
  if (store.letters.length === before) return false;
  writeDevStore(store);
  return true;
}

export async function deleteBoxByKeyHash(keyHash: string): Promise<boolean> {
  const sql = await resolveSql();
  if (sql) {
    const rows = (await sql`
      delete from boxes
      where key_hash = ${keyHash}
      returning id
    `) as { id: string }[];
    return rows.length > 0;
  }

  const store = readDevStore();
  const box = store.boxes.find((b) => b.key_hash === keyHash);
  if (!box) return false;
  store.boxes = store.boxes.filter((b) => b.id !== box.id);
  store.letters = store.letters.filter((l) => l.box_id !== box.id);
  writeDevStore(store);
  return true;
}
