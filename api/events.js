// GET    /api/events            -> { events }            (public)
// PUT    /api/events            -> body { event }        (admin) create or update
// DELETE /api/events?id=...     ->                       (admin) hide an event
// POST   /api/events?reset=1    ->                       (admin) restore built-in events
import { sql, ensureSchema, listEvents, seedEvents, isAdmin, send, fail } from "./_lib.js";

export default async function handler(req, res) {
  try {
    await ensureSchema();
    if (req.method === "GET") return send(res, 200, { events: await listEvents() });
    if (!isAdmin(req)) return send(res, 401, { error: "Admin key required" });

    if (req.method === "PUT") {
      const e = req.body?.event;
      if (!e || typeof e !== "object" || !/^[a-z0-9-]{3,80}$/.test(e.id || "")) return send(res, 400, { error: "Invalid event" });
      const json = JSON.stringify(e);
      if (json.length > 300000) return send(res, 413, { error: "Event too large" });
      await sql`INSERT INTO events (id, sort, data, active, updated_at) VALUES (${e.id}, ${Number(e.sort) || 99}, ${json}::jsonb, true, now())
                ON CONFLICT (id) DO UPDATE SET sort = EXCLUDED.sort, data = EXCLUDED.data, active = true, updated_at = now()`;
      return send(res, 200, { ok: true });
    }
    if (req.method === "DELETE") {
      const id = String(req.query.id || "");
      await sql`UPDATE events SET active = false, updated_at = now() WHERE id = ${id}`;
      return send(res, 200, { ok: true });
    }
    if (req.method === "POST" && req.query.reset) {
      await seedEvents();
      return send(res, 200, { events: await listEvents() });
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) { fail(res, err); }
}
