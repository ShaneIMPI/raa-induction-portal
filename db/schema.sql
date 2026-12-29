-- Reference only: the API creates these automatically on first use (api/_lib.js).
-- You can also paste this into the Neon SQL Editor.

CREATE TABLE IF NOT EXISTS events (
  id          text PRIMARY KEY,
  sort        int NOT NULL DEFAULT 99,
  active      boolean NOT NULL DEFAULT true,
  data        jsonb NOT NULL,           -- full event content, incl. Arabic and Hindi text
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE SEQUENCE IF NOT EXISTS induction_seq;

CREATE TABLE IF NOT EXISTS inductions (
  id          text PRIMARY KEY,          -- e.g. IND-IKTVA27-FORUM-261223-0001
  event_id    text NOT NULL,
  name        text NOT NULL,
  employer    text NOT NULL,
  role        text NOT NULL,
  workstream  text,
  work_area   text,
  language    text,                      -- en | ar | hi
  supervisor  text,
  mobile      text,
  accred      text,
  score       int NOT NULL,
  signature   text,                      -- PNG data URL
  user_agent  text,
  video_completed_at timestamptz,          -- when the induction video was watched to the end
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Added Dec 2026: person details and RA&A induction number
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS first_name text;
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS surname text;
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS department text;
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS hotel_room text;
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS raa_no text;
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS hotel_name text;
ALTER TABLE inductions ADD COLUMN IF NOT EXISTS video_watched_seconds int;  -- seconds of the video actually played       -- e.g. RAA-004

-- One RA&A number per person (matched by email). RAA-001 to RAA-003 are kept for named people.
CREATE SEQUENCE IF NOT EXISTS raa_no_seq START 4 MINVALUE 4;
CREATE TABLE IF NOT EXISTS raa_numbers (
  num         int PRIMARY KEY,
  reserved    boolean NOT NULL DEFAULT false,
  first_name  text,
  surname     text,
  email       text UNIQUE,
  claimed_at  timestamptz,
  off_project boolean NOT NULL DEFAULT false   -- SOP-01: left the project; number kept, skipped for buddies
);
INSERT INTO raa_numbers (num, reserved, first_name, surname)
  VALUES (1, true, 'Peter', 'Hall'), (2, true, 'Sabrina', 'Bennai'), (3, true, 'Richard', 'Bshara')
  ON CONFLICT (num) DO NOTHING;

CREATE INDEX IF NOT EXISTS inductions_event_idx ON inductions (event_id, created_at DESC);

-- Useful queries
-- SELECT event_id, count(*) FROM inductions GROUP BY 1;
-- SELECT id, name, employer, created_at FROM inductions WHERE event_id = 'iktva27-forum' ORDER BY created_at DESC;

-- Refresher: someone already inducted goes through the video, pages and quiz again (no new number, same certificate)
CREATE TABLE IF NOT EXISTS refreshers (
  id            serial PRIMARY KEY,
  num           int NOT NULL,            -- emergency check number
  email         text NOT NULL,
  induction_id  text,                    -- the original induction record (certificate)
  event_id      text NOT NULL,
  language      text,
  score         int NOT NULL,
  video_watched_seconds int,
  created_at    timestamptz NOT NULL DEFAULT now()
);
-- settings: refresher_code (set in Admin; empty = refreshers closed)
CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text);
