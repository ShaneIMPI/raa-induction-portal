// Refresher: a person who has already done the induction can go through it again for a refresher,
// as often as they like, using a code set by the admin. No new number and no new certificate.
// POST /api/refresher { action: "start", no, email, code, event_id }            -> their induction record (public, needs the code)
// POST /api/refresher { action: "complete", no, email, code, event_id, score, video_watched_seconds, language } -> logs the refresher
// GET  /api/refresher                                                          -> refresher log and current code (admin)
// PUT  /api/refresher { code }                                                 -> set or clear the refresher code (admin; "" turns refreshers off)
import { VIDEO, COMPANY } from "../public/js/content.js";
import { sql, ensureSchema, isAdmin, send, fail, clean, raaNo } from "./_lib.js";

const LANGS = new Set(["en", "ar", "hi"]);
const norm = v => String(v || "").trim().toUpperCase().replace(/\s+/g, "");

async function currentCode() {
  const [r] = await sql`SELECT value FROM settings WHERE key = 'refresher_code'`;
  return r ? norm(r.value) : "";
}

// checks the code, the number and the email, and returns that person's latest induction for the event
async function check(b) {
  const code = await currentCode();
  if (!code) return { status: 403, error: "closed" };
  if (norm(b.code) !== code) return { status: 403, error: "bad_code" };
  const num = parseInt(String(b.no ?? "").replace(/\D/g, ""), 10), email = clean(b.email, 160).toLowerCase();
  if (!num || !email) return { status: 400, error: "no_match" };
  const [person] = await sql`SELECT num FROM raa_numbers WHERE num = ${num} AND email = ${email}`;
  if (!person) return { status: 404, error: "no_match" };
  const eventId = clean(b.event_id, 80);
  const [rec] = await sql`SELECT id, raa_no, event_id, name, first_name, surname, email, employer, role, department, workstream, work_area,
      hotel_name, hotel_room, mobile, supervisor, accred, score, signature, created_at, video_completed_at
    FROM inductions WHERE lower(email) = ${email} AND event_id = ${eventId} ORDER BY created_at DESC LIMIT 1`;
  if (!rec) {
    const other = await sql`SELECT DISTINCT event_id FROM inductions WHERE lower(email) = ${email}`;
    return { status: 404, error: "not_this_event", events: other.map(r => r.event_id) };
  }
  return { num, email, rec };
}

export default async function handler(req, res) {
  try {
    await ensureSchema();
    if (req.method === "POST") {
      const b = req.body || {};
      const c = await check(b);
      if (c.error) return send(res, c.status, { error: c.error, events: c.events });
      const prev = await sql`SELECT count(*)::int AS n, max(created_at) AS last FROM refreshers WHERE num = ${c.num}`;
      if (b.action === "start") return send(res, 200, { record: { ...c.rec, raa_no: raaNo(c.num) }, refreshers: prev[0].n, last: prev[0].last });
      if (b.action === "complete") {
        const watched = Math.max(0, parseInt(b.video_watched_seconds, 10) || 0), score = Math.max(0, Math.min(100, parseInt(b.score, 10) || 0));
        if (VIDEO.seconds && watched < Math.floor(VIDEO.seconds * 0.95)) return send(res, 400, { error: "video" });
        if (score < COMPANY.passMark) return send(res, 400, { error: "score" });
        const [row] = await sql`INSERT INTO refreshers (num, email, induction_id, event_id, language, score, video_watched_seconds)
          VALUES (${c.num}, ${c.email}, ${c.rec.id}, ${c.rec.event_id}, ${LANGS.has(b.language) ? b.language : "en"}, ${score}, ${watched}) RETURNING created_at`;
        return send(res, 200, { ok: true, at: row.created_at, refreshers: prev[0].n + 1 });
      }
      return send(res, 400, { error: "action" });
    }
    if (!isAdmin(req)) return send(res, 401, { error: "Admin key required" });
    if (req.method === "GET") {
      const rows = await sql`SELECT f.num, f.event_id, f.language, f.score, f.video_watched_seconds, f.created_at,
          coalesce(nullif(trim(coalesce(r.first_name,'') || ' ' || coalesce(r.surname,'')), ''), f.email) AS name
        FROM refreshers f LEFT JOIN raa_numbers r ON r.num = f.num ORDER BY f.created_at DESC LIMIT 500`;
      return send(res, 200, { code: await currentCode(), list: rows.map(r => ({ ...r, no: raaNo(r.num) })) });
    }
    if (req.method === "PUT") {
      const code = norm(clean((req.body || {}).code, 40));
      if (code && code.length < 4) return send(res, 400, { error: "Use at least 4 letters or numbers" });
      await sql`INSERT INTO settings (key, value) VALUES ('refresher_code', ${code}) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`;
      return send(res, 200, { ok: true, code });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) { fail(res, err); }
}
