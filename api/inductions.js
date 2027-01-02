// POST   /api/inductions               -> submit a completed induction (public)
// GET    /api/inductions?event=ID      -> register for an event, no signatures (admin)
// GET    /api/inductions?id=RECORD     -> one record with signature (admin)
// DELETE /api/inductions?id=RECORD     -> delete one record (admin)
// PATCH  /api/inductions { id, changes, reason } -> correct a person's details (admin). Hotel, contact and job details change on
//                                        all of that person's records (both events); workstream and work area only on this record.
// GET    /api/inductions?edits=1        -> the change log (admin)
// POST   /api/inductions { action: "find", email, no | mobile } -> that person's own certificate and pocket card (public; the email
//                                        must match the emergency check number or the contact number used at the induction)
import { VIDEO } from "../public/js/content.js";
import { sql, ensureSchema, isAdmin, send, fail, clean, allocateNumber, raaNo } from "./_lib.js";

const LANGS = new Set(["en", "ar", "hi"]);

const digits = v => String(v ?? "").replace(/\D/g, "");
const numOfNo = v => parseInt(digits(v), 10) || 0;
async function refInfo(num) {
  if (!num) return { refreshers: 0, last: null };
  const [r] = await sql`SELECT count(*)::int AS n, max(created_at) AS last FROM refreshers WHERE num = ${num}`;
  return { refreshers: r.n, last: r.last };
}
// Find my card: email plus the emergency check number, or email plus the contact number. Returns the latest induction per event.
async function findCard(b, res) {
  const email = clean(b.email, 160).toLowerCase(), num = numOfNo(b.no), mob = digits(b.mobile).slice(-9);
  if (!email || (!num && mob.length < 7)) return send(res, 400, { error: "no_match" });
  const rows = await sql`SELECT id, raa_no, event_id, name, first_name, surname, email, employer, role, department, workstream, work_area,
      hotel_name, hotel_room, mobile, supervisor, accred, score, signature, created_at, video_completed_at
    FROM inductions WHERE lower(email) = ${email} ORDER BY created_at DESC`;
  const mine = rows.filter(r => num ? numOfNo(r.raa_no) === num : digits(r.mobile).slice(-9) === mob);
  if (!mine.length) return send(res, 404, { error: "no_match" });
  const seen = new Set(), records = mine.filter(r => !seen.has(r.event_id) && seen.add(r.event_id));
  return send(res, 200, { records, ...(await refInfo(numOfNo(records[0].raa_no))) });
}

const PERSON_FIELDS = { mobile: 40, hotel_name: 120, hotel_room: 40, employer: 120, department: 120, role: 120, supervisor: 120 };
const RECORD_FIELDS = { workstream: 120, work_area: 160 };
const SET = {
  mobile: (v, id) => sql`UPDATE inductions SET mobile = ${v} WHERE id = ${id}`,
  hotel_name: (v, id) => sql`UPDATE inductions SET hotel_name = ${v} WHERE id = ${id}`,
  hotel_room: (v, id) => sql`UPDATE inductions SET hotel_room = ${v} WHERE id = ${id}`,
  employer: (v, id) => sql`UPDATE inductions SET employer = ${v} WHERE id = ${id}`,
  department: (v, id) => sql`UPDATE inductions SET department = ${v} WHERE id = ${id}`,
  role: (v, id) => sql`UPDATE inductions SET role = ${v} WHERE id = ${id}`,
  supervisor: (v, id) => sql`UPDATE inductions SET supervisor = ${v} WHERE id = ${id}`,
  workstream: (v, id) => sql`UPDATE inductions SET workstream = ${v} WHERE id = ${id}`,
  work_area: (v, id) => sql`UPDATE inductions SET work_area = ${v} WHERE id = ${id}`,
};
async function editRecord(b, res) {
  const id = clean(b.id, 80), ch = b.changes || {}, reason = clean(b.reason, 200);
  const [rec] = await sql`SELECT * FROM inductions WHERE id = ${id}`;
  if (!rec) return send(res, 404, { error: "Record not found" });
  const done = [];
  for (const [f, max] of Object.entries({ ...PERSON_FIELDS, ...RECORD_FIELDS })) {
    if (!(f in ch)) continue;
    const v = clean(ch[f], max), old = rec[f] ?? "";
    if (v === old) continue;
    if (f === "mobile" && v.replace(/\D/g, "").length < 7) return send(res, 400, { error: "Contact number looks too short" });
    const person = f in PERSON_FIELDS && rec.email;
    const rows = person ? await sql`SELECT id FROM inductions WHERE lower(email) = lower(${rec.email})` : [{ id }];
    for (const r of rows) await SET[f](v, r.id);
    await sql`INSERT INTO induction_edits (induction_id, raa_no, name, field, old_value, new_value, reason)
              VALUES (${id}, ${rec.raa_no}, ${rec.name}, ${f}, ${old}, ${v}, ${reason})`;
    done.push(f);
  }
  const [row] = await sql`SELECT * FROM inductions WHERE id = ${id}`;
  return send(res, 200, { record: row, changed: done });
}

export default async function handler(req, res) {
  try {
    await ensureSchema();

    if (req.method === "POST") {
      const b = req.body || {};
      if (b.action === "find") return findCard(b, res);
      const rec = {
        event_id: clean(b.event_id, 80), first_name: clean(b.first_name, 60).replace(/\s+/g, " "), surname: clean(b.surname, 60).replace(/\s+/g, " "),
        email: clean(b.email, 160).toLowerCase(), department: clean(b.department), hotel_name: clean(b.hotel_name, 120), hotel_room: clean(b.hotel_room, 40), employer: clean(b.employer), role: clean(b.role),
        workstream: clean(b.workstream), work_area: clean(b.work_area, 160), language: LANGS.has(b.language) ? b.language : "en",
        supervisor: clean(b.supervisor), mobile: clean(b.mobile, 40), accred: clean(b.accred, 60),
        score: Math.max(0, Math.min(100, parseInt(b.score, 10) || 0))
      };
      rec.name = `${rec.first_name} ${rec.surname}`.trim();
      const vAt = b.video_completed_at && !isNaN(Date.parse(b.video_completed_at)) ? new Date(b.video_completed_at).toISOString() : null;
      if (!vAt) return send(res, 400, { error: "Induction video not completed" });
      const watched = Math.round(Number(b.video_watched_seconds) || 0);
      if (watched < Math.floor(VIDEO.seconds * 0.95)) return send(res, 400, { error: "Induction video not watched in full" });
      const sig = typeof b.signature === "string" && b.signature.startsWith("data:image/png;base64,") && b.signature.length < 400000 ? b.signature : null;
      if (!rec.event_id || !rec.first_name || !rec.surname || !rec.email || !rec.department || !rec.hotel_name || !rec.hotel_room || !rec.work_area || !rec.employer || !rec.role || !rec.supervisor || !rec.mobile)
        return send(res, 400, { error: "Missing required fields" });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rec.email)) return send(res, 400, { error: "Invalid email address" });
      if (rec.mobile.replace(/\D/g, "").length < 7) return send(res, 400, { error: "Invalid contact number" });
      if (!sig) return send(res, 400, { error: "Signature required" });
      if (rec.score < 80) return send(res, 400, { error: "Pass mark not reached" });
      const [ev] = await sql`SELECT data->>'short' AS short FROM events WHERE id = ${rec.event_id} AND active`;
      if (!ev) return send(res, 400, { error: "Unknown event" });

      const no = raaNo(await allocateNumber(rec.first_name, rec.surname, rec.email));
      const [{ n }] = await sql`SELECT nextval('induction_seq')::int AS n`;
      const d = new Date();
      const ymd = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
      const id = `IND-${(ev.short || "EVT").toUpperCase()}-${ymd}-${String(n).padStart(4, "0")}`;
      const [row] = await sql`INSERT INTO inductions (id, event_id, raa_no, name, first_name, surname, email, department, hotel_name, hotel_room, video_watched_seconds, employer, role, workstream, work_area, language, supervisor, mobile, accred, score, signature, user_agent, video_completed_at)
        VALUES (${id}, ${rec.event_id}, ${no}, ${rec.name}, ${rec.first_name}, ${rec.surname}, ${rec.email}, ${rec.department}, ${rec.hotel_name}, ${rec.hotel_room}, ${watched}, ${rec.employer}, ${rec.role}, ${rec.workstream}, ${rec.work_area}, ${rec.language}, ${rec.supervisor}, ${rec.mobile}, ${rec.accred}, ${rec.score}, ${sig}, ${clean(req.headers["user-agent"], 200)}, ${vAt})
        RETURNING id, video_watched_seconds, event_id, raa_no, name, first_name, surname, department, hotel_name, hotel_room, employer, role, workstream, work_area, language, score, created_at, video_completed_at`;
      return send(res, 201, { record: row });
    }

    if (!isAdmin(req)) return send(res, 401, { error: "Admin key required" });

    if (req.method === "GET" && req.query.edits) {
      const list = await sql`SELECT * FROM induction_edits ORDER BY created_at DESC LIMIT 500`;
      return send(res, 200, { edits: list });
    }
    if (req.method === "GET") {
      if (req.query.id) {
        const [row] = await sql`SELECT * FROM inductions WHERE id = ${String(req.query.id)}`;
        if (!row) return send(res, 404, { error: "Not found" });
        return send(res, 200, { record: row, ...(await refInfo(numOfNo(row.raa_no))) });
      }
      const limit = Math.min(5000, parseInt(req.query.limit, 10) || 5000);
      const rows = await sql`SELECT id, video_watched_seconds, event_id, raa_no, name, first_name, surname, email, department, hotel_name, hotel_room, employer, role, workstream, work_area, language, supervisor, mobile, accred, score, created_at, video_completed_at
                             FROM inductions WHERE event_id = ${String(req.query.event || "")} ORDER BY created_at DESC LIMIT ${limit}`;
      return send(res, 200, { records: rows });
    }

    if (req.method === "PATCH") return editRecord(req.body || {}, res);
    if (req.method === "DELETE") {
      await sql`DELETE FROM inductions WHERE id = ${String(req.query.id || "")}`;
      return send(res, 200, { ok: true });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) { fail(res, err); }
}
