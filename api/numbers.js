// GET /api/numbers  -> the reserved RA&A numbers 001–003 and who holds them (admin)
// PUT /api/numbers  -> { num, first_name, surname } set the name a reserved number is kept for (admin)
//                      { num, release: true } frees a reserved number that was claimed, so it can be claimed again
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
      const b = req.body || {}; const num = parseInt(b.num, 10);
      if (![1, 2, 3].includes(num)) return send(res, 400, { error: "Only RAA-001 to RAA-003 are reserved" });
      if (b.release) { await sql`UPDATE raa_numbers SET email = NULL, claimed_at = NULL WHERE num = ${num} AND reserved`; return send(res, 200, { ok: true }); }
      const [row] = await sql`UPDATE raa_numbers SET first_name = ${clean(b.first_name, 60)}, surname = ${clean(b.surname, 60)} WHERE num = ${num} AND reserved RETURNING num`;
      return row ? send(res, 200, { ok: true }) : send(res, 404, { error: "Not found" });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) { fail(res, err); }
}
