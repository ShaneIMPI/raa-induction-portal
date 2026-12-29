// GET /api/numbers  -> the reserved RA&A numbers 001–003 and who holds them (admin)
// PUT /api/numbers  -> { num, first_name, surname } set the name a reserved number is kept for (admin)
//                      { num, off_project: true|false } marks a person off project (kept on the list, skipped for buddies)
//                      { num, release: true } releases any issued number (e.g. after a test): deletes that person's
//                      induction records, frees a reserved number (1–3) or removes any other number, and restarts the
//                      counter after the highest number still issued, so released numbers at the end are given out again
import { sql, ensureSchema, isAdmin, send, fail, clean, raaNo } from "./_lib.js";

export default async function handler(req, res) {
  try {
    await ensureSchema();
    if (!isAdmin(req)) return send(res, 401, { error: "Admin key required" });
    if (req.method === "GET") {
      const rows = await sql`SELECT num, first_name, surname, email, claimed_at FROM raa_numbers WHERE reserved ORDER BY num`;
      const [{ last }] = await sql`SELECT COALESCE(max(num), 3)::int AS last FROM raa_numbers WHERE NOT reserved`;
      return send(res, 200, { reserved: rows.map(r => ({ ...r, no: raaNo(r.num) })), lastIssued: last > 3 ? raaNo(last) : null });
    }
    if (req.method === "PUT") {
      const b = req.body || {}; const num = parseInt(String(b.num ?? "").replace(/\D/g, ""), 10);
      if (b.release) {
        if (!num) return send(res, 400, { error: "Number required" });
        const [row] = await sql`SELECT num, email, reserved FROM raa_numbers WHERE num = ${num}`;
        if (!row || !row.email) return send(res, 404, { error: raaNo(num) + " is not issued" });
        const deleted = await sql`DELETE FROM inductions WHERE lower(email) = ${row.email} RETURNING id`;
        if (row.reserved) await sql`UPDATE raa_numbers SET email = NULL, claimed_at = NULL WHERE num = ${num}`;
        else await sql`DELETE FROM raa_numbers WHERE num = ${num}`;
        const [{ top }] = await sql`SELECT max(num)::int AS top FROM raa_numbers WHERE NOT reserved`;
        if (top) await sql`SELECT setval('raa_no_seq', ${top}, true)`; else await sql`SELECT setval('raa_no_seq', 4, false)`;
        return send(res, 200, { ok: true, released: raaNo(num), recordsDeleted: deleted.length, next: raaNo(top ? top + 1 : 4) });
      }
      if (typeof b.off_project === "boolean") {
        // SOP-01: numbers are never reused; someone who leaves stays on the list marked "off project"
        const [row] = await sql`UPDATE raa_numbers SET off_project = ${b.off_project} WHERE num = ${num} AND email IS NOT NULL RETURNING num`;
        if (!row) return send(res, 404, { error: "Number " + raaNo(num) + " is not issued" });
        return send(res, 200, { ok: true, no: raaNo(num), off_project: b.off_project });
      }
      if (![1, 2, 3].includes(num)) return send(res, 400, { error: "Only numbers 1 to 3 are reserved" });
      const [row] = await sql`UPDATE raa_numbers SET first_name = ${clean(b.first_name, 60)}, surname = ${clean(b.surname, 60)} WHERE num = ${num} AND reserved RETURNING num`;
      return row ? send(res, 200, { ok: true }) : send(res, 404, { error: "Not found" });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) { fail(res, err); }
}
