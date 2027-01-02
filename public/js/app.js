import { LANGS, COMPANY, QUIZ, DEFAULT_EVENTS, VIDEO, VIDEO_CREDITS, SITE, VOICE } from "./content.js";
import { UI } from "./i18n.js";

/* ------------------------------------------------------------------ state */
const CARD_KEY = "raa-card";  // the person's own card, kept on their phone so "My card" still works after the page is closed (SOP-01: know your number)
const loadCard = () => { try { return JSON.parse(localStorage.getItem(CARD_KEY) || "null"); } catch { return null; } };
const saveCard = c => { try { c ? localStorage.setItem(CARD_KEY, JSON.stringify(c)) : localStorage.removeItem(CARD_KEY); } catch { } };
const S = { lang: "en", ev: null, step: 0, worker: {}, answers: {}, quizDone: false, score: 0, order: null, last: loadCard(), adminKey: null, videoMax: 0, videoWatched: 0, videoDoneAt: null, voiceAuto: true, refresh: null, view: null };
let events = [];
let online = false;            // true when the Neon API answers
const memRegister = [];        // offline test mode only

/* ---------------------------------------------------------------- helpers */
const $ = id => document.getElementById(id);
const app = $("app");
const li = () => Math.max(0, LANGS.findIndex(l => l.code === S.lang));
const tr = v => Array.isArray(v) ? (v[li()] || v[0] || "") : (v ?? "");
const t = (k, vars = {}) => tr(UI[k] || k).replace(/\{(\w+)\}/g, (_, x) => vars[x] ?? "");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tx = v => esc(tr(v));
const ph = v => { const s = tr(v); return /^\[.*\]$/.test(String(s).trim()) ? `<span class="ph">${esc(s)}</span>` : esc(s); };
const list = a => `<ul>${a.map(x => `<li>${tx(x)}</li>`).join("")}</ul>`;
const ev = () => events.find(e => e.id === S.ev) || events[0];
const quizFor = e => [...QUIZ, ...(e.quizExtra || [])];

function msg(title, body = "") {
  $("dlgBody").innerHTML = `<h3>${esc(title)}</h3>${body ? `<p>${body}</p>` : ""}`;
  $("dlgOk").textContent = t("ok");
  try { $("dlg").showModal(); } catch { $("dlg").setAttribute("open", ""); }
}
$("dlgOk").onclick = () => { try { $("dlg").close(); } catch { $("dlg").removeAttribute("open"); } };

async function api(path, opts = {}) {
  const headers = { "Content-Type": "application/json", ...(opts.headers || {}) };
  if (S.adminKey) headers["x-admin-key"] = S.adminKey;
  const r = await fetch(path, { ...opts, headers });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.error || r.statusText), { status: r.status });
  return data;
}

/* ------------------------------------------------------------ chrome / i18n */
function chrome() {
  const L = LANGS[li()];
  document.documentElement.lang = L.code;
  document.documentElement.dir = L.dir;
  const e = ev();
  $("bar").textContent = online ? t("testBar") : t("offlineBar");
  $("bar").className = "bar noprint" + (online ? "" : " off");
  $("bar").hidden = online && SITE.live;
  $("hEvent").textContent = e ? `${tr(e.name)} — ${tr(e.venue)}, ${tr(e.city)}` : "";
  $("hSub").textContent = e ? `${t("sub")} · ${e.dates}` : t("sub");
  $("nHome").textContent = t("navHome"); $("nInd").textContent = t("navInd"); $("nCard").textContent = t("navCard"); $("nBuddy").textContent = t("navBuddy"); $("nPlans").textContent = t("navPlans"); $("nAdmin").textContent = t("navAdmin");
  $("lLang").textContent = t("language"); $("lEv").textContent = t("event");
  $("langSel").innerHTML = LANGS.map(l => `<option value="${l.code}"${l.code === S.lang ? " selected" : ""}>${l.label}</option>`).join("");
  $("evSel").innerHTML = events.map(x => `<option value="${esc(x.id)}"${x.id === S.ev ? " selected" : ""}>${tx(x.name)}</option>`).join("");
  $("fText").textContent = t("footer");
  $("fTr").textContent = (S.lang === "en" ? "" : t("translationNote") + " ") + VIDEO_CREDITS;
}
$("langSel").onchange = () => { S.lang = $("langSel").value; chrome(); render(); };
$("evSel").onchange = () => selectEvent($("evSel").value);
function selectEvent(id) {
  if (id === S.ev) return;
  S.ev = id; S.refresh = null; S.step = 0; S.answers = {}; S.quizDone = false; S.order = null; S.worker = {}; S.videoMax = 0; S.videoWatched = 0; S.videoDoneAt = null;
  chrome(); render();
}

/* ----------------------------------------------------------------- blocks */
const lvlCards = () => `<div class="lvls">${COMPANY.alertLevels.map(l => `<div class="lv"><div class="${l.k}">${l.k} – ${tx(l.name)}<small>${tx(l.sub)}</small></div><div><span class="small muted">${t("triggers")}: ${tx(l.trig)}</span>${list(l.act)}</div></div>`).join("")}</div>`;

function areaRow(e) { return (e.areas || []).find(a => tr(a[0]) === tr(findArea(e)?.[0])); }
function findArea(e, idx = S.worker.areaIdx) { return idx == null || idx === "" ? null : (e.areas || [])[+idx]; }
const sheetFig = (e, code, mine) => { const sh = (e.sheets || []).find(x => x[0] === code); if (!sh) return "";
  return `<a class="sheet${mine ? " mine" : ""}" href="${esc(sh[1])}.jpg" target="_blank" rel="noopener"><img src="${esc(sh[1])}-view.jpg" alt="${esc(sh[0])} ${tx(sh[2])}" loading="lazy"><span><b class="ltr">${esc(sh[0])} · ${tx(sh[2])}</b><span style="padding:0;background:none">${t("tapZoom")}</span></span></a>`; };
function sheetsBlock(e, a) {
  if (!(e.sheets || []).length) return "";
  const mine = a ? (a[4] || []) : (e.areas || []).length ? [] : e.sheets.map(x => x[0]);
  let h = "";
  if (mine.length) h += `<h3 style="margin-top:20px">${(e.areas || []).length ? t("mySheet") : t("mySheets")}</h3><p class="small">${t("sheetHow")}</p><div class="sheets${mine.length > 1 ? " two" : ""}">${mine.map(c => sheetFig(e, c, !!a)).join("")}</div>`;
  const rest = e.sheets.filter(x => !mine.includes(x[0]));
  if (rest.length) h += mine.length ? `<details class="more"><summary>${t("allSheets")} (${rest.length})</summary><div class="sheets">${rest.map(x => sheetFig(e, x[0])).join("")}</div></details>`
    : `<h3 style="margin-top:20px">${t("allSheets")}</h3><p class="small">${t("sheetHow")}</p><div class="sheets two">${rest.map(x => sheetFig(e, x[0])).join("")}</div>`;
  return h;
}

function evacBlock(e, { compact = false, idx } = {}) {
  const a = idx === undefined ? findArea(e) : findArea(e, idx);
  let h = "";
  if (a) h += `<div class="myap"><div><b>${t("yourArea")}</b><span style="font-size:17px">${tx(a[0])}</span></div><div><b>${t("primaryAP")}</b><span class="ltr">${apT(a[1])}</span></div><div><b>${t("altAP")}</b><span class="ltr">${apT(a[2])}</span></div></div><div class="rule"><b>${t("aerial")}:</b> ${tx(a[3])}</div>`;
  if (compact) return h;
  if (e.shelterRule !== false) h += `<div class="rule">${tx(COMPANY.goldenRule)}</div>`;
  h += `<p>${tx(e.shelterNote)}</p>`;
  if (e.shelters?.length) h += `<h3 style="margin-top:20px">${t("shelterTitle")}</h3><table class="stack"><thead><tr><th>${t("shelterArea")}</th><th>${t("shelterType")}</th></tr></thead><tbody>${e.shelters.map(r => `<tr><td><b>${tx(r[0])}</b></td><td>${r[1] === 1 ? `<b>${t("shelterP")}</b>` : t("shelterS")}</td></tr>`).join("")}</tbody></table>`;
  h += sheetsBlock(e, a);
  if (e.routes?.length) h += `<h3 style="margin-top:20px">${t("routesTitle")}</h3>${list(e.routes)}`;
  if (e.maps?.length) h += `<h3 style="margin-top:20px">${t("mapsTitle")}</h3><div class="maps">${e.maps.map(m => `<a href="${esc(m[0])}" target="_blank" rel="noopener"><img src="${esc(m[0])}" alt="${tx(m[1])}" loading="lazy"><span>${tx(m[1])} · ${t("openMap")}</span></a>`).join("")}</div>`;
  if (e.planPdf) h += `<p><a class="btn ghost" href="${esc(e.planPdf)}" target="_blank" rel="noopener" download>📄 ${t("a3Plan")}</a></p>`;
  h += `<p class="small muted">${tx(e.mapNote)}</p>`;
  if (e.areas?.length) h += `<h3 style="margin-top:20px">${t("allAreas")}</h3><div class="scroll"><table class="stack"><thead><tr><th>${t("area")}</th><th>${t("primaryAP")}</th><th>${t("altAP")}</th><th>${t("aerial")}</th></tr></thead><tbody>${e.areas.map(r => `<tr class="${r === a ? "mine" : ""}"><td><b>${tx(r[0])}</b></td><td class="ltr"><b>${esc(r[1])}</b></td><td class="ltr">${esc(r[2])}</td><td>${tx(r[3])}</td></tr>`).join("")}</tbody></table></div>`;
  h += `<h3 style="margin-top:20px">${t("apTitle")}</h3><table class="stack"><thead><tr><th>${t("point")}</th><th>${t("location")}</th><th>${t("serves")}</th>${e.assembly.some(r => r[3]) ? `<th>${t("apStatus")}</th>` : ""}</tr></thead><tbody>${e.assembly.map(r => `<tr class="${/^Do not use/.test(tr(r[3] || "")) ? "apx" : ""}"><td class="ltr"><b>${esc(r[0])}</b></td><td>${ph(r[1])}</td><td>${tx(r[2])}</td>${e.assembly.some(x => x[3]) ? `<td>${r[3] ? tx(r[3]) : ""}</td>` : ""}</tr>`).join("")}</tbody></table>`;
  if (e.apNote) h += `<div class="rule y">${tx(e.apNote)}</div>`;
  h += `<h3 style="margin-top:20px">${t("hazTitle")}</h3>${list(e.hazards || [])}`;
  return h;
}

/* ---------------------------------------------------------------- modules */
function modules() {
  const e = ev(), ws = S.worker.workstream;
  return [
    { k: "m_details", kind: "details" },
    { k: "m_video", kind: "video" },
    { k: "m_welcome", html: () => `<h2>${t("welcomeTo")} ${tx(e.name)}</h2><p>${t("welcomeIntro")}</p>
      <div class="facts"><div><b>${t("client")}</b>${esc(e.client)}</div><div><b>${t("venue")}</b>${tx(e.venue)}, ${tx(e.city)}</div><div><b>${t("dates")}</b><span class="ltr">${esc(e.dates)}</span></div></div>
      <h3>${t("programme")}</h3><table class="stack"><tbody>${(e.periods || []).map(p => `<tr><td><b>${tx(p[0])}</b></td><td class="ltr">${esc(p[1])}</td></tr>`).join("")}</tbody></table>
      <div class="rule y">${t("boundary", { c: tx(e.control) })}</div>` },
    { k: "m_site", html: () => `<h2>${t("m_site")}</h2>${list(COMPANY.site)}<h3>${t("secTitle")}</h3>${list(COMPANY.security)}` },
    { k: "m_ppe", html: () => `<h2>${t("m_ppe")}</h2>${list(COMPANY.ppe)}` },
    { k: "m_permits", html: () => `<h2>${t("m_permits")}</h2>${list(COMPANY.permits)}
      <h3 style="margin-top:20px">${t("wsTitle")}${ws != null ? ` — ${t("wsMine")}` : ""}</h3>
      <table class="stack"><thead><tr><th>${t("wsCol")}</th><th>${t("risks")}</th><th>${t("controls")}</th></tr></thead><tbody>${e.workstreams.map((w, i) => `<tr class="${String(i) === String(ws) ? "mine" : ""}"><td><b>${tx(w[0])}</b></td><td>${tx(w[1])}</td><td>${tx(w[2])}</td></tr>`).join("")}</tbody></table>` },
    { k: "m_report", html: () => `<h2>${t("m_report")}</h2>${list(COMPANY.stopwork)}<h3>${t("howReport")}</h3>${list(COMPANY.report)}` },
    { k: "m_alerts", html: () => `<h2>${t("m_alerts")}</h2><p>${t("alertsIntro")}</p>${lvlCards()}<div class="rule y">${tx(COMPANY.alertRule)}</div>` },
    { k: "m_escal", html: () => `<h2>${t("m_escal")}</h2><div class="flow">${COMPANY.escalation.map((s, i) => `<div><b>${i + 1}. ${tx(s[0])}</b><span class="small">${tx(s[1])}</span></div>`).join("")}</div>
      <h3 style="margin-top:22px">${t("ladder")}</h3><table class="stack"><thead><tr><th>${t("level")}</th><th>${t("role")}</th><th>${t("resp")}</th></tr></thead><tbody>${COMPANY.ladder.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${tx(r[1])}</td><td>${tx(r[2])}</td></tr>`).join("")}</tbody></table>
      <div class="rule">${t("directLine", { c: tx(e.control) })}</div>` },
    { k: "m_emerg", html: () => `<h2>${t("m_emerg")}</h2><div class="rule">${tx(COMPANY.goldenRule)}</div>${COMPANY.securityUpdate ? `<div class="card upd"><h3>⚠️ ${tx(COMPANY.securityUpdate.title)}</h3>${list(COMPANY.securityUpdate.items)}</div>` : ""}<div class="grid2">${COMPANY.emergency.map(c => `<div class="card"><h3>${tx(c.t)}</h3>${list(c.items)}</div>`).join("")}</div>` },
    { k: "m_evac", html: () => `<h2>${t("m_evac")} — ${tx(e.venue)}</h2>${evacBlock(e)}` },
    { k: "m_headcount", html: () => headcountHTML(e) },
    { k: "m_buddy", html: () => buddyHTML() },
    { k: "m_contacts", html: () => `<h2>${t("contactsTitle")}</h2><table class="stack"><thead><tr><th>${t("who")}</th><th>${t("number")}</th><th>${t("notes")}</th></tr></thead><tbody>${e.contacts.map(c => `<tr><td>${tx(c[0])}</td><td class="ltr"><b>${ph(c[1])}</b></td><td>${ph(c[2])}</td></tr>`).join("")}</tbody></table><p class="small muted">${t("verifyNote")}</p><h3 style="margin-top:20px">${t("legalTitle")}</h3>${list(COMPANY.legal)}` },
    { k: "m_quiz", kind: "quiz" },
    { k: "m_sign", kind: "sign" }
  ].filter(m => !S.refresh || (m.kind !== "details" && m.kind !== "sign"));  // refresher: details already on file, no new signature
}

/* ---------------------------------------- SOP-01 headcount and SOP-02 buddy system */
const apT = v => Array.isArray(v) ? tx(v) : esc(v);
const numOf = v => String(v ?? "").replace(/^RAA-0*/i, "");
function headcountHTML(e) {
  const H = COMPANY.headcount, a = findArea(e);
  return `<h2>${t("m_headcount")}</h2><p>${tx(H.intro)}</p>
    ${a ? `<div class="rule y"><b>${t("hcNearest")}:</b> <span class="ltr">${apT(a[1])}</span>${a[2] && a[2] !== "—" ? ` (${t("altAP")}: <span class="ltr">${apT(a[2])}</span>)` : ""}</div>` : ""}
    ${e.mainAP ? `<div class="rule y"><b>${t("hcMain")}:</b> ${tx(e.mainAP)}${e.rollcall ? `<br>${tx(e.rollcall)}` : ""}</div>` : ""}
    <h3>${t("hcSteps")}</h3><div class="flow">${H.steps.map((x, i) => `<div><b>${i + 1}. ${tx(x[0])}</b><span class="small">${tx(x[1])}</span></div>`).join("")}</div>
    <h3 style="margin-top:20px">${t("hcMarks")}</h3><table class="plain"><tbody>${H.marks.map(m => `<tr><td style="width:3em;font-size:20px"><b>${m[0]}</b></td><td>${tx(m[1])}</td></tr>`).join("")}</tbody></table>
    <div class="rule" style="margin-top:16px">${tx(H.aerial)}</div>
    <h3>${t("hcBefore")}</h3>${list(H.before)}`;
}
function buddyHTML() {
  const B = COMPANY.buddy, [cNo, cBud] = t("bTable").split("|");
  return `<h2>${t("m_buddy")}</h2><div class="rule y">${tx(B.stop)}</div><p>${tx(B.why)}</p>
    <h3>${t("bPrio")}</h3><ol>${B.priorities.map(x => `<li>${tx(x)}</li>`).join("")}</ol>
    <h3>${t("bFindT")}</h3><p>${tx(B.find)}</p>
    <table class="plain" style="max-width:420px"><thead><tr><th>${cNo}</th><th>${cBud}</th></tr></thead><tbody>
     <tr><td class="ltr"><b>1</b></td><td class="ltr">2</td></tr><tr><td class="ltr"><b>2</b></td><td class="ltr">1 · 3</td></tr><tr><td class="ltr"><b>7</b></td><td class="ltr">6 · 8</td></tr><tr><td><b>${t("bLast")}</b></td><td>${t("bAbove")}</td></tr></tbody></table>
    <p style="margin-top:10px"><b>${tx(B.example)}</b></p>
    <h3>${t("bBeforeT")}</h3>${list(B.before)}<h3>${t("bDuringT")}</h3>${list(B.during)}<h3>${t("bRollT")}</h3>${list(B.rollcall)}
    <h3>${t("bMissingT")}</h3><p>${tx(B.missing)}</p>
    <h3>${t("bSearchT")}</h3><div class="grid2"><div class="card"><h3>✓ ${t("bDoT")}</h3>${list(B.searchDo)}</div><div class="card"><h3>✗ ${t("bNeverT")}</h3>${list(B.searchNever)}</div></div>
    <h3 style="margin-top:20px">${t("bFoundT")}</h3><div class="flow">${B.found.map((x, i) => `<div><b>${i + 1}. ${tx(x[0])}</b><span class="small">${tx(x[1])}</span></div>`).join("")}</div>
    <h3 style="margin-top:20px">${t("bMsgT")}</h3><pre class="msgfmt" dir="ltr">${esc(B.whatsapp)}</pre><p class="small muted" dir="ltr">${t("bExample")}: ${esc(B.whatsappEx)}</p>
    <div class="rule">${tx(B.scope)}</div>`;
}

/* ------------------------------------------------------------------ views */
function vHome() {
  const e = ev();
  app.innerHTML = `<div class="hero"><div>
    <h1>${t("homeTitle")}</h1>
    <p style="font-size:18px">${t("homeIntro", { p: COMPANY.passMark })}</p>
    <h3>${t("chooseEvent")}</h3>
    <div class="evpick">${events.map(x => `<button data-ev="${esc(x.id)}" class="${x.id === e.id ? "on" : ""}"><b>${tx(x.name)}</b>${tx(x.venue)}, ${tx(x.city)}<br><span class="small muted ltr">${esc(x.dates)}</span></button>`).join("")}</div>
    <div class="facts"><div><b>${t("command")}</b>${tx(e.control)}</div><div><b>${t("status")}</b>${esc(e.status)}</div></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="red" id="go">${S.step > 0 ? t("cont") : t("start")}</button>${S.last ? `<button class="ghost" id="mc">${t("viewCard")}</button>` : ""}<button class="ghost" id="rf">🔁 ${t("refBtn")}</button></div>
    <p class="small muted" style="margin-top:12px">${t("noAccess")}</p></div>
    <div>${lvlCards()}</div></div>`;
  app.querySelectorAll("[data-ev]").forEach(b => b.onclick = () => selectEvent(b.dataset.ev));
  $("go").onclick = () => location.hash = "induction";
  if (S.last) $("mc").onclick = () => location.hash = "card";
  $("rf").onclick = () => location.hash = "refresher";
}

function vInduction() {
  const mods = modules(), i = Math.min(S.step, mods.length - 1), m = mods[i];
  const pct = Math.round(i / (mods.length - 1) * 100);
  app.innerHTML = `<div class="prog"><i style="width:${pct}%"></i></div>
    <div class="steps" id="steps">${mods.map((x, j) => `<button data-j="${j}" class="${j === i ? "on" : j < S.step ? "done" : ""}" ${j > S.step ? "disabled" : ""}>${j + 1}. ${t(x.k)}</button>`).join("")}</div>
    ${S.refresh ? `<div class="rule y" style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><span>🔁 ${t("refBanner", { n: `<b class="ltr">${esc(numOf(S.refresh.rec.raa_no))}</b>`, name: `<b>${esc(S.refresh.rec.name)}</b>` })}</span><button class="ghost" id="refStop">${t("refCancel")}</button></div>` : ""}
    ${voiceBar(m.k)}<div class="card mod" id="mod"></div>
    <div class="nav2"><button class="ghost" id="back" ${i === 0 ? "disabled" : ""}>${t("back")}</button><button class="red" id="next">${i === mods.length - 1 ? (S.refresh ? t("refFinish") : t("submit")) : t("next")}</button></div>`;
  if (S.refresh) $("refStop").onclick = () => { resetRun(); location.hash = "home"; };
  const box = $("mod");
  if (m.kind === "details") renderDetails(box);
  else if (m.kind === "quiz") renderQuiz(box);
  else if (m.kind === "sign") renderSign(box);
  else if (m.kind === "video") renderVideo(box);
  else box.innerHTML = m.html() + `<label class="o" style="display:flex;gap:10px;margin-top:20px;font-weight:600;font-size:16px"><input type="checkbox" id="ack" style="width:22px;height:22px;flex:none"> ${t("ack")}</label>`;
  const voA = $("voA");
  if (voA) {
    voA.onerror = () => { const b = voA.closest(".vo"); if (b) b.remove(); };  // recording not uploaded yet
    $("voAuto").onchange = e => { S.voiceAuto = e.target.checked; if (S.voiceAuto) voA.play().catch(() => { }); else voA.pause(); };
    // Plays straight away when the page was opened by a tap (Next, Back, a step, the language list).
    // Browsers block sound on a fresh page load with no tap; then the play button is there.
    if (S.voiceAuto) voA.play().catch(() => { });
  }
  app.querySelectorAll("#steps button").forEach(b => b.onclick = () => { S.step = +b.dataset.j; render(); });
  $("steps").querySelector(".on")?.scrollIntoView({ block: "nearest", inline: "center" });
  $("back").onclick = () => { S.step = i - 1; render(); scrollTo(0, 0); };
  $("next").onclick = async () => {
    if (m.kind === "details") { if (!saveDetails()) return; }
    else if (m.kind === "quiz") { if (!S.quizDone) { gradeQuiz(); return; } if (S.refresh && i === mods.length - 1) { await finishRefresher(); return; } }
    else if (m.kind === "sign") { await submit(); return; }
    else if (m.kind === "video") { if (!S.videoDoneAt) { msg(t("m_video"), t("videoLocked")); return; } }
    else if (!$("ack").checked) { msg(t("confirmTitle"), t("confirmMsg")); return; }
    S.step = i + 1; render(); scrollTo(0, 0);
  };
}

/* voice-over player for the current page, in the chosen language */
function voiceSrc(k) {
  const f = VOICE.pages[k]; if (!f || !VOICE.langs.includes(S.lang) || (VOICE.waiting || []).some(w => w === k || w === `${S.ev}/${k}`)) return null;
  if (f.startsWith("event/")) return VOICE.events.includes(S.ev) ? `/audio/${S.lang}/${S.ev}/${f.slice(6)}.mp3` : null;
  return `/audio/${S.lang}/${f}.mp3`;
}
function voiceBar(k) {
  const src = voiceSrc(k); if (!src) return "";
  return `<div class="vo"><span>🔊 ${t("listen")}</span><audio id="voA" controls preload="auto" src="${src}"></audio><label class="voauto"><input type="checkbox" id="voAuto"${S.voiceAuto ? " checked" : ""}> ${t("autoPlay")}</label></div>`;
}

const FIELDS = ["first", "surname", "mobile", "email", "department", "hotelName", "hotel", "employer", "role", "workstream", "area", "supervisor", "accred"];
const LABEL = k => t(k === "mobile" ? "f_contact" : k === "area" ? "workArea" : "f_" + k);
function renderDetails(box) {
  const e = ev(), w = S.worker;
  const fld = k => {
    if (k === "workstream") return `<select id="f_${k}"><option value="">${t("select")}</option>${e.workstreams.map((x, i) => `<option value="${i}"${String(w.workstream) === String(i) ? " selected" : ""}>${tx(x[0])}</option>`).join("")}</select>`;
    if (k === "area" && !(e.areas || []).length) return `<input id="f_area" type="text" value="${esc(w.areaText || "")}" placeholder="${t("areaPh")}" maxlength="120" required>`;
    if (k === "area") return `<select id="f_${k}"><option value="">${t("select")}</option>${e.areas.map((x, i) => `<option value="${i}"${String(w.areaIdx) === String(i) ? " selected" : ""}>${tx(x[0])}</option>`).join("")}</select>`;
    const type = k === "mobile" ? "tel" : k === "email" ? "email" : "text";
    const ac = { first: "given-name", surname: "family-name", mobile: "tel", email: "email" }[k] || "off";
    const ph = k === "mobile" ? ` placeholder="+966 5X XXX XXXX" dir="ltr"` : k === "email" ? ` dir="ltr"` : "";
    return `<input id="f_${k}" type="${type}" value="${esc(w[k] || "")}" autocomplete="${ac}" maxlength="${k === "email" ? 160 : 120}"${ph} required>`;
  };
  const keys = FIELDS;
  box.innerHTML = `<h2>${t("m_details")}</h2><p class="muted">${t("detailsIntro")}</p>
    <form class="form" onsubmit="return false">${keys.map(k => `<div><label for="f_${k}">${LABEL(k)}${k === "accred" ? "" : ' <span class="req">*</span>'}</label>${fld(k)}</div>`).join("")}</form>
    ${online ? "" : `<p class="small muted" style="margin-top:14px">${t("testNote")}</p>`}`;
}
function saveDetails() {
  const e = ev(), w = { ...S.worker }, miss = [];
  for (const k of FIELDS) {
    const el = $("f_" + k); if (!el) continue;
    const v = el.value.trim();
    if (k === "area") { if ((e.areas || []).length) w.areaIdx = v; else w.areaText = v; } else w[k] = v;
    if (k !== "accred" && !v) miss.push(LABEL(k));
  }
  if (miss.length) { msg(t("missingTitle"), `${t("missingMsg")} ${miss.map(esc).join(", ")}`); return false; }
  w.email = w.email.toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(w.email)) { msg(t("checkTitle"), t("badEmail")); return false; }
  if (w.mobile.replace(/\D/g, "").length < 7) { msg(t("checkTitle"), t("badMobile")); return false; }
  w.name = `${w.first} ${w.surname}`.replace(/\s+/g, " ").trim();
  w.workstreamName = tr(e.workstreams[+w.workstream]?.[0]) && e.workstreams[+w.workstream][0][0];
  w.areaName = (e.areas || []).length ? (w.areaIdx !== "" && w.areaIdx != null ? e.areas[+w.areaIdx]?.[0]?.[0] || "" : "") : (w.areaText || "").trim();
  S.worker = w; return true;
}

function renderVideo(box) {
  const src = VIDEO[S.lang] || VIDEO.en;
  const done = !!S.videoDoneAt;
  box.innerHTML = `<h2>${t("m_video")}</h2>
    <div class="induction-video" id="vwrap">
      <video id="inductionVideo" playsinline webkit-playsinline preload="metadata" src="${esc(src)}"
        disablepictureinpicture disableremoteplayback controlslist="nodownload noplaybackrate noremoteplayback nofullscreen"
        oncontextmenu="return false" style="width:100%;max-width:960px;aspect-ratio:16/9;border-radius:10px 10px 0 0;background:#000;display:block">${t("videoErr")}</video>
      <div class="vbar">
        <button type="button" id="vPlay" class="vbtn">▶ ${t("vPlay")}</button>
        <button type="button" id="vBack" class="vbtn" title="${t("vBack")}">⟲ 10s</button>
        <div class="vprog" aria-hidden="true"><div id="vFill"></div></div>
        <span id="vTime" class="ltr vtime">0:00 / 0:00</span>
        <button type="button" id="vMute" class="vbtn" title="${t("vMute")}">🔊</button>
        <button type="button" id="vFull" class="vbtn" title="${t("vFull")}">⛶</button>
      </div>
      <p id="videoStatus" style="font-size:15px;margin-top:8px;font-weight:600">${done ? t("videoDone") : t("videoIntro", { m: VIDEO.minutes })}</p>
      ${done ? "" : `<p class="small muted">${t("videoNoSkip")}</p>`}
      ${!VIDEO[S.lang] && S.lang !== "en" ? `<p class="small muted">${t("videoLang")}</p>` : ""}
    </div>`;
  const v = $("inductionVideo"), btn = $("next"), wrap = $("vwrap");
  const fmt = x => { x = Math.max(0, Math.floor(x || 0)); return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, "0")}`; };
  let last = null;
  if (!done) btn.disabled = true;
  const paint = () => {
    $("vPlay").textContent = v.paused ? `▶ ${t("vPlay")}` : `❚❚ ${t("vPause")}`;
    $("vFill").style.width = v.duration ? `${Math.min(100, v.currentTime / v.duration * 100)}%` : "0";
    $("vTime").textContent = `${fmt(v.currentTime)} / ${fmt(v.duration)}`;
    $("vMute").textContent = v.muted ? "🔇" : "🔊";
  };
  const finish = () => {
    if (S.videoDoneAt) return;
    // only counts when (nearly) every second was actually played at normal speed
    if (!v.duration || S.videoWatched < v.duration * 0.95 || S.videoMax < v.duration - 2) return;
    S.videoDoneAt = new Date().toISOString();
    btn.disabled = false;
    $("videoStatus").textContent = t("videoDone");
  };
  v.addEventListener("loadedmetadata", () => { if (S.videoMax > 1 && !done) v.currentTime = S.videoMax; paint(); });
  v.addEventListener("seeking", () => {                                   // never ahead of what was watched
    if (!S.videoDoneAt && v.currentTime > S.videoMax + 0.5) v.currentTime = S.videoMax;
    last = null;
  });
  v.addEventListener("ratechange", () => { if (v.playbackRate !== 1) v.playbackRate = 1; });   // no speeding up
  v.addEventListener("timeupdate", () => {
    if (!S.videoDoneAt && !v.seeking) {
      const d = last == null ? 0 : v.currentTime - last;
      if (d > 0 && d <= 1.5 && v.playbackRate === 1) S.videoWatched += d;
      S.videoMax = Math.max(S.videoMax, Math.min(v.currentTime, S.videoMax + 1.5));
    }
    last = v.currentTime; paint();
  });
  v.addEventListener("play", () => { last = v.currentTime; paint(); });
  v.addEventListener("pause", paint);
  v.addEventListener("ended", () => { finish(); paint(); });
  $("vPlay").onclick = () => (v.paused ? v.play() : v.pause());
  v.onclick = () => (v.paused ? v.play() : v.pause());
  $("vBack").onclick = () => { v.currentTime = Math.max(0, v.currentTime - 10); };
  $("vMute").onclick = () => { v.muted = !v.muted; paint(); };
  $("vFull").onclick = () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => { });
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();        // iPhone: the skip guard above still applies
  };
  if (!S.videoVisHook) {                                                  // pause when the person leaves the page or app
    S.videoVisHook = true;
    document.addEventListener("visibilitychange", () => { const x = document.getElementById("inductionVideo"); if (document.hidden && x && !x.paused) x.pause(); });
  }
  paint();
}

function renderQuiz(box) {
  const Q = quizFor(ev());
  if (!S.order) S.order = Q.map(q => q[1].map((_, j) => j).sort(() => Math.random() - .5));
  box.innerHTML = `<h2>${t("m_quiz")}</h2><p>${t("quizIntro", { n: Q.length, p: COMPANY.passMark })}</p>${Q.map((q, i) => `<fieldset class="q" id="q${i}"><legend><b>${i + 1}. ${tx(q[0])}</b></legend>${S.order[i].map(j => `<label class="o"><input type="radio" name="q${i}" value="${j}"${S.answers[i] === j ? " checked" : ""}${S.quizDone ? " disabled" : ""}> ${tx(q[1][j])}</label>`).join("")}</fieldset>`).join("")}
    ${S.quizDone ? `<div class="rule y">${t("passedLine", { s: S.score })}</div>` : ""}`;
  box.querySelectorAll("input[type=radio]").forEach(r => r.onchange = () => { S.answers[r.name.slice(1)] = +r.value; });
  if (!S.quizDone) $("next").textContent = t("check");
}
function gradeQuiz() {
  const Q = quizFor(ev()); let right = 0, un = 0;
  Q.forEach((q, i) => { const a = S.answers[i], el = $("q" + i); el.classList.remove("ok", "bad"); if (a == null) { un++; return; } if (a === q[2]) { right++; el.classList.add("ok"); } else el.classList.add("bad"); });
  if (un) { msg(t("notDone"), t("unanswered", { n: un })); return; }
  const sc = Math.round(right / Q.length * 100); S.score = sc;
  if (sc >= COMPANY.passMark) { S.quizDone = true; msg(t("passed", { s: sc }), t("passedMsg")); render(); }
  else { S.answers = {}; S.order = null; msg(t("failed", { s: sc }), t("failedMsg", { p: COMPANY.passMark })); }
}

let sigDirty = false;
function renderSign(box) {
  const e = ev(), w = S.worker; sigDirty = false;
  box.innerHTML = `<h2>${t("declTitle")}</h2><p>${t("declIntro", { n: `<b>${esc(w.name)}</b>`, e: `<b>${esc(w.employer)}</b>`, ev: `<b>${tx(e.name)}</b>` })}</p>${list(COMPANY.declaration)}
    <label style="margin-top:16px">${t("signHere")}</label><canvas id="sig" class="sig" aria-label="Signature"></canvas>
    <div style="display:flex;gap:10px;margin-top:8px;flex-wrap:wrap"><button class="ghost" id="clr">${t("clearSig")}</button><span class="small muted ltr" style="align-self:center">${new Date().toLocaleString()}</span></div>`;
  const c = $("sig"), x = c.getContext("2d");
  const r = c.getBoundingClientRect(); c.width = Math.round(r.width); c.height = Math.round(r.height);
  x.lineWidth = 2.4; x.lineCap = "round"; x.strokeStyle = "#0d2150";
  let on = false; const p = v => { const b = c.getBoundingClientRect(); return [v.clientX - b.left, v.clientY - b.top]; };
  c.onpointerdown = v => { on = true; c.setPointerCapture(v.pointerId); x.beginPath(); x.moveTo(...p(v)); };
  c.onpointermove = v => { if (!on) return; x.lineTo(...p(v)); x.stroke(); sigDirty = true; };
  c.onpointerup = c.onpointercancel = () => on = false;
  $("clr").onclick = () => { x.clearRect(0, 0, c.width, c.height); sigDirty = false; };
}

async function submit() {
  if (!sigDirty) { msg(t("sigNeeded"), t("sigMsg")); return; }
  const e = ev(), w = S.worker;
  let sig = ""; try { sig = $("sig").toDataURL("image/png"); } catch { }
  const body = {
    event_id: e.id, name: w.name, first_name: w.first, surname: w.surname, email: w.email, department: w.department, hotel_room: w.hotel, hotel_name: w.hotelName,
    employer: w.employer, role: w.role,
    workstream: w.workstreamName || "", work_area: w.areaName || "", language: S.lang,
    supervisor: w.supervisor, mobile: w.mobile, accred: w.accred || "", score: S.score, signature: sig, video_completed_at: S.videoDoneAt, video_watched_seconds: Math.round(S.videoWatched)
  };
  const btn = $("next"); btn.disabled = true; btn.textContent = t("saving");
  let rec;
  try {
    if (online) rec = (await api("/api/inductions", { method: "POST", body: JSON.stringify(body) })).record;
    else {
      const d = new Date();
      rec = { ...body, raa_no: "T" + (memRegister.length + 1), id: `IND-${e.short || "EVT"}-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-T${String(memRegister.length + 1).padStart(3, "0")}`, created_at: d.toISOString() };
      memRegister.push(rec);
    }
  } catch (err) {
    btn.disabled = false; btn.textContent = t("submit");
    msg(t("saveFail"), t("saveFailMsg")); return;
  }
  S.last = { ...rec, email: w.email, signature: sig, areaIdx: w.areaIdx, eventId: e.id };
  saveCard(S.last);
  resetRun();
  location.hash = "card";
}
function resetRun() { S.step = 0; S.answers = {}; S.quizDone = false; S.worker = {}; S.order = null; S.videoMax = 0; S.videoWatched = 0; S.videoDoneAt = null; S.score = 0; S.refresh = null; }

/* ---------------------------------------- refresher: already inducted, go through it again (same number and certificate) */
function vRefresher() {
  const e = ev(), L = S.last || {};
  app.innerHTML = `<div class="card" style="max-width:720px"><h2>🔁 ${t("refTitle")}</h2><p>${t("refIntro")}</p>
    ${online ? `<form class="form" id="rf" onsubmit="return false">
      <div><label for="r_ev">${t("refEvent")}</label><select id="r_ev">${events.map(x => `<option value="${esc(x.id)}"${x.id === (L.eventId || e.id) ? " selected" : ""}>${tx(x.name)}</option>`).join("")}</select></div>
      <div><label for="r_no">${t("f_raano")}</label><input id="r_no" inputmode="numeric" placeholder="7" value="${esc(numOf(L.raa_no || ""))}" dir="ltr"></div>
      <div><label for="r_em">${t("f_email")}</label><input id="r_em" type="email" value="${esc(L.email || "")}" dir="ltr" autocomplete="email"></div>
      <div><label for="r_code">${t("refCode")}</label><input id="r_code" autocomplete="off" autocapitalize="characters" dir="ltr"><p class="small muted" style="margin:4px 0 0">${t("refCodeHelp")}</p></div>
    </form><div class="nav2"><button class="ghost" id="rBack">${t("back")}</button><button class="red" id="rGo">${t("refStart")}</button></div>` : `<p class="muted">${t("refOffline")}</p>`}</div>`;
  if (!online) return;
  $("rBack").onclick = () => location.hash = "home";
  $("rGo").onclick = async () => {
    const body = { action: "start", event_id: $("r_ev").value, no: $("r_no").value.trim(), email: $("r_em").value.trim().toLowerCase(), code: $("r_code").value.trim() };
    if (!body.no || !body.email || !body.code) { msg(t("missingTitle"), `${t("missingMsg")} ${[!body.no && t("f_raano"), !body.email && t("f_email"), !body.code && t("refCode")].filter(Boolean).join(", ")}`); return; }
    const btn = $("rGo"); btn.disabled = true;
    try {
      const r = await fetch("/api/refresher", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { btn.disabled = false; msg(t("refFail"), t("ref_" + (d.error || "no_match"))); return; }
      startRefresher(d.record, body);
    } catch { btn.disabled = false; msg(t("refFail"), t("refOffline")); }
  };
}
function startRefresher(rec, body) {
  resetRun();
  if (S.ev !== rec.event_id) selectEvent(rec.event_id, true);
  const e = ev();
  const ws = (e.workstreams || []).findIndex(w => w[0][0] === rec.workstream);
  const ai = (e.areas || []).findIndex(a => a[0][0] === rec.work_area);
  S.worker = { first: rec.first_name, surname: rec.surname, name: rec.name, email: rec.email, mobile: rec.mobile, department: rec.department, hotelName: rec.hotel_name, hotel: rec.hotel_room,
    employer: rec.employer, role: rec.role, supervisor: rec.supervisor, accred: rec.accred, workstream: ws >= 0 ? String(ws) : null, workstreamName: rec.workstream,
    areaIdx: ai >= 0 ? String(ai) : "", areaText: ai >= 0 ? "" : rec.work_area, areaName: rec.work_area };
  S.refresh = { rec, no: body.no, email: body.email, code: body.code };
  location.hash = "induction"; render(); scrollTo(0, 0);
}
async function finishRefresher() {
  const R = S.refresh, e = ev(), btn = $("next"); btn.disabled = true; btn.textContent = t("saving");
  try {
    const d = await api("/api/refresher", { method: "POST", body: JSON.stringify({ action: "complete", event_id: e.id, no: R.no, email: R.email, code: R.code, score: S.score, video_watched_seconds: Math.round(S.videoWatched), language: S.lang }) });
    const keep = S.last && S.last.id === R.rec.id ? S.last : null;  // same card already on this phone: keep it as it is
    S.last = { ...(keep || { ...R.rec, areaIdx: S.worker.areaIdx, eventId: R.rec.event_id }), refreshedAt: d.at, refreshers: d.refreshers };
    saveCard(S.last);
    resetRun(); location.hash = "card";
    setTimeout(() => msg(t("refDone"), t("refDoneMsg")), 300);
  } catch (err) { btn.disabled = false; btn.textContent = t("refFinish"); msg(t("saveFail"), t("saveFailMsg")); }
}

// turns an induction record from the database back into the card the person got at the end of the induction
function cardFrom(rec, info = {}) {
  const e = events.find(x => x.id === rec.event_id);
  const ai = e ? (e.areas || []).findIndex(a => a[0][0] === rec.work_area) : -1;
  return { ...rec, eventId: rec.event_id, areaIdx: ai >= 0 ? String(ai) : "", refreshers: info.refreshers || 0, refreshedAt: info.last || null };
}
function findHTML(open) {
  const L = S.last || {};
  return `<details class="findc"${open ? " open" : ""}><summary><b>${t("findTitle")}</b></summary><p class="small muted">${t("findIntro")}</p>
    ${online ? `<form class="form" id="ff"><div><label for="ff_em">${t("f_email")}</label><input id="ff_em" type="email" dir="ltr" autocomplete="email"></div>
    <div><label for="ff_no">${t("f_raano")}</label><input id="ff_no" dir="ltr" inputmode="numeric" placeholder="7" autocomplete="off"></div>
    <div><label for="ff_mob">${t("findMob")}</label><input id="ff_mob" type="tel" dir="ltr" autocomplete="tel"></div>
    <div><button class="red">${t("findBtn")}</button></div></form><div id="fres"></div>` : `<p class="muted">${t("bOffline")}</p>`}</details>`;
}
function wireFind() {
  const f = $("ff"); if (!f) return;
  f.onsubmit = async v => {
    v.preventDefault();
    const email = $("ff_em").value.trim(), no = $("ff_no").value.trim(), mobile = $("ff_mob").value.trim();
    if (!email || (!no && !mobile)) { $("fres").innerHTML = `<div class="rule">${t("findNeed")}</div>`; return; }
    $("fres").innerHTML = `<p class="muted">…</p>`;
    try {
      const d = await api("/api/inductions", { method: "POST", body: JSON.stringify({ action: "find", email, no, mobile }) });
      const use = rec => { S.view = null; S.last = { ...cardFrom(rec, d), email: rec.email }; saveCard(S.last); if (S.ev !== rec.event_id) selectEvent(rec.event_id, true); render(); scrollTo(0, 0); };
      if (d.records.length === 1) return use(d.records[0]);
      $("fres").innerHTML = `<p>${t("findPick")}</p>${d.records.map((r, i) => `<p><button class="ghost" data-pick="${i}">${tx((events.find(x => x.id === r.event_id) || {}).name || r.event_id)}</button></p>`).join("")}`;
      app.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => use(d.records[+b.dataset.pick]));
    } catch (err) { $("fres").innerHTML = `<div class="rule">${err.status === 404 || err.status === 400 ? t("findNone") : esc(err.message)}</div>`; }
  };
}

function vCard() {
  const r = S.view || S.last, adminView = !!S.view;
  if (!r) { app.innerHTML = `<div class="card" style="max-width:720px"><h2>${t("noCard")}</h2><p>${t("noCardMsg")}</p><button class="red" id="go">${t("start")}</button></div>
    <div class="card" style="max-width:720px;margin-top:18px">${findHTML(true)}</div>`; $("go").onclick = () => location.hash = "induction"; wireFind(); return; }
  const e = events.find(x => x.id === r.eventId) || ev();
  const a = r.areaIdx !== "" && r.areaIdx != null ? e.areas[+r.areaIdx] : null;
  const key = e.contacts.slice(0, 5);
  const apRow = a ? `<tr><td>${t("primaryAP")}</td><td><b class="ltr">${apT(a[1])}</b></td></tr><tr><td>${t("altAP")}</td><td class="ltr">${apT(a[2])}</td></tr><tr><td>${t("aerial")}</td><td>${tx(a[3])}</td></tr>` : "";
  app.innerHTML = `${adminView ? `<div class="card noprint" style="border-inline-start:6px solid var(--yel);margin-bottom:16px"><b>Admin reprint:</b> ${esc(r.name)} (No. ${esc(numOf(r.raa_no))}). Print or save it as PDF, then go back to Admin. This card is not saved on this phone. <p style="margin:10px 0 0"><button class="ghost" id="backAdm">← Back to Admin</button></p></div>` : ""}<h1 class="noprint">${adminView ? t("certificate") : t("doneTitle")}</h1>${adminView ? "" : `<p class="noprint">${t("doneIntro")}</p>`}
  <div class="grid2 cardgrid" style="align-items:start">
   <div class="cert">
    <div class="top"><div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><img class="clogo" src="/img/raa-logo-white.png" alt="RA&amp;A"><span>${t("certificate")}</span></div><span class="tag">${t("complete")}</span></div>
    <div class="cbody">
     ${r.raa_no ? `<div class="raano"><span>${t("raaNo")}</span><b class="ltr">${esc(numOf(r.raa_no))}</b></div>` : ""}
     <h2 class="cname">${esc(r.name)}</h2><p class="muted" style="margin-top:0">${esc(r.role)} · ${esc(r.employer)}</p>
     <p class="cstate">${t("certBody")}</p>
     <table class="ctab"><tbody>
      <tr><td>${t("event")}</td><td><b>${tx(e.name)}</b><br>${tx(e.venue)}${e.dates ? ` · <span class="ltr">${esc(e.dates)}</span>` : ""}</td></tr>
      ${r.department ? `<tr><td>${t("f_department")}</td><td>${esc(r.department)}</td></tr>` : ""}
      <tr><td>${t("f_workstream")}</td><td>${esc(r.workstream)}</td></tr>
      ${r.work_area ? `<tr><td>${t("workArea")}</td><td>${a ? tx(a[0]) : esc(r.work_area)}</td></tr>` : ""}
      ${a ? `<tr><td>${t("primaryAP")}</td><td><b class="ltr">${apT(a[1])}</b> · ${t("altAP")}: <span class="ltr">${apT(a[2])}</span></td></tr>` : ""}
      ${r.hotel_name || r.hotel_room ? `<tr><td>${t("f_hotelName")}</td><td>${esc(r.hotel_name || "")}${r.hotel_room ? ` · ${t("f_hotel")}: <span class="ltr">${esc(r.hotel_room)}</span>` : ""}</td></tr>` : ""}
      ${e.mainAP ? `<tr><td>${t("hcMain")}</td><td>${tx(e.mainAP)}</td></tr>` : ""}
      <tr><td>${t("score")}</td><td>${esc(r.score)}%</td></tr>
      <tr><td>${t("completed")}</td><td class="ltr">${esc(new Date(r.created_at).toLocaleString())}</td></tr>
      ${r.video_completed_at ? `<tr><td>${t("videoAt")}</td><td class="ltr">${esc(new Date(r.video_completed_at).toLocaleString())}</td></tr>` : ""}
      <tr><td>${t("recordId")}</td><td class="ltr"><b>${esc(r.id)}</b></td></tr>
      ${r.refreshedAt ? `<tr><td>${t("refLast")}</td><td class="ltr">${esc(new Date(r.refreshedAt).toLocaleString())}</td></tr>` : ""}
     </tbody></table>
     ${r.signature ? `<div class="csig"><img src="${r.signature}" alt="${t("signature")}"><div>${t("signature")} · ${esc(r.name)}</div></div>` : ""}
    </div>
    <div class="cfoot"><img src="img/impi-logo.png" alt="IMPI"><span>${t("footer")}</span></div>
   </div>
   <div class="pk">
    <p class="pkhint">✂ ${t("cutFold")}</p>
    <div class="pkcard">
     <div class="pkside pkfront">
      <div class="pkt"><span><img src="/img/raa-mark-white.png" alt="RA&amp;A">${t("pocket")}</span><span class="ltr">${esc(e.dates || "")}</span></div>
      <div class="pkin">
       <div class="pkhead">${r.raa_no ? `<div class="pknum ltr">${t("noShort")} ${esc(numOf(r.raa_no))}</div>` : ""}<div class="pkname">${esc(r.name)}</div></div>
       <div class="pkmeta">${tx(e.name)}<br>${esc(r.employer)}${r.work_area ? ` · ${a ? tx(a[0]) : esc(r.work_area)}` : ""}</div>
       ${a ? `<table class="pktab"><tbody>${apRow}</tbody></table>` : ""}
       ${r.raa_no ? `<div class="pkbud" id="pkBud"></div>` : ""}
       <div class="pkid ltr">${esc(r.id)}</div>
      </div>
     </div>
     <div class="pkside pkback">
      <div class="pkt"><span>${t("contactsTitle")}</span><span class="ltr">911</span></div>
      <div class="pkin"><table class="pktab"><tbody>${key.map(c => `<tr><td>${tx(c[3] || c[0])}</td><td class="ltr"><b>${ph(c[1])}</b></td></tr>`).join("")}</tbody></table>
       <div class="pkl4">${t("l4line")}</div></div>
     </div>
    </div>
   </div>
  </div>
  ${r.raa_no ? `<div class="card noprint" style="margin-top:18px"><h2>${t("bYourBuddies")}</h2><p class="small muted">${tx(COMPANY.buddy.find)}</p><div id="cardBud">${online ? "…" : `<p class="muted">${t("bOffline")}</p>`}</div></div>` : ""}
  ${(e.sheets || []).length ? `<div class="card noprint" style="margin-top:18px">${sheetsBlock(e, a).replace(/<details[\s\S]*<\/details>/, "")}<p style="margin-top:12px"><a class="btn ghost" href="#plans">${t("navPlans")} →</a></p></div>` : ""}
  <div class="nav2 noprint"><button class="ghost" id="pr">${t("print")}</button><button class="ghost" id="rfc">🔁 ${t("refTitle")}</button><button class="red" id="dn">${t("done")}</button></div>
  ${adminView ? "" : `<p class="small muted noprint" style="text-align:center">${t("cardKept")} <a href="#" id="rmCard">${t("cardRemove")}</a></p>
  <div class="card noprint" style="margin-top:18px">${findHTML(false)}</div>`}`;
  if (adminView) { $("backAdm").onclick = () => location.hash = "admin"; $("rfc").style.display = "none"; $("dn").onclick = () => location.hash = "admin"; }
  else { $("rmCard").onclick = v => { v.preventDefault(); saveCard(null); S.last = null; location.hash = "home"; }; wireFind(); }
  $("pr").onclick = () => { try { window.print(); } catch { } };
  $("rfc").onclick = () => location.hash = "refresher";
  if (online && r.raa_no && r.email) fetchBuddies(numOf(r.raa_no), r.email).then(d => {
    const b = $("cardBud"); if (b) b.innerHTML = budHTML(d);
    const pb = $("pkBud"); const s = p => p ? `<b class="ltr">${esc(numOf(p.no))}</b> ${esc(p.name)}${p.mobile ? ` <span class="ltr">${esc(p.mobile)}</span>` : ""}` : "—";
    if (pb) pb.innerHTML = `<div><span>${t("bBefore")}:</span> ${s(d.before)}</div><div><span>${t("bAfter")}:</span> ${s(d.after)}</div>`;
  }).catch(() => { const b = $("cardBud"); if (b) b.innerHTML = ""; });
  if (!adminView) $("dn").onclick = () => location.hash = "home";
}

/* ------------------------------------------------------------ work buddies */
const budBox = (label, p, empty) => `<div class="bud"><div class="k">${label}</div>${p ? `<div class="n ltr">${t("noShort")} ${esc(numOf(p.no))}</div><b>${esc(p.name)}</b>${p.department ? `<div class="small muted">${esc(p.department)}</div>` : ""}
  ${p.mobile ? `<a class="call ltr" href="tel:${esc(p.mobile.replace(/[^+\d]/g, ""))}">${t("bCall")} ${esc(p.mobile)}</a>` : ""}` : `<p class="small muted" style="margin:6px 0 0">${empty}</p>`}</div>`;
const budHTML = d => `<div class="buds">${budBox(t("bBefore"), d.before, t("bFirst"))}${budBox(t("bAfter"), d.after, t("bPending"))}</div>`;
async function fetchBuddies(no, email) { return api("/api/buddy", { method: "POST", body: JSON.stringify({ no, email }) }); }
function vBuddy() {
  const L = S.last || {};
  app.innerHTML = `<div class="card" style="max-width:720px"><h2>${t("bTitle")}</h2><p>${tx(COMPANY.buddy.find)}</p><p><b>${tx(COMPANY.buddy.example)}</b></p>
    ${online ? `<form class="form" id="bf"><div><label for="b_no">${t("f_raano")}</label><input id="b_no" dir="ltr" placeholder="7" inputmode="numeric" value="${esc(numOf(L.raa_no || ""))}" autocomplete="off"></div>
    <div><label for="b_em">${t("f_email")}</label><input id="b_em" type="email" dir="ltr" value="${esc(L.email || "")}" autocomplete="email"></div>
    <div><button class="red">${t("bFind")}</button></div></form><p class="small muted">${t("bIntro")}</p><div id="bres"></div>` : `<p class="muted">${t("bOffline")}</p>`}</div>`;
  if (!online) return;
  const go = async () => {
    const no = $("b_no").value.trim(), em = $("b_em").value.trim(); if (!no || !em) return;
    $("bres").innerHTML = `<p class="muted">…</p>`;
    try { const d = await fetchBuddies(no, em); $("bres").innerHTML = `<h3 style="margin-top:16px"><span class="ltr">${t("noShort")} ${esc(numOf(d.me.no))}</span> · ${esc(d.me.name)}</h3>${budHTML(d)}`; }
    catch (err) { $("bres").innerHTML = `<div class="rule">${err.status === 404 ? t("bNotFound") : esc(err.message)}</div>`; }
  };
  $("bf").onsubmit = v => { v.preventDefault(); go(); };
  if (L.raa_no && L.email) go();
}

/* ------------------------------------------------------------------ admin */
async function vAdmin() {
  if (!S.adminKey) {
    app.innerHTML = `<div class="card" style="max-width:460px" dir="ltr"><h2>Admin</h2><p class="muted">${online ? "Enter the admin key set in Vercel (ADMIN_KEY)." : "Offline test mode — any key opens the admin view."}</p>
      <form id="pf"><label for="pin">Admin key</label><input id="pin" type="password" autocomplete="current-password"><div style="margin-top:12px"><button class="red">Open admin</button></div></form></div>`;
    $("pf").onsubmit = async v => {
      v.preventDefault(); const k = $("pin").value.trim(); if (!k) return;
      if (!online) { S.adminKey = k; render(); return; }
      S.adminKey = k;
      try { await api("/api/inductions?event=" + encodeURIComponent(ev().id) + "&limit=1"); render(); }
      catch (e) { S.adminKey = null; msg("Access denied", e.status === 401 ? "That key is not correct." : esc(e.message)); }
    };
    return;
  }
  const e = ev();
  app.innerHTML = `<div dir="ltr"><h1>Admin — ${esc(tr(e.name))}</h1><p class="muted">${online ? "Connected to the Neon database." : "Offline test mode — records live in this page only."}</p>
    <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><h2 style="margin:0">Induction register <span class="muted" id="cnt"></span></h2>
     <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="srch" placeholder="Search name, number, email, room" style="width:220px"><button class="ghost" id="csv">Download CSV</button><button class="ghost" id="cpy">Copy CSV</button><button class="ghost" id="rf">Refresh</button></div></div>
     <div id="editBox"></div>${online ? `<p class="small muted" style="margin:10px 0 0">Need to correct someone's details (hotel room, contact number, supervisor…)? Use <b>Edit</b> on their row. Only Admin can do this, and every change is logged. <a href="#" id="edLog">Show change log</a></p><div id="edLogBox"></div>` : ""}
     <div class="scroll" style="margin-top:12px"><table class="stack" id="regT"><thead><tr><th>No.</th><th>Name</th><th>Email</th><th>Contact</th><th>Department</th><th>Hotel</th><th>Room</th><th>Employer</th><th>Role</th><th>Workstream</th><th>Area</th><th>Lang</th><th>Date / time</th><th>Score</th><th>Record ID</th><th></th></tr></thead><tbody><tr><td colspan="16">Loading…</td></tr></tbody></table></div></div>
    ${online ? `<div class="card" style="margin-top:18px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><h2 style="margin:0">Staff register: emergency check numbers and buddies <span class="muted" id="bcnt"></span></h2>
       <div style="display:flex;gap:8px;flex-wrap:wrap"><select id="bev" style="width:auto"><option value="">All events</option>${events.map(x => `<option value="${esc(x.id)}">${esc(tr(x.name))}</option>`).join("")}</select><input id="bsrch" placeholder="Search" style="width:160px"></div></div>
      <p class="muted">The master list for the roll call (SOP-01), in number order. Buddies are the numbers directly above (buddy up) and below (buddy down), across both events (SOP-02). People marked <b>off project</b> stay on the list with their number but are skipped for buddies. <b>Release</b> is for test entries only: it deletes that person&#39;s induction records and frees the number.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="ghost" id="bcsv">Download register (Excel)</button><button class="ghost" id="bwa">Copy roll call list for WhatsApp</button><button class="ghost" id="bpr">Print register (controllers)</button><button class="ghost" id="brc">Print roll call sheet</button></div>
      <div class="scroll" id="blist">Loading…</div></div>` : ""}
    ${online ? `<div class="card" style="margin-top:18px"><h2>🔁 Refresher</h2>
      <p class="muted">People who are already inducted can go through the video, pages and knowledge check again as a refresher (Home → Refresher). They need their number, the email they inducted with and this code. No new number and no new certificate; each refresher is logged here. Change the code whenever you like, for example daily. Leave it empty to close refreshers.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><div><label for="rcode">Refresher code (at least 4 letters or numbers)</label><input id="rcode" style="width:200px;text-transform:uppercase" autocomplete="off"></div><button class="red" id="rsave">Save code</button><span class="muted" id="rstate"></span></div>
      <div class="scroll" id="rlist" style="margin-top:12px">Loading…</div></div>` : ""}
    ${online ? `<div class="card" style="margin-top:18px"><h2>Reserved numbers</h2><p class="muted">Numbers 1 to 3 are kept for the people named here. When a person with that first name and surname does the induction, they get the number. Everyone else is numbered from 4 in the order they finish. Enter the names before these people do their induction. A person keeps one number for all events (matched by email).</p><div id="resv">Loading…</div></div>` : ""}
    <div class="card" style="margin-top:18px"><h2>Events</h2><p class="muted">Edits to English text replace that field's Arabic and Hindi with English until it is translated again (see README).</p>
     <table class="stack"><thead><tr><th>Event</th><th>Venue</th><th>Dates</th><th>Status</th><th></th></tr></thead><tbody>${events.map(x => `<tr><td><b>${esc(tr(x.name))}</b></td><td>${esc(tr(x.venue))}</td><td>${esc(x.dates)}</td><td>${esc(x.status)}</td><td><button class="ghost" data-ed="${esc(x.id)}">Edit</button></td></tr>`).join("")}</tbody></table>
     <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap"><button class="red" id="newEv">Add event (copy of current)</button>${online ? `<button class="ghost" id="resetEv">Reset events to built-in defaults</button>` : ""}<button class="ghost" id="lo">Sign out</button></div><div id="edit"></div></div></div>`;
  let rows = [];
  const draw = () => {
    const q = ($("srch").value || "").toLowerCase();
    const f = rows.filter(r => [r.id, r.raa_no, r.name, r.email, r.department, r.hotel_name, r.hotel_room, r.work_area, r.employer].join(" ").toLowerCase().includes(q));
    $("cnt").textContent = `(${f.length})`;
    $("regT").tBodies[0].innerHTML = f.length ? f.map(r => `<tr><td style="white-space:nowrap"><b>${esc(r.raa_no || "")}</b></td><td><b>${esc(r.name)}</b></td><td>${esc(r.email || "")}</td><td>${esc(r.mobile || "")}</td><td>${esc(r.department || "")}</td><td>${esc(r.hotel_name || "")}</td><td>${esc(r.hotel_room || "")}</td><td>${esc(r.employer)}</td><td>${esc(r.role)}</td><td>${esc(r.workstream)}</td><td>${esc(r.work_area)}</td><td>${esc(r.language)}</td><td>${esc(new Date(r.created_at).toLocaleString())}</td><td>${esc(r.score)}%</td><td class="small">${esc(r.id)}</td><td style="white-space:nowrap"><button class="ghost" data-card="${esc(r.id)}">Card</button> ${online ? `<button class="ghost" data-edit="${esc(r.id)}">Edit</button> ` : ""}<button class="ghost" data-del="${esc(r.id)}">Delete</button></td></tr>`).join("") : `<tr><td colspan="16" class="muted">No inductions yet for this event.</td></tr>`;
    app.querySelectorAll("[data-card]").forEach(b => b.onclick = async () => {
      b.disabled = true;
      try {
        const d = online ? await api("/api/inductions?id=" + encodeURIComponent(b.dataset.card)) : { record: memRegister.find(r => r.id === b.dataset.card) };
        S.view = cardFrom(d.record, d); location.hash = "card";
      } catch (err) { b.disabled = false; msg("Could not open the card", esc(err.message)); }
    });
    app.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => openEdit(rows.find(r => r.id === b.dataset.edit)));
    app.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => {
      if (b.dataset.confirm !== "1") { b.dataset.confirm = "1"; b.textContent = "Confirm delete"; b.classList.add("red"); return; }
      try { if (online) await api("/api/inductions?id=" + encodeURIComponent(b.dataset.del), { method: "DELETE" }); else memRegister.splice(memRegister.findIndex(r => r.id === b.dataset.del), 1); load(); } catch (err) { msg("Delete failed", esc(err.message)); }
    });
  };
  // Admin correction of a person's details. Hotel, contact and job details change on all their records; workstream and area on this one.
  const openEdit = r => {
    if (!r) return;
    const F = [["mobile", "Contact number", "tel"], ["hotel_name", "Hotel name"], ["hotel_room", "Hotel room number"], ["employer", "Employer"], ["department", "Department"], ["role", "Job title / role"], ["supervisor", "Supervisor"]];
    const opt = (list, cur) => { const names = list.map(x => tr(x[0] || x)); return (names.includes(cur) ? "" : `<option selected>${esc(cur || "")}</option>`) + names.map(n => `<option${n === cur ? " selected" : ""}>${esc(n)}</option>`).join(""); };
    $("editBox").innerHTML = `<div class="card" style="margin-top:14px;border-inline-start:6px solid var(--yel)"><h3 style="margin-top:0">Edit details: No. ${esc(r.raa_no || "")} · ${esc(r.name)}</h3>
      <p class="small muted">${esc(r.email || "")} · ${esc(r.id)}. Contact, hotel and job details are updated on all of this person's inductions (both events), and show on the staff register, roll call sheet, buddy lists and their card. Name, email and number can't be changed here.</p>
      <form class="form" id="edF" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">
        ${F.map(([k, l, ty]) => `<div><label for="ed_${k}">${l}</label><input id="ed_${k}" ${ty ? `type="${ty}" dir="ltr"` : ""} value="${esc(r[k] || "")}"></div>`).join("")}
        <div><label for="ed_workstream">Workstream (this event)</label><select id="ed_workstream">${opt(e.workstreams || [], r.workstream)}</select></div>
        <div><label for="ed_work_area">Work area (this event)</label><select id="ed_work_area">${opt(e.areas || [], r.work_area)}</select></div>
        <div style="grid-column:1/-1"><label for="ed_reason">Reason for the change (required, kept in the log)</label><input id="ed_reason" placeholder="e.g. Moved to room 501, asked by the person on WhatsApp"></div>
        <div style="grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap"><button class="red">Save changes</button><button type="button" class="ghost" id="edX">Cancel</button></div>
      </form><div id="edMsg"></div></div>`;
    $("editBox").scrollIntoView({ behavior: "smooth", block: "start" });
    $("edX").onclick = () => $("editBox").innerHTML = "";
    $("edF").onsubmit = async v => {
      v.preventDefault();
      const reason = $("ed_reason").value.trim();
      if (!reason) { $("edMsg").innerHTML = `<div class="rule">Please give a reason for the change.</div>`; $("ed_reason").focus(); return; }
      const changes = {};
      [...F.map(x => x[0]), "workstream", "work_area"].forEach(k => { const val = $("ed_" + k).value.trim(); if (val !== (r[k] || "")) changes[k] = val; });
      if (!Object.keys(changes).length) { $("edMsg").innerHTML = `<div class="rule">Nothing has changed.</div>`; return; }
      try {
        const d = await api("/api/inductions", { method: "PATCH", body: JSON.stringify({ id: r.id, changes, reason }) });
        $("editBox").innerHTML = `<div class="card" style="margin-top:14px;border-inline-start:6px solid #2e7d32"><b>Saved.</b> ${esc(r.name)}: ${d.changed.map(f => esc(f.replace("_", " "))).join(", ") || "no changes"}. The staff register, roll call sheet and their card now show the new details. If they keep their card on their phone, ask them to open My card → Find my card to refresh it.</div>`;
        load(); if (typeof loadBud === "function") loadBud();
      } catch (err) { $("edMsg").innerHTML = `<div class="rule">${esc(err.message)}</div>`; }
    };
  };
  if ($("edLog")) $("edLog").onclick = async v => {
    v.preventDefault();
    const box = $("edLogBox"); if (box.innerHTML) { box.innerHTML = ""; return; }
    try {
      const d = await api("/api/inductions?edits=1");
      box.innerHTML = d.edits.length ? `<div class="scroll"><table class="stack"><thead><tr><th>When</th><th>No.</th><th>Name</th><th>Field</th><th>Was</th><th>Now</th><th>Reason</th></tr></thead><tbody>${d.edits.map(x => `<tr><td>${esc(new Date(x.created_at).toLocaleString())}</td><td>${esc(x.raa_no || "")}</td><td>${esc(x.name || "")}</td><td>${esc(x.field)}</td><td>${esc(x.old_value || "")}</td><td><b>${esc(x.new_value || "")}</b></td><td>${esc(x.reason || "")}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">No changes yet.</p>`;
    } catch (err) { box.innerHTML = `<div class="rule">${esc(err.message)}</div>`; }
  };
  const load = async () => {
    try { rows = online ? (await api("/api/inductions?event=" + encodeURIComponent(e.id))).records : memRegister.filter(r => r.event_id === e.id); }
    catch (err) { rows = []; msg("Could not load register", esc(err.message)); }
    draw();
  };
  load();
  const loadRes = async () => {
    if (!online) return;
    try {
      const d = await api("/api/numbers");
      $("resv").innerHTML = `<table class="stack"><thead><tr><th>Number</th><th>First name</th><th>Surname</th><th>Status</th><th></th></tr></thead><tbody>${d.reserved.map(r => `<tr>
        <td><b>${esc(r.no)}</b></td><td><input id="rf${r.num}" value="${esc(r.first_name || "")}" ${r.email ? "disabled" : ""}></td><td><input id="rs${r.num}" value="${esc(r.surname || "")}" ${r.email ? "disabled" : ""}></td>
        <td class="small">${r.email ? `Issued to ${esc(r.email)}<br>${esc(new Date(r.claimed_at).toLocaleString())}` : "Waiting"}</td>
        <td>${r.email ? `<button class="ghost" data-rel="${r.num}">Release</button>` : `<button class="red" data-sv="${r.num}">Save</button>`}</td></tr>`).join("")}</tbody></table>
        <p class="small muted" style="margin-top:8px">Last number issued: <b>${esc(d.lastIssued || "none yet")}</b></p>`;
      app.querySelectorAll("[data-sv]").forEach(b => b.onclick = async () => {
        const n = b.dataset.sv; try { await api("/api/numbers", { method: "PUT", body: JSON.stringify({ num: +n, first_name: $("rf" + n).value, surname: $("rs" + n).value }) }); msg("Saved", `Number ${n} is kept for ${esc($("rf" + n).value)} ${esc($("rs" + n).value)}.`); loadRes(); } catch (err) { msg("Save failed", esc(err.message)); }
      });
      app.querySelectorAll("[data-rel]").forEach(b => b.onclick = () => releaseNo(b, b.dataset.rel));
    } catch (err) { $("resv").textContent = "Could not load reserved numbers: " + err.message; }
  };
  async function releaseNo(b, no) {
    if (b.dataset.confirm !== "1") { b.dataset.confirm = "1"; b.textContent = "Confirm: release and delete records"; b.classList.add("red"); return; }
    b.disabled = true;
    try {
      const d = await api("/api/numbers", { method: "PUT", body: JSON.stringify({ num: no, release: true }) });
      msg("Number released", `${esc(d.released)} is free again and ${d.recordsDeleted} induction record${d.recordsDeleted === 1 ? " was" : "s were"} deleted. The next new person gets <b>${esc(d.next)}</b>.`);
      loadRes(); loadBud(); load();
    } catch (err) { b.disabled = false; msg("Release failed", esc(err.message)); }
  }
  const loadRef = async () => {
    if (!online) return;
    try {
      const d = await api("/api/refresher");
      $("rcode").value = d.code || ""; $("rstate").textContent = d.code ? "Refreshers are open." : "Refreshers are closed (no code set).";
      $("rlist").innerHTML = d.list.length ? `<table class="stack"><thead><tr><th>Date and time</th><th>No.</th><th>Name</th><th>Event</th><th>Language</th><th>Score</th><th>Video watched</th></tr></thead><tbody>${d.list.map(r => `<tr><td>${esc(new Date(r.created_at).toLocaleString())}</td><td><b>${esc(r.no)}</b></td><td>${esc(r.name)}</td><td>${esc((events.find(x => x.id === r.event_id) || {}).short || r.event_id)}</td><td>${esc(r.language)}</td><td>${esc(r.score)}%</td><td>${esc(r.video_watched_seconds)} s</td></tr>`).join("")}</tbody></table>` : `<p class="muted">No refreshers yet.</p>`;
    } catch (err) { $("rlist").textContent = "Could not load the refresher log: " + err.message; }
  };
  loadRef();
  if (online) $("rsave").onclick = async () => {
    try { const d = await api("/api/refresher", { method: "PUT", body: JSON.stringify({ code: $("rcode").value }) }); msg("Saved", d.code ? `Refresher code set to <b>${esc(d.code)}</b>. Share it with supervisors.` : "Refreshers are now closed."); loadRef(); }
    catch (err) { msg("Not saved", esc(err.message)); }
  };
  loadRes();
  let blist = [];
  const bview = () => { const ev_ = $("bev").value, q = ($("bsrch").value || "").toLowerCase();
    return blist.filter(b => (!ev_ || (b.events || []).includes(ev_)) && [b.no, b.name, b.email, b.mobile, b.hotel_name, b.hotel_room, b.employer, b.department, b.work_area].join(" ").toLowerCase().includes(q)); };
  const evName = id => { const x = events.find(v => v.id === id); return x ? tr(x.short || x.name) : id; };
  const bud = (n, nm) => n ? `${n}${nm ? " " + nm : ""}` : "—";
  const drawBud = () => {
    const f = bview(); $("bcnt").textContent = `(${f.length})`;
    $("blist").innerHTML = f.length ? `<table class="stack" id="regB"><thead><tr><th>No.</th><th>Name</th><th>Surname</th><th>Contact number</th><th>Email</th><th>Hotel</th><th>Room</th><th>Employer</th><th>Department</th><th>Role</th><th>Supervisor</th><th>Work area</th><th>Events</th><th>Buddy up</th><th>Buddy down</th><th>Refreshers</th><th>Status</th><th></th></tr></thead><tbody>${f.map(b => `<tr${b.off_project ? ' style="opacity:.55"' : ""}>
      <td style="white-space:nowrap;font-size:18px"><b>${esc(b.no)}</b></td><td><b>${esc(b.first_name)}</b></td><td><b>${esc(b.surname)}</b></td><td style="white-space:nowrap">${esc(b.mobile)}</td><td>${esc(b.email)}</td><td>${esc(b.hotel_name)}</td><td>${esc(b.hotel_room)}</td>
      <td>${esc(b.employer)}</td><td>${esc(b.department)}</td><td>${esc(b.role)}</td><td>${esc(b.supervisor)}</td><td>${esc(b.work_area)}</td><td>${esc((b.events || []).map(evName).join(", "))}</td>
      <td style="white-space:nowrap">${esc(bud(b.buddy_up, b.buddy_up_name))}</td><td style="white-space:nowrap">${esc(bud(b.buddy_down, b.buddy_down_name))}</td><td>${b.refreshers ? `${b.refreshers} · last ${esc(new Date(b.last_refresher).toLocaleDateString())}` : "—"}</td><td>${b.off_project ? "Off project" : "On project"}</td>
      <td style="white-space:nowrap"><button class="ghost" data-off="${b.num}" data-v="${b.off_project ? 0 : 1}">${b.off_project ? "Back on project" : "Off project"}</button> <button class="ghost" data-brel="${esc(b.no)}">Release</button></td></tr>`).join("")}</tbody></table>` : `<p class="muted">No numbers issued yet.</p>`;
    app.querySelectorAll("[data-brel]").forEach(b => b.onclick = () => releaseNo(b, b.dataset.brel));
    app.querySelectorAll("[data-off]").forEach(b => b.onclick = async () => {
      try { await api("/api/numbers", { method: "PUT", body: JSON.stringify({ num: +b.dataset.off, off_project: b.dataset.v === "1" }) }); loadBud(); } catch (err) { msg("Update failed", esc(err.message)); }
    });
  };
  const loadBud = async () => {
    if (!online) return;
    try { blist = (await api("/api/buddy")).list; drawBud(); } catch (err) { $("blist").textContent = "Could not load the staff register: " + err.message; }
  };
  loadBud();
  if (online) {
    $("bev").onchange = drawBud; $("bsrch").oninput = drawBud;
    const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    const scope = () => $("bev").value ? evName($("bev").value) : "Forum IKTVA 2027 and Gala Dinner";
    $("bcsv").onclick = () => {
      const h = ["No.", "Name", "Surname", "Contact number", "Email", "Hotel name", "Hotel room", "Employer", "Department", "Role", "Supervisor", "Work area", "Events", "Buddy up (no.)", "Buddy up (name)", "Buddy down (no.)", "Buddy down (name)", "Status", "Inducted", "Refreshers", "Last refresher"];
      const rowsB = bview().map(b => [b.no, b.first_name, b.surname, b.mobile, b.email, b.hotel_name, b.hotel_room, b.employer, b.department, b.role, b.supervisor, b.work_area, (b.events || []).map(evName).join("; "), b.buddy_up, b.buddy_up_name, b.buddy_down, b.buddy_down_name, b.off_project ? "Off project" : "On project", b.inducted_at ? new Date(b.inducted_at).toLocaleString("en-GB") : "", b.refreshers || 0, b.last_refresher ? new Date(b.last_refresher).toLocaleString("en-GB") : ""]);
      const c = [h, ...rowsB].map(a => a.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + c], { type: "text/csv;charset=utf-8" })); a.download = `RAA-staff-register-${$("bev").value || "all"}.csv`; a.click();
    };
    $("bwa").onclick = async () => {
      // SOP-01 5.2: the list shared with staff is number and name only; contact details stay with the controllers
      const txt = `*RA&A emergency check numbers: ${scope()}* (${today()})\nFind your number. Your buddies are the numbers directly above and below yours.\n\n` + bview().map(b => `${b.no}. ${b.name}${b.off_project ? " (off project)" : ""}`).join("\n");
      try { await navigator.clipboard.writeText(txt); msg("Copied", "The roll call list (number and name only) is copied. Paste it into the RA&A WhatsApp groups."); } catch { msg("Copy this", `<textarea rows="12">${esc(txt)}</textarea>`); }
    };
    const printDoc = (title, body, landscape) => {
      const w = window.open("", "_blank"); if (!w) return msg("Pop-up blocked", "Allow pop-ups for this site, then try again.");
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>@page{size:A4 ${landscape ? "landscape" : "portrait"};margin:10mm}body{font:10px/1.3 Inter,Arial,sans-serif;color:#111}
        .hd{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #d7262c;padding-bottom:6px;margin-bottom:8px}.hd b{font-size:20px}.hd span{color:#d7262c}.hd img{height:38px}
        h1{font-size:14px;margin:0}table{width:100%;border-collapse:collapse}th,td{border:1px solid #888;padding:3px 4px;text-align:left;vertical-align:top}th{background:#0d2150;color:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
        tr{break-inside:avoid}.n{font-weight:800;font-size:12px;text-align:center;width:28px}.box{width:44px}.ft{margin-top:8px;font-size:9px;color:#333}.off{color:#888;text-decoration:line-through}</style></head><body>
        <div class="hd"><div><img src="${location.origin}/img/raa-logo-dark.png" alt="RA&amp;A" style="height:34px;display:block;margin-bottom:4px"><h1 style="display:inline">${esc(title)}</h1><div>${esc(scope())} · printed ${esc(today())} · CONFIDENTIAL: controllers only</div></div><img src="${location.origin}/img/impi-logo.png" alt="IMPI"></div>${body}
        <script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></body></html>`); w.document.close();
    };
    $("bpr").onclick = () => printDoc("Staff register (SOP-01)", `<table><thead><tr><th>No.</th><th>Name and surname</th><th>Contact number</th><th>Hotel and room</th><th>Employer / department</th><th>Supervisor</th><th>Work area</th><th>Buddy up</th><th>Buddy down</th></tr></thead><tbody>${bview().map(b => `<tr class="${b.off_project ? "off" : ""}"><td class="n">${esc(b.no)}</td><td><b>${esc(b.name)}</b>${b.off_project ? " (off project)" : ""}<br>${esc(b.email)}</td><td>${esc(b.mobile)}</td><td>${esc(b.hotel_name)}${b.hotel_room ? ", room " + esc(b.hotel_room) : ""}</td><td>${esc(b.employer)}${b.department ? " / " + esc(b.department) : ""}</td><td>${esc(b.supervisor)}</td><td>${esc(b.work_area)}</td><td>${esc(bud(b.buddy_up, b.buddy_up_name))}</td><td>${esc(bud(b.buddy_down, b.buddy_down_name))}</td></tr>`).join("")}</tbody></table>
      <div class="ft">Keep a printed copy with the controller, each deputy controller and the RA&amp;A site office grab bag. Personal details are not shared in the WhatsApp groups.</div>`, true);
    $("brc").onclick = () => printDoc("Roll call sheet (SOP-01, Appendix B)", `<p>Event / area: ______________________ &nbsp; Date: __________ &nbsp; Alarm time: ______ &nbsp; Roll call start: ______ &nbsp; All accounted for: ______<br>Controller: ______________________ &nbsp; Deputy keeping sheet: ______________________</p>
      <table><thead><tr><th>No.</th><th>Name</th><th>Employer / area</th><th class="box">Round 1</th><th class="box">Round 2</th><th class="box">Round 3</th><th>M / A – remarks</th></tr></thead><tbody>${bview().map(b => `<tr class="${b.off_project ? "off" : ""}"><td class="n">${esc(b.no)}</td><td><b>${esc(b.name)}</b></td><td>${esc(b.employer)}${b.work_area ? " / " + esc(b.work_area) : ""}</td><td></td><td></td><td></td><td>${b.off_project ? "Off project" : ""}</td></tr>`).join("")}${Array.from({ length: 5 }, () => `<tr><td class="n">&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join("")}</tbody></table>
      <div class="ft">Marks: ✓ present · ✗ not answered after three calls · M with medical services · A accounted for elsewhere (note who confirmed). Call every ✗ again at the end of the list, three rounds in total. Missing persons reported to: ____________________ at ______ (time). Controller signature: ____________________</div>`, false);
  }
  $("srch").oninput = draw; $("rf").onclick = load;
  const csv = () => {
    const h = ["No.", "Record ID", "Event", "First name", "Surname", "Name", "Email", "Department", "Hotel name", "Hotel room", "Video watched (seconds)", "Employer", "Role", "Workstream", "Work area", "Language", "Supervisor", "Contact number", "Accreditation", "Date/time", "Video completed", "Trainer", "Score", "Status"];
    const k = ["raa_no", "id", "event_id", "first_name", "surname", "name", "email", "department", "hotel_name", "hotel_room", "video_watched_seconds", "employer", "role", "workstream", "work_area", "language", "supervisor", "mobile", "accred", "created_at", "video_completed_at", "trainer", "score", "status"];
    return [h, ...rows.map(r => k.map(x => x === "trainer" ? "Digital induction (portal)" : x === "status" ? "Complete" : r[x] ?? ""))].map(a => a.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  };
  $("csv").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + csv()], { type: "text/csv;charset=utf-8" })); a.download = `induction-register-${e.id}.csv`; a.click(); };
  $("cpy").onclick = async () => { try { await navigator.clipboard.writeText(csv()); msg("Copied", "Paste into Excel or Google Sheets."); } catch { msg("Copy this", `<textarea rows="8">${esc(csv())}</textarea>`); } };
  $("lo").onclick = () => { S.adminKey = null; render(); };
  $("newEv").onclick = () => { const c = structuredClone(e); c.id = e.id + "-copy-" + Date.now().toString(36); c.name = tr(e.name) + " (copy)"; c.status = "Draft"; c.sort = (events.length + 1); editEvent(c, true); };
  if (online) $("resetEv").onclick = async () => { try { events = (await api("/api/events?reset=1", { method: "POST" })).events; chrome(); render(); msg("Events reset", "Built-in events restored."); } catch (err) { msg("Reset failed", esc(err.message)); } };
  app.querySelectorAll("[data-ed]").forEach(b => b.onclick = () => editEvent(structuredClone(events.find(x => x.id === b.dataset.ed)), false));
}

const rowsTxt = a => (a || []).map(r => r.map(c => tr(c) === "" ? "" : (Array.isArray(c) ? c[0] : c)).join(" | ")).join("\n");
function parseRows(txt, old) {
  return txt.split("\n").map(l => l.trim()).filter(Boolean).map((l, i) => l.split("|").map((s, j) => {
    s = s.trim(); const o = old?.[i]?.[j];
    return Array.isArray(o) && o[0] === s ? o : s;   // unchanged English keeps its translations
  }));
}
function editEvent(e, isNew) {
  const en = v => Array.isArray(v) ? v[0] : (v ?? "");
  const F = [["name", "Event name"], ["venue", "Venue"], ["city", "City"], ["dates", "Event dates (shown as written)"], ["client", "Client"], ["control", "Event command (who gives emergency directions)"], ["status", "Status"], ["short", "Short code (used in record IDs)"]];
  const T = [["periods", "Programme — Phase | Dates"], ["contacts", "Contacts — Role | Name / number | Notes"], ["assembly", "Assembly points — Point | Location | Serves"], ["areas", "Areas — Area | Primary AP | Alternate AP | Aerial-threat shelter"]];
  $("edit").innerHTML = `<hr style="margin:22px 0;border:0;border-top:1px solid var(--line)"><h3>${isNew ? "New event" : "Edit event"}</h3>
   <form id="ef" class="form">${F.map(([k, l]) => `<div><label for="e_${k}">${l}</label><input id="e_${k}" value="${esc(en(e[k]))}"></div>`).join("")}
    ${T.map(([k, l]) => `<div style="grid-column:1/-1"><label for="e_${k}">${l}</label><textarea id="e_${k}" rows="5">${esc(rowsTxt(e[k]))}</textarea></div>`).join("")}
    <div style="grid-column:1/-1;display:flex;gap:10px;flex-wrap:wrap"><button class="red">Save event</button>${isNew ? "" : `<button type="button" class="ghost" id="delEv">Delete event</button>`}<button type="button" class="ghost" id="cxl">Cancel</button></div></form>`;
  $("edit").scrollIntoView({ behavior: "smooth" });
  $("cxl").onclick = () => $("edit").innerHTML = "";
  if (!isNew) $("delEv").onclick = async b => {
    const btn = $("delEv"); if (btn.dataset.c !== "1") { btn.dataset.c = "1"; btn.textContent = "Confirm: delete this event"; btn.classList.add("red"); return; }
    if (events.length < 2) { msg("Keep at least one event"); return; }
    try { if (online) await api("/api/events?id=" + encodeURIComponent(e.id), { method: "DELETE" }); events = events.filter(x => x.id !== e.id); S.ev = events[0].id; chrome(); render(); } catch (err) { msg("Delete failed", esc(err.message)); }
  };
  $("ef").onsubmit = async v => {
    v.preventDefault();
    const n = { ...e };
    F.forEach(([k]) => { const val = $("e_" + k).value.trim(); n[k] = Array.isArray(e[k]) && e[k][0] === val ? e[k] : val; });
    T.forEach(([k]) => n[k] = parseRows($("e_" + k).value, e[k]));
    if (!en(n.name) || !en(n.venue)) { msg("Name and venue are required"); return; }
    if (isNew) n.id = (en(n.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "event") + "-" + Date.now().toString(36);
    try {
      if (online) await api("/api/events", { method: "PUT", body: JSON.stringify({ event: n }) });
      const i = events.findIndex(x => x.id === n.id); if (i < 0) events.push(n); else events[i] = n;
      S.ev = n.id; chrome(); render(); msg("Saved", `${esc(en(n.name))} is now the active event.`);
    } catch (err) { msg("Save failed", esc(err.message)); }
  };
}

/* ----------------------------------------------------------------- router */
function vPlans() {
  const e = ev();
  const idx = S.worker.areaIdx != null && S.worker.areaIdx !== "" ? S.worker.areaIdx : (S.last && S.last.eventId === e.id ? S.last.areaIdx : "");
  app.innerHTML = `<div class="card"><h1>${t("navPlans")}</h1><p class="muted" style="margin-top:0">${tx(e.name)} · ${tx(e.venue)}</p><p>${t("plansIntro")}</p>
    ${(e.areas || []).length && (idx === "" || idx == null) ? `<p class="small muted">${t("plansPick")}</p>` : ""}${evacBlock(e, { idx })}</div>`;
}
const V = { home: vHome, induction: vInduction, card: vCard, buddy: vBuddy, plans: vPlans, refresher: vRefresher, admin: vAdmin };
function render() {
  if (!events.length) return;  // still loading; boot() renders once events arrive
  document.querySelectorAll("audio").forEach(a => a.pause());
  const v = V[location.hash.slice(1)] ? location.hash.slice(1) : "home";
  if (v !== "card") S.view = null;  // an admin reprint is only shown until Admin moves on
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.dataset.v === v));
  V[v]();
}
addEventListener("hashchange", () => { render(); scrollTo(0, 0); });
addEventListener("beforeunload", v => { if (!online && memRegister.length) { v.preventDefault(); v.returnValue = ""; } });

/* ------------------------------------------------------------------- boot */
(async () => {
  try {
    const d = await api("/api/events");
    if (Array.isArray(d.events) && d.events.length) { events = d.events; online = true; }
  } catch { }
  if (!online) events = structuredClone(DEFAULT_EVENTS);
  events.sort((a, b) => (a.sort ?? 99) - (b.sort ?? 99));
  const nav = (navigator.language || "en").slice(0, 2);
  if (LANGS.some(l => l.code === nav)) S.lang = nav;
  S.ev = events[0].id;
  chrome(); render();
})();
