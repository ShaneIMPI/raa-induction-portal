# RA&A Site Induction Portal

Staff and contractor site induction for RA&A, first set up for **IKTVA 2027**:

- **Forum IKTVA 2027 — Forum & Exhibition** (Dhahran Expo, Dammam)
- **Gala Dinner IKTVA 2027** (Ithra, Dhahran)

Workers pick their event and language (English, Arabic or Hindi), work through the safety modules, pass a knowledge check (80%), sign on screen and get an induction card. Every completed induction is saved to a **Neon** Postgres database. The Admin page shows the register per event, exports CSV and lets you edit or add events.

Content source: *IKTVA Emergency Response Plan Rev 5 (23 Dec 2026)* and the *Dhahran Expo Draft Site Evacuation Plan A3 (23 Dec 2026)*.

---

## What's in the repo

```
api/
  _lib.js          shared database + admin-key helpers (creates tables automatically)
  events.js        GET events (public) · PUT / DELETE / reset (admin)
  inductions.js    POST a completed induction (public) · GET / DELETE register (admin)
db/
  schema.sql       reference copy of the database tables
public/
  index.html       page shell and styles
  js/app.js        the portal (induction flow, card, admin)
  js/content.js    ALL induction content: company procedures, quiz, both events (EN / AR / HI)
  js/i18n.js       button and label text (EN / AR / HI)
  img/             IMPI logo, Dhahran Expo evacuation drawings
package.json       one dependency: @neondatabase/serverless
vercel.json        serves /public, security headers
.env.example       the two settings you need
```

No build step and no framework: Vercel serves `public/` as-is and runs `api/` as serverless functions.

---

## One-time setup

### 1. GitHub
1. On github.com create a **private** repository, e.g. `raa-induction-portal`.
2. Click **Add file → Upload files**, then drag in **everything inside this folder** (the `api`, `db`, `public` folders and the loose files). Folders keep their structure when dragged in Chrome or Edge.
3. Click **Commit changes**.

### 2. Vercel project
1. vercel.com → **Add New → Project** → import the GitHub repo.
2. Framework preset: **Other**. Leave build settings empty. Click **Deploy**.

### 3. Neon database
1. In the Vercel project open **Storage → Create Database → Neon** (Serverless Postgres) and connect it to this project. Vercel adds `DATABASE_URL` for you.
   *Already have a Neon account?* Copy the connection string from Neon → **Connection Details** and add it in Vercel → **Settings → Environment Variables** as `DATABASE_URL`.
2. You don't need to run any SQL. The tables are created and the two IKTVA events are loaded the first time the site is opened.

### 4. Admin key
1. Vercel → **Settings → Environment Variables** → add `ADMIN_KEY` with a long random value (20+ characters). Keep it private.
2. **Deployments → … → Redeploy** so both settings take effect.

### 5. Check it
Open the site link. The yellow bar should say **TEST BUILD**; if it says **Offline test mode**, the database is not connected (check `DATABASE_URL` and redeploy). Do a test induction, then open **Admin** with your key and confirm the record is there. Delete the test record.

---

## Updating

- **Content change** (contacts, names, numbers, assembly points): edit `public/js/content.js` on GitHub (pencil icon) → Commit. Vercel redeploys in about 30 seconds.
  The database keeps its own copy of the events, so after changing an event in `content.js` open **Admin → Reset events to built-in defaults** to load the new version. (This replaces any edits made in Admin.)
- **Quick edits without code**: Admin → Events → **Edit**. You can change names, dates, status, contacts, assembly points and areas. Editing an English field replaces that field's Arabic and Hindi with English until it is translated in `content.js`.
- **New event**: Admin → **Add event (copy of current)**, or add a new object to `DEFAULT_EVENTS` in `content.js`.

## Safety induction video
- File: `public/induction.mp4` (about 8½ min, 1080p, ~25 MB). It is served at `/induction.mp4`.
- It is step 2 of every induction. **Next stays locked until the video has been watched to the end**, and skipping ahead is blocked. Pausing, rewinding and faster playback are allowed.
- The time the video finished is saved with each record (`video_completed_at`), shown on the worker's card and included in the CSV export. The server refuses a submission without it.
- **Replacing the video** (e.g. when the venue-photo version arrives): upload the new file to `public/` on GitHub with the **same name** `induction.mp4` → Commit. Nothing else changes.
- **Arabic or Hindi video**: add `public/induction-ar.mp4` (or `-hi`) and set `VIDEO.ar` / `VIDEO.hi` at the top of `public/js/content.js`. Until then, Arabic and Hindi users see the English video with a note.
- Photo credits required by the photo licences are in the site footer (`VIDEO_CREDITS` in `content.js`).
- The QR code and the original handover notes are in `docs/`. The QR opens `https://ra-a-site-induction-portal.vercel.app/#induction`. If the portal moves to another address, the QR must be regenerated.

## Text format in content.js
Every piece of text is either a plain string or `["English", "Arabic", "Hindi"]`. If the Arabic or Hindi entry is missing, English is shown.

## Placeholders still to fill
Shown in red on the site:
- Buddy, deputy, Operations Lead and Project Director names and mobiles
- RA&A alert channel, Aramco ECC and Medical Control numbers and talk groups
- Dhahran Expo and Ithra venue operations contacts; IMPI on-site mobiles
- Ithra assembly points, shelter areas and evacuation drawing (awaiting venue layouts)
- Saudi emergency numbers 911 / 997 / 998 to be verified locally

## Before go-live
- Certified review of the Arabic and Hindi translations (safety content).
- Assembly points AP1–AP5, RAP and CCP are **proposals** until approved by Aramco event command, Dhahran Expo and Saudi Civil Defence. Update when Floor Plan Rev J arrives.
- Agree data handling with RA&A (the register holds names, mobiles and signatures; Saudi PDPL applies). Only people with the admin key can see the register.
- RA&A to confirm ownership: per ERP Rev 5 §2, inductions are RA&A's responsibility; IMPI Secure International is appointed for disaster management only.

## Local testing (optional)
```
npm install
npx vercel dev        # needs .env.local with DATABASE_URL and ADMIN_KEY
```
Opening `public/index.html` directly from disk does not work (browsers block the scripts); serve the folder instead, e.g. `npx serve public`. Without the API it runs in offline test mode.
