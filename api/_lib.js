// Shared helpers for the Vercel serverless functions (Node.js runtime).
import { neon } from "@neondatabase/serverless";
import { timingSafeEqual, createHash } from "node:crypto";
import { DEFAULT_EVENTS } from "../public/js/content.js";

if (!process.env.DATABASE_URL) console.warn("DATABASE_URL is not set");
export let sql = neon(process.env.DATABASE_URL || "postgres://missing");
export const _useSqlForTests = f => { sql = f; };

let ready = null;
/** Creates the tables on first use and loads the built-in events if the table is empty. */
export function ensureSchema() {
  if (!ready) ready = (async () => {
    await sql`CREATE TABLE IF NOT EXISTS events (
      id text PRIMARY KEY,
      sort int NOT NULL DEFAULT 99,
      active boolean NOT NULL DEFAULT true,
      data jsonb NOT NULL,
      updated_at timestamptz NOT NULL DEFAULT now())`;
    await sql`CREATE SEQUENCE IF NOT EXISTS induction_seq`;
    await sql`CREATE TABLE IF NOT EXISTS inductions (
      id text PRIMARY KEY,
      event_id text NOT NULL,
      name text NOT NULL,
      employer text NOT NULL,
      role text NOT NULL,
      workstream text,
      work_area text,
      language text,
      supervisor text,
      mobile text,
      accred text,
      score int NOT NULL,
      signature text,
      user_agent text,
      created_at timestamptz NOT NULL DEFAULT now())`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS video_completed_at timestamptz`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS first_name text`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS surname text`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS email text`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS department text`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS hotel_room text`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS raa_no text`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS hotel_name text`;
    await sql`ALTER TABLE inductions ADD COLUMN IF NOT EXISTS video_watched_seconds int`;
    // Refresher: someone already inducted goes through the video, pages and quiz again (no new number, same certificate)
    await sql`CREATE TABLE IF NOT EXISTS refreshers (
      id serial PRIMARY KEY,
      num int NOT NULL,
      email text NOT NULL,
      induction_id text,
      event_id text NOT NULL,
      language text,
      score int NOT NULL,
      video_watched_seconds int,
      created_at timestamptz NOT NULL DEFAULT now())`;
    await sql`CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text)`;
    // RA&A induction numbers: one per person (by email). 1–3 are reserved by name; others start at 4.
    await sql`CREATE SEQUENCE IF NOT EXISTS raa_no_seq START 4 MINVALUE 4`;
    await sql`CREATE TABLE IF NOT EXISTS raa_numbers (
      num int PRIMARY KEY,
      reserved boolean NOT NULL DEFAULT false,
      first_name text,
      surname text,
      email text UNIQUE,
      claimed_at timestamptz)`;
    // Numbers 1 to 3 are kept for the RA&A leadership. A name already changed in Admin is kept.
    await sql`INSERT INTO raa_numbers (num, reserved, first_name, surname)
      VALUES (1, true, 'Peter', 'Hall'), (2, true, 'Sabrina', 'Bennai'), (3, true, 'Richard', 'Bshara')
      ON CONFLICT (num) DO UPDATE SET first_name = COALESCE(NULLIF(raa_numbers.first_name, ''), EXCLUDED.first_name),
                                      surname = COALESCE(NULLIF(raa_numbers.surname, ''), EXCLUDED.surname)`;
    await sql`ALTER TABLE raa_numbers ADD COLUMN IF NOT EXISTS off_project boolean NOT NULL DEFAULT false`;
    // Numbers used to be shown as RAA-007; they are now plain numbers (7).
    await sql`UPDATE inductions SET raa_no = ltrim(substring(raa_no from 5), '0') WHERE raa_no LIKE 'RAA-%'`;
    // Admin corrections to a person's details (hotel room, contact number…), kept as a change log.
    await sql`CREATE TABLE IF NOT EXISTS induction_edits (
      id serial PRIMARY KEY, induction_id text, raa_no text, name text, field text, old_value text, new_value text, reason text,
      created_at timestamptz NOT NULL DEFAULT now())`;
    await sql`CREATE INDEX IF NOT EXISTS inductions_event_idx ON inductions (event_id, created_at DESC)`;
    const [{ n }] = await sql`SELECT count(*)::int AS n FROM events`;
    if (n === 0) await seedEvents();
  })().catch(e => { ready = null; throw e; });
  return ready;
}

export async function seedEvents() {
  await sql`DELETE FROM events`;
  for (const e of DEFAULT_EVENTS) {
    await sql`INSERT INTO events (id, sort, data) VALUES (${e.id}, ${e.sort ?? 99}, ${JSON.stringify(e)}::jsonb)`;
  }
}

export async function listEvents() {
  const rows = await sql`SELECT data FROM events WHERE active ORDER BY sort, id`;
  return rows.map(r => r.data);
}

/** Admin check: compares the x-admin-key header with ADMIN_KEY in constant time. */
export function isAdmin(req) {
  const want = process.env.ADMIN_KEY || "";
  const got = String(req.headers["x-admin-key"] || "");
  if (want.length < 8 || !got) return false;
  const a = createHash("sha256").update(want).digest();
  const b = createHash("sha256").update(got).digest();
  return timingSafeEqual(a, b);
}

export function send(res, status, body) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.status(status).send(JSON.stringify(body));
}

export function fail(res, err) {
  console.error(err);
  send(res, 500, { error: "Server error" });
}

export const clean = (v, max = 120) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);

// Emergency check number shown to people: a plain number (1, 2, 3 …). 1–3 are reserved for RA&A leadership.
export const raaNo = n => String(n);
const key = v => String(v || "").toLowerCase().replace(/\s+/g, " ").trim();

/** Gives a person their RA&A number: the one they already have (same email),
 *  a reserved one (1–3) whose name matches, or the next free number from 4. */
export async function allocateNumber(first, surname, email) {
  const em = key(email);
  const [have] = await sql`SELECT num FROM raa_numbers WHERE email = ${em}`;
  if (have) return have.num;
  const [res] = await sql`UPDATE raa_numbers SET email = ${em}, claimed_at = now()
    WHERE num = (SELECT num FROM raa_numbers WHERE reserved AND email IS NULL
                 AND lower(regexp_replace(trim(first_name), '[[:space:]]+', ' ', 'g')) = ${key(first)}
                 AND lower(regexp_replace(trim(surname), '[[:space:]]+', ' ', 'g')) = ${key(surname)}
                 ORDER BY num LIMIT 1)
      AND email IS NULL RETURNING num`;
  if (res) return res.num;
  for (let i = 0; i < 3; i++) {
    const [{ n }] = await sql`SELECT nextval('raa_no_seq')::int AS n`;
    const [ins] = await sql`INSERT INTO raa_numbers (num, email, first_name, surname, claimed_at)
      VALUES (${n}, ${em}, ${clean(first)}, ${clean(surname)}, now()) ON CONFLICT DO NOTHING RETURNING num`;
    if (ins) return ins.num;
    const [again] = await sql`SELECT num FROM raa_numbers WHERE email = ${em}`;  // same person, two taps at once
    if (again) return again.num;
  }
  throw new Error("Could not allocate an RA&A number");
}
