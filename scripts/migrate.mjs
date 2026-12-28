import fs from "fs";
import { neon } from "@neondatabase/serverless";

const env = fs.readFileSync(".env.local", "utf8");
const url = env.match(/DATABASE_URL=(.+)/)[1].trim();
const sql = neon(url);

async function main() {
  await sql`create extension if not exists pgcrypto`;
  await sql`
    create table if not exists boxes (
      id          uuid primary key default gen_random_uuid(),
      slug        text unique not null,
      name        text not null check (char_length(name) between 1 and 40),
      prompt      text check (char_length(prompt) <= 140),
      paper       text not null default 'cream',
      key_hash    text unique not null,
      unlock_at   timestamptz not null,
      created_at  timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists letters (
      id          uuid primary key default gen_random_uuid(),
      box_id      uuid not null references boxes(id) on delete cascade,
      type        text not null,
      message     text not null check (char_length(message) between 1 and 600),
      why         text check (char_length(why) <= 300),
      signature   text check (char_length(signature) <= 40),
      stamp       text not null default 'diya',
      opened_at   timestamptz,
      created_at  timestamptz not null default now()
    )
  `;
  await sql`
    create index if not exists letters_box_created_idx on letters (box_id, created_at)
  `;
  console.log("NEON SCHEMA APPLIED SUCCESSFULLY");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
