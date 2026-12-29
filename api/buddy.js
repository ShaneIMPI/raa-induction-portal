// Buddy System (IMPI-IKTVA27-SOP-02): your buddies are the numbers directly above (buddy up) and below (buddy down)
// yours on the RA&A register. Numbers marked "off project" and reserved numbers not yet issued are skipped.
// POST /api/buddy  { no: "7", email }  -> that person's two buddies (public; the email must match the number)
// GET  /api/buddy                      -> the staff register in number order, with buddies (admin)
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
      const [prev] = await sql`SELECT num, email, first_name, surname FROM raa_numbers WHERE email IS NOT NULL AND NOT off_project AND num < ${num} ORDER BY num DESC LIMIT 1`;
      const [next] = await sql`SELECT num, email, first_name, surname FROM raa_numbers WHERE email IS NOT NULL AND NOT off_project AND num > ${num} ORDER BY num ASC LIMIT 1`;
      return send(res, 200, { me: await person(me), before: await person(prev), after: await person(next) });
    }
    if (req.method === "GET") {
      if (!isAdmin(req)) return send(res, 401, { error: "Admin key required" });
      const rows = await sql`SELECT r.num, r.reserved, r.off_project, r.email AS num_email, r.first_name AS r_first, r.surname AS r_surname, r.claimed_at,
          i.first_name, i.surname, i.name, i.mobile, i.email, i.department, i.hotel_name, i.hotel_room, i.employer, i.role, i.supervisor, i.work_area, i.created_at,
          (SELECT array_agg(DISTINCT event_id) FROM inductions x WHERE lower(x.email) = r.email) AS events,
          (SELECT count(*)::int FROM refreshers f WHERE f.num = r.num) AS refreshers, (SELECT max(created_at) FROM refreshers f WHERE f.num = r.num) AS last_refresher
        FROM raa_numbers r
        LEFT JOIN LATERAL (SELECT first_name, surname, name, mobile, email, department, hotel_name, hotel_room, employer, role, supervisor, work_area, created_at
                           FROM inductions WHERE lower(email) = r.email ORDER BY created_at DESC LIMIT 1) i ON true
        WHERE r.email IS NOT NULL ORDER BY r.num`;
      const active = rows.filter(r => !r.off_project);
      const nameOf = r => r ? [r.first_name || r.r_first, r.surname || r.r_surname].filter(Boolean).join(" ") || r.name || "" : "";
      const list = rows.map(r => {
        const k = active.indexOf(r), up = k > 0 ? active[k - 1] : null, down = k >= 0 && k < active.length - 1 ? active[k + 1] : null;
        return { num: r.num, no: raaNo(r.num), reserved: r.reserved, off_project: r.off_project,
          first_name: r.first_name || r.r_first || "", surname: r.surname || r.r_surname || "", name: nameOf(r),
          mobile: r.mobile || "", email: r.email || r.num_email || "", employer: r.employer || "", department: r.department || "", role: r.role || "",
          supervisor: r.supervisor || "", work_area: r.work_area || "", hotel_name: r.hotel_name || "", hotel_room: r.hotel_room || "",
          events: r.events || [], inducted_at: r.created_at || r.claimed_at, refreshers: r.refreshers || 0, last_refresher: r.last_refresher,
          buddy_up: up ? raaNo(up.num) : "", buddy_up_name: nameOf(up), buddy_down: down ? raaNo(down.num) : "", buddy_down_name: nameOf(down),
          // kept for older admin pages
          before: up ? raaNo(up.num) : "", after: down ? raaNo(down.num) : "" };
      });
      return send(res, 200, { list });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) { fail(res, err); }
}
