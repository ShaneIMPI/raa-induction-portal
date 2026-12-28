// Work buddy system: each person's buddies are the people with the RA&A numbers just before and just after theirs.
// POST /api/buddy  { no: "RAA-005", email }  -> that person's two buddies (public; the email must match the number)
// GET  /api/buddy                            -> the full buddy list in number order (admin)
import { sql, ensureSchema, isAdmin, send, fail, clean, raaNo } from "./_lib.js";

const person = async (row) => {
  if (!row) return null;
  const [i] = await sql`SELECT name, mobile, department FROM inductions WHERE lower(email) = ${row.email} ORDER BY created_at DESC LIMIT 1`;
  return { no: raaNo(row.num), name: i?.name || [row.first_name, row.surname].filter(Boolean).join(" "), mobile: i?.mobile || "", department: i?.department || "" };
};

export default async function handler(req, res) {
  try {
    await ensureSchema();
    if (req.method === "POST") {
      const b = req.body || {};
      const num = parseInt(String(b.no || "").replace(/\D/g, ""), 10);
      const email = clean(b.email, 160).toLowerCase();
      if (!num || !email) return send(res, 400, { error: "Number and email required" });
      const [me] = await sql`SELECT num, email, first_name, surname FROM raa_numbers WHERE num = ${num} AND email = ${email}`;
      if (!me) return send(res, 404, { error: "Not found" });
      const [prev] = await sql`SELECT num, email, first_name, surname FROM raa_numbers WHERE email IS NOT NULL AND num < ${num} ORDER BY num DESC LIMIT 1`;
      const [next] = await sql`SELECT num, email, first_name, surname FROM raa_numbers WHERE email IS NOT NULL AND num > ${num} ORDER BY num ASC LIMIT 1`;
      return send(res, 200, { me: await person(me), before: await person(prev), after: await person(next) });
    }
    if (req.method === "GET") {
      if (!isAdmin(req)) return send(res, 401, { error: "Admin key required" });
      const rows = await sql`SELECT r.num, i.name, i.mobile, i.department, i.hotel_name, i.hotel_room, i.employer
        FROM raa_numbers r
        LEFT JOIN LATERAL (SELECT name, mobile, department, hotel_name, hotel_room, employer FROM inductions WHERE lower(email) = r.email ORDER BY created_at DESC LIMIT 1) i ON true
        WHERE r.email IS NOT NULL ORDER BY r.num`;
      const list = rows.map((r, k) => ({ no: raaNo(r.num), name: r.name, mobile: r.mobile, department: r.department, hotel_name: r.hotel_name, hotel_room: r.hotel_room, employer: r.employer,
        before: k > 0 ? raaNo(rows[k - 1].num) : "", after: k < rows.length - 1 ? raaNo(rows[k + 1].num) : "" }));
      return send(res, 200, { list });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) { fail(res, err); }
}
