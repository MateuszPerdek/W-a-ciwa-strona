/* My Map – an app for schema therapy clients (English version)
   Data is stored only on the device (localStorage). Nothing is sent to a server. */

const CONFIG = {
  nazwa: "My Map",
  gabinet: "Gabinety CBT Młyńska",
  wersja: "1.1.0",
  /* Web address (GitHub Pages) */
  adresWWW: "https://mateuszperdek.github.io/W-a-ciwa-strona/en/",
  autor: "Mateusz Perdek, Gabinety CBT Młyńska",
  rok: "2026"
};
const COPYRIGHT = `© ${CONFIG.rok} ${CONFIG.autor}. All rights reserved. The content of this app (texts, exercises, graphics) is protected by copyright and is intended solely for the personal use of the practice's clients. Copying, distributing, publishing or using it in whole or in part, including for commercial purposes or in work with other people, without the author's written consent is prohibited.`;

/* Aplikacja natywna (Capacitor): iPhone / Android */
const NATIVE = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
const PLUG = NATIVE ? (window.Capacitor.Plugins || {}) : {};

/* ───────── narzędzia ───────── */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, "0");
const toLocalInput = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const toDateInput = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmtDT = iso => { const d = new Date(iso); return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) + ", " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); };
const fmtD = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const plural = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;
const exById = id => CWICZENIA.find(c => c.id === ((typeof ALIASY !== "undefined" && ALIASY[id]) || id));
const lessonById = id => LEKCJE.find(l => l.id === id);
const etapById = id => ETAPY.find(e => e.id === id);
const ICON = {
  back: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>'
};


/* ───────── grafika marki ───────── */
const LOGO = `<svg class="logo" viewBox="0 0 44 40" aria-hidden="true"><path d="M22 3c6 6 6.5 14 0 20.5C15.5 17 16 9 22 3z"/><path d="M5 12.5c8.5-.5 14 5.5 14 13.5-8.5.3-14-5.5-14-13.5z"/><path d="M38.5 9.5c-.5 8.5-6.5 14-14.5 14.2.2-8.4 6.3-13.9 14.5-14.2z"/><path d="M3 25.5c4 10 19 13.5 36 2.5-8 8.5-27 10.5-36-2.5z"/></svg>`;
const ART = {
  glowa: `<svg viewBox="0 0 220 220" role="img" aria-label="Illustration: a head with an open window">
    <defs><filter id="pc" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".25"/></filter></defs>
    <path filter="url(#pc)" fill="#A89B90" d="M58 214c2-22-6-34-14-48-17-29-17-75 11-103 27-27 82-29 108 7 13 18 13 37 10 49l14 24c3 6-1 9-7 10l-1 14c2 6-2 10-7 11l2 10c1 9-7 14-18 12l-22-2-2 16z"/>
    <g filter="url(#pc)"><circle cx="108" cy="92" r="46" fill="#B9897F"/><circle cx="78" cy="104" r="26" fill="#B9897F"/><circle cx="136" cy="112" r="24" fill="#B9897F"/><circle cx="104" cy="126" r="26" fill="#B9897F"/></g>
    <g fill="none" stroke="#6B4560" stroke-width="5" stroke-linecap="round" filter="url(#pc)"><ellipse cx="108" cy="102" rx="44" ry="24" transform="rotate(-20 108 102)"/><ellipse cx="108" cy="102" rx="44" ry="24" transform="rotate(40 108 102)"/><ellipse cx="108" cy="102" rx="40" ry="22" transform="rotate(95 108 102)"/></g>
    <g filter="url(#pc)"><rect x="92" y="88" width="32" height="30" fill="#F4EEE6"/><rect x="97" y="93" width="22" height="20" fill="#E5DBD0"/><path d="M92 88l-14-6v42l14-6z" fill="#EDE4D9"/><path d="M124 88l14-6v42l-14-6z" fill="#EDE4D9"/></g>
  </svg>`
};

/* ───────── dane ───────── */
const KEY = "myMap.en.v1";
const def = () => ({ entries: [], read: {}, settings: { name: "", hideInstall: false }, tasks: { items: [], od: null }, lastExport: null, reminders: defaultReminders() });
function defaultReminders() {
  return [
    { id: 1, on: false, h: "09:00", ex: "pauza", txt: "Pause: what am I feeling and what do I need right now?" },
    { id: 2, on: false, h: "14:00", ex: "pauza", txt: "Pause: what am I feeling and what do I need right now?" },
    { id: 3, on: false, h: "20:00", ex: "pauza", txt: "Pause: what am I feeling and what do I need right now?" },
    { id: 4, on: false, h: "21:00", ex: "tryby", txt: "Evening entry: one situation from today." }
  ];
}
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.entries)) { const d = Object.assign(def(), s); if (!Array.isArray(d.reminders)) d.reminders = defaultReminders(); return d; } } catch (e) {}
  return def();
}
let S = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch (e) { toast("Could not save. The device storage may be full."); return false; }
}
const entriesOf = exId => S.entries.filter(e => e.ex === exId).sort((a, b) => b.when.localeCompare(a.when));
function weekStart(d = new Date()) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function lastDays(n) { const x = new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - (n - 1)); return x; }

/* ───────── UI wspólne ───────── */
function toast(msg, ms = 2600) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("on"), ms);
}
function setHeader(title, back) {
  $("#hdr-title").textContent = title;
  const b = $("#hdr-back");
  if (back) { b.hidden = false; b.onclick = () => (history.length > 1 && back === "history") ? history.back() : (location.hash = back); }
  else b.hidden = true;
  $("#hdr-status").textContent = "";
}
function setTab(t) { const sb = document.getElementById("hdr-search"); if (sb) sb.hidden = curRoute === "szukaj"; $$(".tabbar a").forEach(a => a.classList.toggle("on", a.dataset.tab === t)); }
const isStandalone = () => NATIVE || matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let installEvt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; if (curRoute === "start") render(); });

/* ───────── router ───────── */
let curRoute = "";
function render() {
  const h = location.hash.replace(/^#\/?/, "");
  const p = h.split("/").filter(Boolean).map(decodeURIComponent);
  const main = $("#main");
  curRoute = p[0] || "start";
  const views = { szukaj: vSzukaj, zadania: vNoweZadania, przypomnienia: vPrzypomnienia, start: vStart, wiedza: vWiedza, lekcja: vLekcja, cwiczenia: vCwiczenia, cwiczenie: vCwiczenie, wpis: vWpis, karta: vKarta, raport: vRaport, wiecej: vWiecej, terapeuta: vTerapeuta, instalacja: vInstalacja };
  (views[curRoute] || vStart)(main, p);
  window.scrollTo(0, 0);
}
addEventListener("hashchange", render);

/* ───────── NOWOŚCI (karta na ekranie Start, znika po „Rozumiem”) ───────── */
const NOWOSCI = {
  id: "2026-12-welcome-en",
  tytul: "Welcome to My Map",
  tekst: "Start with the “My goals in therapy” worksheet in the Exercises tab. Once you fill it in, your goals and progress will appear here on the Start screen.",
  przycisk: "Open the goals worksheet", link: "#/cwiczenie/cele"
};

/* ───────── WYSZUKIWANIE ───────── */
const norm = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");
const plain = h => String(h || "").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ").replace(/\s+/g, " ").trim();
let SEARCH_IDX = null;
/* match from the start of a word */
const wordAt = (n, w) => { const m = n.match(new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))); return m ? m.index + m[1].length : -1; };
function searchIndex() {
  if (SEARCH_IDX) return SEARCH_IDX;
  const L = LEKCJE.map(l => ({ typ: "lekcja", id: l.id, tytul: l.tytul, sub: etapById(l.etap).tytul, href: "#/lekcja/" + l.id, text: plain(l.html), t: norm(l.tytul + " " + l.opis + " " + plain(l.html)) }));
  const C = CWICZENIA.map(c => { const o = c.opis || {}; const txt = [c.krotko, o.cel, o.kiedy, (o.kroki || []).join(" "), o.przyklad, (o.wskazowki || []).join(" "), c.pola.map(f => f.l + " " + (f.h || "")).join(" ")].join(" "); return { typ: "ćwiczenie", id: c.id, tytul: c.tytul, sub: etapCwById(c.etap).tytul, href: "#/cwiczenie/" + c.id, text: txt, t: norm(c.tytul + " " + txt) }; });
  return (SEARCH_IDX = { L, C });
}
function snippet(text, words) {
  const n = norm(text); let i = -1;
  for (const w of words) { i = wordAt(n, w); if (i >= 0) break; }
  if (i < 0) return esc(text.slice(0, 110)) + (text.length > 110 ? "…" : "");
  const a = Math.max(0, i - 45), b = Math.min(text.length, i + 75);
  let out = esc(text.slice(a, b));
  return (a > 0 ? "…" : "") + out + (b < text.length ? "…" : "");
}
function entryText(e) {
  const ex = exById(e.ex); if (!ex) return "";
  return ex.pola.map(f => fmtVal(f, e.data)).filter(Boolean).join(" · ");
}
function vSzukaj(m, p) {
  setHeader("Search", "history"); setTab("");
  const q0 = p[1] || "";
  m.innerHTML = `<div class="searchbox"><input type="search" id="q" placeholder="Search lessons, exercises and your entries" value="${esc(q0)}" autocomplete="off" enterkeyhint="search"></div><div id="res"></div>`;
  const q = $("#q"), res = $("#res");
  const run = () => {
    const words = norm(q.value).split(/\s+/).filter(w => w.length >= 2);
    history.replaceState(null, "", "#/szukaj/" + encodeURIComponent(q.value));
    if (!words.length) { res.innerHTML = `<p class="empty">Type at least two letters, e.g. “Critic”, “anger”, “needs”.</p>`; return; }
    const ix = searchIndex(), hit = it => words.every(w => wordAt(it.t, w) >= 0);
    const score = it => words.reduce((s, w) => s + (wordAt(norm(it.tytul), w) >= 0 ? 5 : 0) + 1, 0);
    const L = ix.L.filter(hit).sort((a, b) => score(b) - score(a));
    const C = ix.C.filter(hit).sort((a, b) => score(b) - score(a));
    const E = S.entries.map(e => ({ e, ex: exById(e.ex), txt: entryText(e) })).filter(x => x.ex && words.every(w => wordAt(norm(x.ex.tytul + " " + x.txt), w) >= 0)).sort((a, b) => b.e.when.localeCompare(a.e.when)).slice(0, 30);
    const block = (title, items) => items.length ? `<h2 class="h2">${title} <span class="badge">${items.length}</span></h2><div class="list">${items.join("")}</div>` : "";
    const html = block("Exercises", C.map(it => `<a class="item" href="${it.href}"><span class="it">${esc(it.tytul)}<small>${snippet(it.text, words)}</small><small class="meta">${esc(it.sub)}</small></span>${ICON.chev}</a>`))
      + block("Lessons", L.map(it => `<a class="item" href="${it.href}"><span class="it">${esc(it.tytul)}<small>${snippet(it.text, words)}</small><small class="meta">${esc(it.sub)}</small></span>${ICON.chev}</a>`))
      + block("My entries", E.map(x => `<a class="item" href="${x.ex.karta ? "#/karta/" + x.e.id : "#/wpis/" + x.ex.id + "/" + x.e.id}"><span class="it"><small class="date">${fmtDT(x.e.when)} · ${esc(x.ex.tytul)}</small>${snippet(x.txt, words)}</span>${ICON.chev}</a>`));
    res.innerHTML = html || `<p class="empty">Nothing found. Try another word.</p>`;
  };
  let t; q.addEventListener("input", () => { clearTimeout(t); t = setTimeout(run, 150); });
  run(); setTimeout(() => q.focus(), 50);
}

/* ───────── START ───────── */
function vStart(m) {
  setHeader(CONFIG.nazwa); setTab("start");
  const h = new Date().getHours();
  const hello = h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const name = S.settings.name ? `, ${esc(S.settings.name)}` : "";
  const wk = S.entries.filter(e => new Date(e.when) >= lastDays(7)).length;
  const order = LEKCJE.filter(l => !etapById(l.etap).dodatkowy);
  const next = order.find(l => !S.read[l.id]);
  const readN = order.filter(l => S.read[l.id]).length;
  let html = `<section class="hero"><div class="hero-txt"><span class="pill light">Schema therapy</span><h1>${hello}${name}.</h1><p class="it">Your map, step by step.</p><p class="small">Knowledge and exercises in one place. Everything you write stays on this phone only.</p></div><div class="hero-art">${ART.glowa}</div><div class="hero-brand">${LOGO}<span>${esc(CONFIG.gabinet)}</span></div></section>`;

  if (S.settings.nowosci !== NOWOSCI.id) {
    html += `<div class="card news"><span class="pill">New</span><b>${esc(NOWOSCI.tytul)}</b><p>${esc(NOWOSCI.tekst)}</p>
      <div class="row"><a class="btn" href="${NOWOSCI.link}" id="news-go">${esc(NOWOSCI.przycisk)}</a><button class="btn ghost" id="news-hide">Got it</button></div></div>`;
  }
  if (!isStandalone() && !S.settings.hideInstall) {
    html += `<div class="card install"><b>Add the app to your home screen</b><p>It will work like a regular app, even offline.</p>${isIOS() ? `<p><b>Already on your home screen?</b> Open it from the icon. Your entries are there.</p>` : ""}
      <div class="row">${installEvt ? `<button class="btn" id="do-install">Install</button>` : `<a class="btn" href="#/instalacja">How to do it</a>`}<button class="btn ghost" id="hide-install">Not now</button></div></div>`;
  }

  const celeK = S.entries.filter(e => e.ex === "cele").sort((a, b) => b.when.localeCompare(a.when))[0];
  if (celeK) {
    const oc = S.entries.filter(e => e.ex === "cele-postep" && e.when >= celeK.when).sort((a, b) => a.when.localeCompare(b.when));
    const ost = oc[oc.length - 1];
    const wiersze = [1, 2, 3].filter(i => celeK.data["c" + i + "_cel"]).map(i => {
      const start = celeK.data["c" + i + "_teraz"], teraz = ost && ost.data["p" + i] != null ? ost.data["p" + i] : start;
      return `<li><span class="cel-t">${esc(celeK.data["c" + i + "_cel"])}</span>${teraz != null ? `<span class="cel-pasek"><i style="width:${teraz * 10}%"></i></span><small>${teraz}/10${start != null && teraz !== start ? ` (start ${start})` : ""}</small>` : ""}</li>`;
    }).join("");
    html += `<h2 class="h2">My goals</h2><div class="card cele-start"><ul>${wiersze}</ul>
      <div class="cele-btn"><a class="btn ghost" href="#/karta/${celeK.id}">My goals and chart</a><a class="btn" href="#/wpis/cele-postep/nowy">Rate progress</a></div>
      ${ost ? `<small class="meta">Last rating: ${esc(fmtDT(ost.when))}</small>` : `<small class="meta">You haven’t rated your progress yet.</small>`}</div>`;
  }

  const bdi = bdiWyniki();
  if (bdi.length) {
    html += `<h2 class="h2">My BDI-II score</h2><div class="card cel-postep">${bdiWykres(bdi)}
      <div class="cele-btn"><a class="btn ghost" href="#/cwiczenie/bdi">All scores</a><a class="btn" href="#/wpis/bdi/nowy">Add a score</a></div></div>`;
  }

  const karty = S.entries.filter(e => e.ex === "karta").sort((a, b) => (a.data.nazwa || "").localeCompare(b.data.nazwa || "", "en"));
  if (karty.length) {
    html += `<h2 class="h2">My flashcards</h2><div class="list">${karty.map(e => `<a class="item" href="#/karta/${e.id}"><span class="tag t-karta">card</span><span class="it">${esc(e.data.nazwa || "Untitled card")}</span>${ICON.chev}</a>`).join("")}</div>`;
  }

  html += `<h2 class="h2">Tasks from your therapist</h2>`;
  if (S.tasks.items.length) {
    html += `<div class="list">`;
    S.tasks.items.forEach(id => {
      const ex = exById(id), lk = lessonById(id);
      if (ex) { const n = S.entries.filter(e => e.ex === ex.id && S.tasks.od && e.when >= S.tasks.od.slice(0, 10)).length; html += `<a class="item" href="#/cwiczenie/${ex.id}"><span class="tag t-cw">exercise</span><span class="it">${esc(ex.tytul)}<small>${esc(ex.kiedy)}</small></span><span class="badge">${n}</span></a>`; }
      else if (lk) html += `<a class="item" href="#/lekcja/${id}"><span class="tag t-lk">lesson</span><span class="it">${esc(lk.tytul)}<small>${lk.min} min read</small></span>${S.read[id] ? `<span class="ok">${ICON.check}</span>` : ICON.chev}</a>`;
    });
    html += `</div><button class="linkbtn" id="paste">Paste a new task code</button>`;
    if (isIOS() && !isStandalone()) html += `<div class="card soft"><b>Already have My Map on your home screen?</b><p>The app opened from the icon has separate storage. Copy the code and paste it there: Start → “Paste task code”.</p><div class="row"><input type="text" readonly value="${esc(S.tasks.items.join(","))}" id="kodz"><button class="btn" id="cpkz">Copy code</button></div></div>`;
  } else {
    html += `<div class="card soft"><p>When your therapist sends you a task code (e.g. in an email after the session), copy it and paste it here.</p><button class="btn" id="paste">Paste task code</button></div>`;
  }

  if (next) {
    const et = etapById(next.etap);
    html += `<h2 class="h2">Continue learning</h2><a class="card next" href="#/lekcja/${next.id}"><span class="pill">Module ${et.id} · ${esc(et.tytul)}</span><b>${esc(next.tytul)}</b><p>${esc(next.opis)}</p><div class="prog"><i style="width:${Math.round(readN / order.length * 100)}%"></i></div><small>${readN} of ${order.length} lessons read</small></a>`;
  }

  html += `<h2 class="h2">Quick entry</h2><div class="quick">${["mysli", "tryby-krytyk", "tryby-dziecko", "kolo"].map((id, i) => { const e = exById(id); return `<a href="#/wpis/${id}/nowy" class="q${i}"><b>${esc(e.tytul)}</b><small>${esc(e.czas)}</small></a>`; }).join("")}</div>`;
  html += `<a class="card week" href="#/raport"><b>Last 7 days: ${wk} ${plural(wk, "entry", "entries", "entries")}</b><p>Before your session, prepare a report and send it to your therapist.</p>${ICON.chev}</a>`;
  m.innerHTML = html;
  $("#cpkz")?.addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#kodz").value); toast("Code copied"); } catch (e) { $("#kodz").select(); } });
  const seen = () => { S.settings.nowosci = NOWOSCI.id; save(); };
  $("#news-hide")?.addEventListener("click", () => { seen(); render(); });
  $("#news-go")?.addEventListener("click", seen);
  $("#hide-install")?.addEventListener("click", () => { S.settings.hideInstall = true; save(); render(); });
  $("#do-install")?.addEventListener("click", async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; render(); });
  $("#paste").onclick = pasteTasks;
}

async function pasteTasks() {
  let txt = "";
  try { txt = await navigator.clipboard.readText(); } catch (e) {}
  if (txt && applyTasks(txt)) { render(); return; }
  const v = prompt("Paste the task code from your therapist:");
  if (v && applyTasks(v)) render();
}

/* ───────── WIEDZA ───────── */
function vWiedza(m) {
  setHeader("Learn"); setTab("wiedza");
  let html = `<p class="lead">Lessons are ordered from the simplest to the more advanced. It’s best to read them in order, at the pace you agree on in your sessions.</p>`;
  ETAPY.forEach(et => {
    const ls = LEKCJE.filter(l => l.etap === et.id);
    const r = ls.filter(l => S.read[l.id]).length;
    html += `<section class="etap${et.dodatkowy ? " extra" : ""}"><div class="etap-h"><span class="num">${et.dodatkowy ? (et.id === 7 ? "A–Z" : "+") : et.id}</span><div><span class="kick">${et.dodatkowy ? "Extra" : "Module " + et.id}</span><h2>${esc(et.tytul)}</h2><p>${esc(et.opis)}</p></div></div>
      ${et.id === 7 ? "" : `<div class="prog sm"><i style="width:${Math.round(r / ls.length * 100)}%"></i></div>`}<div class="list">`;
    ls.forEach(l => html += `<a class="item" href="#/lekcja/${l.id}"><span class="it">${esc(l.tytul)}<small>${l.min} min · ${esc(l.opis)}</small></span>${S.read[l.id] ? `<span class="ok">${ICON.check}</span>` : ICON.chev}</a>`);
    html += `</div></section>`;
  });
  m.innerHTML = html;
}

function vLekcja(m, p) {
  const l = lessonById(p[1]); if (!l) return (location.hash = "#/wiedza");
  const et = etapById(l.etap);
  setHeader(et.dodatkowy ? et.tytul : `Module ${et.id}`, "#/wiedza"); setTab("wiedza");
  const all = LEKCJE.filter(x => !!etapById(x.etap).dodatkowy === !!et.dodatkowy);
  const idx = all.indexOf(l), nxt = all[idx + 1];
  const rel = (l.cwiczenia || []).map(exById).filter(Boolean);
  m.innerHTML = `<article class="lesson"><span class="pill">${esc(et.tytul)}</span><h1>${esc(l.tytul)}</h1><p class="meta">${l.min} min read</p>${l.html}</article>
    ${rel.length ? `<h2 class="h2">Try it in practice</h2><div class="list">${rel.map(e => `<a class="item" href="#/cwiczenie/${e.id}"><span class="tag t-cw">exercise</span><span class="it">${esc(e.tytul)}<small>${esc(e.krotko)}</small></span>${ICON.chev}</a>`).join("")}</div>` : ""}
    <div class="lesson-foot">
      <button class="btn ${S.read[l.id] ? "ghost" : ""}" id="mark">${S.read[l.id] ? ICON.check + " Read" : "Mark as read"}</button>
      ${nxt ? `<a class="btn ghost" href="#/lekcja/${nxt.id}">Next: ${esc(nxt.tytul)} ${ICON.chev}</a>` : ""}
    </div>`;
  $("#mark").onclick = () => { if (S.read[l.id]) delete S.read[l.id]; else S.read[l.id] = new Date().toISOString(); save(); render(); };
}

/* ───────── ĆWICZENIA ───────── */
const etapCwById = id => ETAPY_CW.find(e => e.id === id);
function vCwiczenia(m) {
  setHeader("Exercises"); setTab("cwiczenia");
  let html = `<p class="lead">Exercises are grouped by stage of therapy. Each one has detailed instructions. Start with the ones your therapist recommended${S.tasks.items.length ? " (marked with a star)" : ""}.</p>`;
  ETAPY_CW.forEach(et => {
    const cs = CWICZENIA.filter(c => c.etap === et.id); if (!cs.length) return;
    html += `<section class="etap${et.dodatkowy ? " extra" : ""}"><div class="etap-h"><span class="num">${et.dodatkowy ? "+" : et.id}</span><div><span class="kick">${et.dodatkowy ? "Extra" : "Stage " + et.id}</span><h2>${esc(et.tytul)}</h2><p>${esc(et.opis)}</p></div></div><div class="list">`;
    cs.forEach(c => {
      const n = S.entries.filter(e => e.ex === c.id).length;
      const star = S.tasks.items.map(x => ALIASY[x] || x).includes(c.id);
      html += `<a class="item" href="#/cwiczenie/${c.id}"><span class="it">${star ? `<span class="star">${ICON.star}</span>` : ""}${esc(c.tytul)}<small>${esc(c.krotko)}</small><small class="meta">${c.karta ? "card · " : ""}${esc(c.czas)}</small></span>${n ? `<span class="badge">${n}</span>` : ICON.chev}</a>`;
    });
    html += `</div></section>`;
  });
  m.innerHTML = html;
}

function preview(e, ex) {
  for (const f of ex.pola) { const v = e.data[f.id]; if ((f.t === "text" || f.t === "area") && v) return v.length > 90 ? v.slice(0, 90) + "…" : v; }
  for (const f of ex.pola) { const v = e.data[f.id]; if (Array.isArray(v) && v.length) return v.join(", "); }
  return "(empty entry)";
}

function opisHTML(ex) {
  const o = ex.opis; if (!o) return "";
  return `<div class="opis">
    <h3>Why?</h3><p>${esc(o.cel)}</p>
    <h3>When and how often?</h3><p>${esc(o.kiedy)}</p>
    <h3>Step by step</h3><ol>${o.kroki.map(k => `<li>${esc(k)}</li>`).join("")}</ol>
    ${o.przyklad ? `<div class="example"><b>Example</b><p>${esc(o.przyklad)}</p></div>` : ""}
    ${o.wskazowki && o.wskazowki.length ? `<div class="tip"><ul>${o.wskazowki.map(w => `<li>${esc(w)}</li>`).join("")}</ul></div>` : ""}
  </div>`;
}

function vCwiczenie(m, p) {
  const ex = exById(p[1]); if (!ex) return (location.hash = "#/cwiczenia");
  if (ex.id !== p[1]) return (location.hash = "#/cwiczenie/" + ex.id);
  setHeader("Exercise", "#/cwiczenia"); setTab("cwiczenia");
  const et = etapCwById(ex.etap);
  const es = entriesOf(ex.id);
  const lessons = LEKCJE.filter(l => (l.cwiczenia || []).includes(ex.id));
  m.innerHTML = `<div class="ex-head"><span class="pill">${et.dodatkowy ? et.tytul : "Stage " + et.id + " · " + esc(et.tytul)}</span><h1>${esc(ex.tytul)}</h1><p>${esc(ex.krotko)}</p><p class="meta">${esc(ex.czas)} · ${esc(ex.kiedy)}</p></div>
    <a class="btn big" href="#/wpis/${ex.id}/nowy">+ ${ex.karta ? "New card" : "New entry"}</a>
    ${ex.id === "bdi" && es.length ? `<section class="card cel-postep"><h2 class="h2">My scores over time</h2>${bdiWykres(bdiWyniki())}</section>` : ""}
    <details class="howto" ${es.length ? "" : "open"}><summary>How to do it – detailed instructions</summary>${opisHTML(ex)}${lessons.length ? `<p class="meta">More in the lesson: ${lessons.map(l => `<a href="#/lekcja/${l.id}">${esc(l.tytul)}</a>`).join(", ")}</p>` : ""}</details>
    ${es.length ? `<h2 class="h2">${ex.karta ? "My cards" : "My entries"} (${es.length})</h2><div class="list">${es.map(e => ex.karta
      ? `<a class="item" href="#/karta/${e.id}"><span class="it">${esc(e.data.nazwa || ex.tytul)}${ex.bezDaty ? "" : `<small class="date">${fmtDT(e.when)}</small>`}</span>${ICON.chev}</a>`
      : `<a class="item" href="#/wpis/${ex.id}/${e.id}"><span class="it"><small class="date">${fmtDT(e.when)}</small>${esc(preview(e, ex))}</span>${ICON.chev}</a>`).join("")}</div>` : `<p class="empty">No entries yet.</p>`}`;
}

/* ───────── FORMULARZ WPISU ───────── */
const SCALE10 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function fieldHTML(f, v, d) {
  const c = f.c ? ` c-${f.c}` : "";
  const hint = f.h ? `<span class="hint">${esc(f.h)}</span>` : "";
  switch (f.t) {
    case "sec": return `<h3 class="sec${c}">${esc(f.l)}</h3>`;
    case "info": return `<p class="info">${f.l}</p>`;
    case "text": return `<label class="fld${c}"><span class="lbl">${esc(f.l)}</span>${hint}<input type="text" data-f="${f.id}" value="${esc(v || "")}"></label>`;
    case "area": return `<label class="fld${c}"><span class="lbl">${esc(f.l)}</span>${hint}<textarea rows="3" data-f="${f.id}">${esc(v || "")}</textarea></label>`;
    case "num": return `<label class="fld${c}"><span class="lbl">${esc(f.l)}</span>${hint}<span class="numw"><input type="number" inputmode="numeric" min="0"${f.max != null ? ` max="${f.max}" data-max="${f.max}"` : ""} data-f="${f.id}" value="${esc(v ?? "")}"><span>${esc(f.jedn || "")}</span></span></label>`;
    case "scale": case "pct": {
      const vals = f.t === "pct" ? SCALE10.map(x => x * 10) : SCALE10;
      return `<div class="fld${c}"><span class="lbl">${esc(f.l)} <output>${v == null ? "" : v + (f.t === "pct" ? "%" : "/10")}</output></span>${hint}<div class="scale" data-f="${f.id}" data-t="${f.t}">${vals.map(x => `<button type="button" data-v="${x}" class="${v === x ? "on" : ""}">${f.t === "pct" ? x : x}</button>`).join("")}</div>${f.lo || f.t === "pct" ? `<div class="ends"><span>${esc(f.lo || "not at all")}</span><span>${esc(f.hi || "completely")}</span></div>` : ""}</div>`;
    }
    case "chips": case "choice": {
      const sel = f.t === "chips" ? arr(v) : [v];
      return `<div class="fld${c}"><span class="lbl">${esc(f.l)}</span>${hint}<div class="chips" data-f="${f.id}" data-t="${f.t}">${f.o.map(o => `<button type="button" data-v="${esc(o)}" class="${sel.includes(o) ? "on" : ""}">${esc(o)}</button>`).join("")}</div>${f.inne ? `<input type="text" class="other" placeholder="Other…" data-f="${f.id}_inne" value="${esc(d[f.id + "_inne"] || "")}">` : ""}</div>`;
    }
  }
  return "";
}

function polaHTML(ex, d) {
  let out = "", open = false;
  ex.pola.forEach(f => {
    if (f.t === "sec" && open) { out += "</div></details>"; open = false; }
    if (f.t === "sec" && f.zwin) {
      const c = f.c ? " c-" + f.c : "";
      const filled = ex.pola.slice(ex.pola.indexOf(f) + 1).findIndex(x => x.t === "sec");
      const grp = ex.pola.slice(ex.pola.indexOf(f) + 1, filled < 0 ? undefined : ex.pola.indexOf(f) + 1 + filled);
      const any = grp.some(x => { const v = d[x.id]; return Array.isArray(v) ? v.length : v != null && v !== ""; });
      out += `<details class="opt${c}"${any ? " open" : ""}><summary><span class="opt-tag">Optional</span><span class="sec${c}">${esc(f.l)}</span></summary><div class="opt-body">${f.h ? `<p class="hint">${esc(f.h)}</p>` : ""}`;
      open = true; return;
    }
    out += fieldHTML(f, d[f.id], d);
  });
  if (open) out += "</div></details>";
  return out;
}

function vWpis(m, p) {
  const ex = exById(p[1]); if (!ex) return (location.hash = "#/cwiczenia");
  let e = p[2] && p[2] !== "nowy" ? S.entries.find(x => x.id === p[2]) : null;
  const isNew = !e;
  if (!e) e = { id: uid(), ex: ex.id, when: new Date().toISOString(), created: new Date().toISOString(), data: {} };
  setHeader(ex.tytul, "#/cwiczenie/" + ex.id); setTab("cwiczenia");
  m.innerHTML = `<form class="entry" onsubmit="return false">
    <details class="howto"><summary>How to do it?</summary>${opisHTML(ex)}</details>
    ${ex.bezDaty ? "" : `<label class="fld when"><span class="lbl">When was it?</span><input type="datetime-local" id="when" value="${toLocalInput(new Date(e.when))}"></label>`}
    ${polaHTML(ex, e.data)}
    <div class="entry-foot"><button type="button" class="btn big" id="done">Done</button>${isNew ? "" : `<button type="button" class="btn danger ghost" id="del">Delete entry</button>`}</div>
    <p class="meta center">Your entry is saved automatically as you type.</p></form>`;
  let stored = !isNew;
  const commit = () => {
    e.updated = new Date().toISOString();
    if (!stored) { S.entries.push(e); stored = true; }
    if (save()) { const st = $("#hdr-status"); st.textContent = "Saved ✓"; clearTimeout(commit._t); commit._t = setTimeout(() => st.textContent = "", 1500); }
  };
  const form = $(".entry", m);
  const grow = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };
  $$("textarea", form).forEach(grow);
  $$("details.opt", form).forEach(d => d.addEventListener("toggle", () => $$("textarea", d).forEach(grow)));
  form.addEventListener("input", ev => {
    const t = ev.target;
    if (t.id === "when") { if (t.value) { e.when = new Date(t.value).toISOString(); commit(); } return; }
    const k = t.dataset.f; if (!k) return;
    if (t.tagName === "TEXTAREA") grow(t);
    if (t.type === "number" && t.dataset.max && t.value !== "") {
      const mx = Number(t.dataset.max), n = Number(t.value);
      if (n > mx || n < 0) { t.value = Math.min(mx, Math.max(0, n)); toast(`Enter a number from 0 to ${mx}`); }
    }
    e.data[k] = t.type === "number" ? (t.value === "" ? null : Number(t.value)) : t.value;
    commit();
  });
  form.addEventListener("click", ev => {
    const b = ev.target.closest("button[data-v]"); if (!b) return;
    const box = b.parentElement, k = box.dataset.f, t = box.dataset.t;
    if (t === "scale" || t === "pct") {
      const v = Number(b.dataset.v);
      e.data[k] = e.data[k] === v ? null : v;
      $$("button", box).forEach(x => x.classList.toggle("on", Number(x.dataset.v) === e.data[k]));
      box.parentElement.querySelector("output").textContent = e.data[k] == null ? "" : e.data[k] + (t === "pct" ? "%" : "/10");
    } else if (t === "chips") {
      const set = new Set(arr(e.data[k])), v = b.dataset.v, mx = (ex.pola.find(x => x.id === k) || {}).max;
      if (!set.has(v) && mx && set.size >= mx) { toast(`You can choose up to ${mx}`); return; }
      set.has(v) ? set.delete(v) : set.add(v); e.data[k] = [...set]; b.classList.toggle("on");
    } else {
      const v = b.dataset.v; e.data[k] = e.data[k] === v ? null : v;
      $$("button", box).forEach(x => x.classList.toggle("on", x.dataset.v === e.data[k]));
    }
    commit();
  });
  $("#done").onclick = () => { if (stored) toast("Entry saved"); location.hash = ex.karta && stored ? "#/karta/" + e.id : "#/cwiczenie/" + ex.id; };
  $("#del")?.addEventListener("click", () => {
    if (!confirm("Delete this entry? This cannot be undone.")) return;
    S.entries = S.entries.filter(x => x.id !== e.id); save(); toast("Entry deleted"); location.hash = "#/cwiczenie/" + ex.id;
  });
}

const arr = v => Array.isArray(v) ? v : v ? [v] : [];
function fmtVal(f, d) {
  const v = d[f.id];
  if (f.t === "scale") return v == null ? "" : `${v}/10`;
  if (f.t === "pct") return v == null ? "" : `${v}%`;
  if (f.t === "num") return v == null || v === "" ? "" : `${v} ${f.jedn || ""}`;
  if (f.t === "chips") { const a = [...arr(v)]; if (d[f.id + "_inne"]) a.push(d[f.id + "_inne"]); return a.join(", "); }
  if (f.t === "choice") { const a = v ? [v] : []; if (d[f.id + "_inne"]) a.push(d[f.id + "_inne"]); return a.join(", "); }
  return v || "";
}

function kartaPola(ex, e) {
  const P = ex.pola; let out = "";
  P.forEach((f, i) => {
    if (f.id === "nazwa") return;
    if (f.t === "sec") {
      const nx = P.slice(i + 1); const k = nx.findIndex(x => x.t === "sec"); const grp = k < 0 ? nx : nx.slice(0, k);
      if (grp.some(x => fmtVal(x, e.data))) out += `<h2 class="karta-sec">${esc(f.l)}</h2>`;
      return;
    }
    const v = fmtVal(f, e.data); if (!v) return;
    out += `<section class="${f.c ? "c-" + f.c : ""}"><h3>${esc(f.l)}</h3><p>${esc(v).replace(/\n/g, "<br>")}</p></section>`;
  });
  return out;
}
const dzien = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
function celeWykres(karta) {
  const cele = [1, 2, 3].filter(i => karta.data["c" + i + "_cel"]);
  if (!cele.length) return "";
  const oceny = S.entries.filter(e => e.ex === "cele-postep" && e.when >= karta.when).sort((a, b) => a.when.localeCompare(b.when));
  const W = 320, H = 120, pl = 22, pr = 8, pt = 8, pb = 18;
  const wykres = i => {
    const pts = [];
    if (karta.data["c" + i + "_teraz"] != null) pts.push({ d: karta.when, v: karta.data["c" + i + "_teraz"] });
    oceny.forEach(e => { if (e.data["p" + i] != null) pts.push({ d: e.when, v: e.data["p" + i] }); });
    if (!pts.length) return `<p class="meta">No ratings yet. Rate your progress in the “Progress on my goals” exercise.</p>`;
    const n = pts.length, x = j => pl + (n === 1 ? (W - pl - pr) / 2 : j * (W - pl - pr) / (n - 1)), y = v => pt + (10 - v) * (H - pt - pb) / 10;
    const grid = [0, 5, 10].map(v => `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${pl - 5}" y="${y(v) + 4}" class="lb" text-anchor="end">${v}</text>`).join("");
    const line = n > 1 ? `<polyline points="${pts.map((p, j) => x(j) + "," + y(p.v)).join(" ")}" class="ln"/>` : "";
    const dots = pts.map((p, j) => `<circle cx="${x(j)}" cy="${y(p.v)}" r="4" class="pt"/>`).join("");
    const dates = n > 1 ? `<text x="${x(0)}" y="${H - 3}" class="lb">${esc(dzien(pts[0].d))}</text><text x="${x(n - 1)}" y="${H - 3}" class="lb" text-anchor="end">${esc(dzien(pts[n - 1].d))}</text>` : "";
    const zm = n > 1 ? pts[n - 1].v - pts[0].v : 0;
    return `<svg viewBox="0 0 ${W} ${H}" class="cel-wykres" role="img" aria-label="Progress on goal ${i}">${grid}${line}${dots}${dates}</svg>
      <p class="meta">Start: ${pts[0].v}/10 · now: ${pts[n - 1].v}/10${n > 1 ? ` · change: ${zm > 0 ? "+" : ""}${zm}` : ""} · ratings: ${n}</p>`;
  };
  return `<section class="card cel-postep"><h2 class="h2">Progress on my goals</h2>
    ${cele.map(i => `<div class="cel-blok"><h3>Goal ${i}</h3><p>${esc(karta.data["c" + i + "_cel"])}</p>${wykres(i)}</div>`).join("")}
    <a class="btn" href="#/wpis/cele-postep/nowy">Rate progress</a></section>`;
}
/* BDI-II score chart (from the second score) */
const bdiWyniki = () => S.entries.filter(e => e.ex === "bdi" && e.data.wynik != null && e.data.wynik !== "").sort((a, b) => a.when.localeCompare(b.when)).map(e => ({ d: e.when, v: Math.min(63, Math.max(0, Number(e.data.wynik))) }));
function bdiWykres(pts) {
  if (pts.length < 2) return `<p class="meta">${pts.length ? `Your score: <b>${pts[0].v} points</b> (${esc(dzien(pts[0].d))}). ` : ""}The chart will appear after you save a second score.</p>`;
  const P = pts.slice(-20), n = P.length, W = 320, H = 180, pl = 24, pr = 10, pt = 14, pb = 20, wc = 14;
  const x = j => pl + wc + j * (W - pl - pr - 2 * wc) / (n - 1), y = v => pt + (63 - v) * (H - pt - pb) / 63;
  const pasy = [[0, 13, "zd"], [14, 19, "em"], [20, 28, "rs"], [29, 63, "kr"]].map(([a, b, c]) => `<rect x="${pl}" y="${y(b === 63 ? 63 : b + 1)}" width="${W - pl - pr}" height="${y(a) - y(b === 63 ? 63 : b + 1)}" class="pas p-${c}"/>`).join("");
  const osie = [0, 14, 20, 29, 63].map(v => `<text x="${pl - 5}" y="${y(v) + 3.5}" class="lb" text-anchor="end">${v}</text>`).join("");
  const co = Math.max(1, Math.ceil(n / 5));
  const daty = P.map((p, j) => (j % co === 0 || j === n - 1) && !(j !== n - 1 && n - 1 - j < co) ? `<text x="${x(j)}" y="${H - 5}" class="lb" text-anchor="${j === 0 ? "start" : j === n - 1 ? "end" : "middle"}">${esc(dzien(p.d))}</text>` : "").join("");
  const linia = `<polyline points="${P.map((p, j) => x(j) + "," + y(p.v)).join(" ")}" class="ln"/>`;
  const kropki = P.map((p, j) => `<circle cx="${x(j)}" cy="${y(p.v)}" r="4" class="pt"/><text x="${x(j)}" y="${y(p.v) - 8}" class="wl" text-anchor="middle">${p.v}</text>`).join("");
  const zm = P[n - 1].v - P[0].v;
  return `<svg viewBox="0 0 ${W} ${H}" class="cel-wykres bdi-wykres" role="img" aria-label="BDI-II score chart">${pasy}${osie}${linia}${kropki}${daty}</svg>
    <p class="meta">First score: ${P[0].v} · latest: ${P[n - 1].v} · change: ${zm > 0 ? "+" : ""}${zm} · scores: ${pts.length}</p>
    <p class="meta bdi-leg"><span class="p-zd"></span>0–13 <span class="p-em"></span>14–19 <span class="p-rs"></span>20–28 <span class="p-kr"></span>29–63 · lower = fewer symptoms</p>`;
}

function vKarta(m, p) {
  const e = S.entries.find(x => x.id === p[1]); if (!e) return (location.hash = "#/cwiczenia");
  const ex = exById(e.ex);
  setHeader(e.data.nazwa || ex.tytul, "#/cwiczenie/" + ex.id); setTab("cwiczenia");
  m.innerHTML = `<article class="karta"><span class="pill">${esc(ex.tytul)}</span><h1>${esc(e.data.nazwa || ex.tytul)}</h1>
    ${kartaPola(ex, e)}</article>
    ${ex.id === "cele" ? celeWykres(e) : ""}
    <a class="btn ghost" href="#/wpis/${ex.id}/${e.id}">Edit</a>`;
}

/* ───────── RAPORT ───────── */
function rangeFor(kind, a, b) {
  const end = new Date(); end.setHours(23, 59, 59, 999);
  if (kind === "7") return [lastDays(7), end];
  if (kind === "tydzien") return [weekStart(), end];
  if (kind === "od" && S.lastExport) return [new Date(S.lastExport), end];
  if (kind === "14") return [lastDays(14), end];
  if (kind === "wlasny" && a && b) { const x = new Date(a + "T00:00"), y = new Date(b + "T23:59:59"); return [x, y]; }
  return [lastDays(7), end];
}
function inRange(r) { return S.entries.filter(e => { const d = new Date(e.when); return d >= r[0] && d <= r[1]; }); }

function vRaport(m) {
  setHeader("Session report"); setTab("raport");
  m.innerHTML = `<p class="lead">The report is a single file with your entries from the period you choose. It opens in any browser. Send it to your therapist before the session or show it during the session.</p>
    <div class="card"><span class="lbl">Period</span>
      <div class="chips" id="rng">
        <button type="button" data-v="7" class="on">Last 7 days</button>
        <button type="button" data-v="tydzien">Since Monday</button>
        ${S.lastExport ? `<button type="button" data-v="od">Since the last report</button>` : ""}
        <button type="button" data-v="14">Last 14 days</button>
        <button type="button" data-v="wlasny">Custom range</button>
      </div>
      <div class="row dates" id="custom" hidden><input type="date" id="d1" value="${toDateInput(lastDays(7))}"><span>–</span><input type="date" id="d2" value="${toDateInput(new Date())}"></div>
      <label class="check"><input type="checkbox" id="withLessons" checked> Include the list of lessons read</label>
    </div>
    <div id="prev"></div>
    <div class="row stack"><button class="btn big" id="send">Send report</button><button class="btn ghost" id="dl">Save file on phone</button></div>
    <p class="meta">${S.lastExport ? `Last report: ${fmtD(S.lastExport)}.` : ""} The file contains only entries from the selected period. Send it through a secure channel agreed with your therapist.</p>`;
  let kind = "7";
  const cur = () => rangeFor(kind, $("#d1").value, $("#d2").value);
  const upd = () => {
    const r = cur(), es = inRange(r);
    const by = {}; es.forEach(e => by[e.ex] = (by[e.ex] || 0) + 1);
    const lk = Object.entries(S.read).filter(([, t]) => { const d = new Date(t); return d >= r[0] && d <= r[1]; }).length;
    $("#prev").innerHTML = `<div class="card"><b>${fmtD(r[0])} – ${fmtD(r[1])}</b><p>${es.length ? `Entries: ${es.length}` : "No entries in this period."}${lk ? ` · lessons read: ${lk}` : ""}</p>
      ${es.length ? `<ul class="plain">${Object.entries(by).map(([id, n]) => `<li>${esc(exById(id)?.tytul || id)} <span class="badge">${n}</span></li>`).join("")}</ul>` : ""}</div>`;
  };
  $("#rng").onclick = ev => { const b = ev.target.closest("button"); if (!b) return; kind = b.dataset.v; $$("#rng button").forEach(x => x.classList.toggle("on", x === b)); $("#custom").hidden = kind !== "wlasny"; upd(); };
  $("#d1").onchange = $("#d2").onchange = upd;
  const make = () => { const r = cur(); const html = buildReport(r, $("#withLessons").checked); return { r, blob: new Blob([html], { type: "text/html" }), name: fileName("Report", r) }; };
  $("#send").onclick = async () => { const { r, blob, name } = make(); const ok = await shareFile(blob, name, "Report – " + CONFIG.nazwa); if (ok) { S.lastExport = r[1] > new Date() ? new Date().toISOString() : r[1].toISOString(); save(); } };
  $("#dl").onclick = () => { const { r, blob, name } = make(); download(blob, name); S.lastExport = new Date().toISOString(); save(); };
  upd();
}

function fileName(prefix, r) {
  const n = (S.settings.name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/Ł/g, "L").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "");
  return `${prefix}${n ? "_" + n : ""}_${toDateInput(r[0])}_${toDateInput(r[1] > new Date() ? new Date() : r[1])}.html`;
}

async function shareFile(blob, name, title) {
  if (NATIVE) return nativeShare(blob, name, title);
  try {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title });
      return true;
    }
  } catch (err) { if (err.name === "AbortError") return false; }
  download(blob, name); return true;
}
async function nativeShare(blob, name, title) {
  try {
    const { Filesystem, Share } = PLUG;
    const res = await Filesystem.writeFile({ path: name, data: await blob.text(), directory: "CACHE", encoding: "utf8" });
    await Share.share({ title, files: [res.uri] });
    return true;
  } catch (err) {
    if (/cancel/i.test(String(err && (err.message || err)))) return false;
    toast("Could not share the file."); return false;
  }
}
function download(blob, name) {
  if (NATIVE) return nativeShare(blob, name, name);
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast("File saved: " + name);
}

function buildReport(r, withLessons) {
  const es = inRange(r).sort((a, b) => a.when.localeCompare(b.when));
  const groups = CWICZENIA.map(ex => ({ ex, es: es.filter(e => e.ex === ex.id) })).filter(g => g.es.length);
  const lessons = Object.entries(S.read).filter(([, t]) => { const d = new Date(t); return d >= r[0] && d <= r[1]; }).map(([id, t]) => ({ l: lessonById(id), t })).filter(x => x.l);
  const allLessons = LEKCJE.filter(l => S.read[l.id]).length;
  const bar = (v, max) => `<span class="bar"><i style="width:${v / max * 100}%"></i></span>`;
  const val = (f, d) => {
    if (f.t === "scale" && d[f.id] != null) return `${bar(d[f.id], 10)} <b>${d[f.id]}/10</b>`;
    if (f.t === "pct" && d[f.id] != null) return `${bar(d[f.id], 100)} <b>${d[f.id]}%</b>`;
    return esc(fmtVal(f, d)).replace(/\n/g, "<br>");
  };
  const body = groups.map(g => `
    <section><h2>${esc(g.ex.tytul)} <small>${g.es.length} ${plural(g.es.length, "entry", "entries", "entries")}</small></h2>
    ${g.ex.podsumowanie ? `<div class="sum">${g.ex.podsumowanie(g.es).map(s => `<div>${esc(s)}</div>`).join("")}</div>` : ""}
    ${g.es.map(e => `<div class="entry"><div class="when">${esc(fmtDT(e.when))}</div><table>${g.ex.pola.map(f => {
      if (f.t === "sec") return `<tr><th colspan="2" class="sec">${esc(f.l)}</th></tr>`;
      const v = fmtVal(f, e.data); if (!v) return "";
      return `<tr><td class="l">${esc(f.l)}</td><td>${val(f, e.data)}</td></tr>`;
    }).join("")}</table></div>`).join("")}</section>`).join("");
  const data = { app: CONFIG.nazwa, wersja: CONFIG.wersja, osoba: S.settings.name, od: r[0].toISOString(), do: r[1].toISOString(), wygenerowano: new Date().toISOString(), wpisy: es, lekcje: lessons.map(x => ({ id: x.l.id, tytul: x.l.tytul, przeczytano: x.t })) };
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Report ${esc(S.settings.name || "")} ${toDateInput(r[0])} – ${toDateInput(r[1])}</title>
<style>
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1D2430;background:#F3EEE8;margin:0;padding:16px;line-height:1.45}
main{max-width:760px;margin:0 auto}
header{background:#45303F;color:#fff;border-radius:16px;padding:18px 20px;margin-bottom:16px}
header h1{margin:0 0 4px;font-size:24px;font-family:Lora,Georgia,serif;font-weight:500} header p{margin:2px 0;opacity:.92}
.overview,section,.entry{background:#fff;border-radius:14px;padding:14px 16px;margin:12px 0;box-shadow:0 1px 3px rgba(0,0,0,.06)}
section{padding:16px} section .entry{box-shadow:none;border:1px solid #E3DED5;margin:10px 0}
h2{font-size:18px;margin:0 0 8px} h2 small{font-weight:400;color:#5A6573;font-size:13px}
.sum{background:#F1E6E2;border-radius:10px;padding:8px 12px;margin-bottom:8px;font-size:14px}
.when{font-weight:600;color:#6B4560;margin-bottom:6px;font-size:14px}
table{width:100%;border-collapse:collapse;font-size:14.5px} td{padding:5px 4px;vertical-align:top;border-top:1px solid #F0ECE5}
td.l{color:#5A6573;width:38%} th.sec{text-align:left;padding:10px 4px 4px;color:#6B4560;font-size:13px;text-transform:uppercase;letter-spacing:.04em}
.bar{display:inline-block;width:80px;height:8px;background:#E8E4DC;border-radius:4px;vertical-align:middle;margin-right:6px;overflow:hidden}.bar i{display:block;height:100%;background:#B28B81}
ul{margin:6px 0;padding-left:20px} footer{color:#5A6573;font-size:12px;text-align:center;margin:20px 0}
@media print{body{background:#fff}section,.entry{break-inside:avoid;box-shadow:none;border:1px solid #ddd}}
</style></head><body><main>
<header><h1>Report: ${esc(S.settings.name || "no name")}</h1><p>${fmtD(r[0])} – ${fmtD(r[1])}</p><p>Generated: ${fmtDT(new Date().toISOString())}</p></header>
<div class="overview"><b>Summary</b><ul>
<li>Entries in this period: ${es.length}</li>
${groups.map(g => `<li>${esc(g.ex.tytul)}: ${g.es.length}</li>`).join("")}
${withLessons ? `<li>Lessons read in this period: ${lessons.length ? lessons.map(x => esc(x.l.tytul)).join(", ") : "none"} (in total: ${allLessons} of ${LEKCJE.length})</li>` : ""}
${S.tasks.items.length ? `<li>Tasks from your therapist: ${S.tasks.items.map(id => esc(exById(id)?.tytul || lessonById(id)?.tytul || id)).join(", ")}</li>` : ""}
</ul></div>
${body || "<section><p>No entries in this period.</p></section>"}
<footer>${esc(CONFIG.nazwa)} · ${esc(CONFIG.gabinet)}<br>Confidential document, intended for the therapist only.<br>© ${CONFIG.rok} ${esc(CONFIG.autor)}. All rights reserved.</footer>
<script type="application/json" id="dane">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</main></body></html>`;
}

/* ───────── WIĘCEJ ───────── */
function vWiecej(m) {
  setHeader("More"); setTab("wiecej");
  const used = (localStorage.getItem(KEY) || "").length;
  m.innerHTML = `
  <div class="card"><span class="lbl">Your name (shown in the report)</span><input type="text" id="nm" value="${esc(S.settings.name)}" placeholder="e.g. Anna"></div>
  <div class="card"><b>Tasks from your therapist</b><p>If your therapist gave you a task code, paste it here. The tasks will appear on the Start screen.</p>
    <div class="row"><input type="text" id="code" placeholder="e.g. kolo,tryby,l3-2"><button class="btn" id="addCode">Add</button></div>
    ${S.tasks.items.length ? `<p class="meta">Current: ${S.tasks.items.map(id => esc(exById(id)?.tytul || lessonById(id)?.tytul || id)).join(", ")}</p><button class="btn ghost" id="clrTasks">Clear tasks</button>` : ""}</div>
  <div class="card"><b>Backup</b><p>Save a copy of all your entries, e.g. before changing phones. You can then load the copy on your new device.</p>
    <div class="row"><button class="btn" id="bk">Save a copy</button><label class="btn ghost">Load a copy<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
    <p class="meta">Entries: ${S.entries.length} · storage used: ${(used / 1024).toFixed(0)} KB</p></div>
  <div class="list">
    <a class="item" href="#/przypomnienia"><span class="it">Reminders<small>${NATIVE ? (S.reminders.filter(r => r.on).length ? S.reminders.filter(r => r.on).map(r => r.h).join(", ") : "off") : "daily notifications from your phone’s calendar"}</small></span>${ICON.chev}</a>
    ${NATIVE ? "" : `<a class="item" href="#/instalacja"><span class="it">Installation and offline use<small>How to add the app to your home screen</small></span>${ICON.chev}</a>`}
    <a class="item" href="#/terapeuta"><span class="it">For the therapist<small>Create a link and code with tasks</small></span>${ICON.chev}</a>
  </div>
  <div class="card"><b>Privacy</b><p>Everything you enter is stored only on this device, in this browser. The app does not send any data to a server. Your therapist will see your entries only if you send them a report yourself.</p>
  <p>Note: clearing your browser data or removing the app also deletes your entries. It’s worth saving a backup from time to time.</p>
  ${NATIVE ? (CONFIG.adresWWW ? `<p><a href="${esc(CONFIG.adresWWW)}privacy-policy.html" target="_blank" rel="noopener">Full privacy policy</a></p>` : "") : `<p><a href="./privacy-policy.html">Full privacy policy</a></p>`}</div>
  <button class="btn danger ghost" id="wipe">Delete all my data</button>
  <div class="card"><b>Copyright</b><p>${esc(COPYRIGHT)}</p></div>
  <p class="meta center">${esc(CONFIG.nazwa)} ${CONFIG.wersja}<br>© ${CONFIG.rok} ${esc(CONFIG.autor)}</p>`;
  $("#nm").oninput = ev => { S.settings.name = ev.target.value.trim(); save(); };
  $("#addCode").onclick = () => { if (applyTasks($("#code").value)) render(); };
  $("#clrTasks")?.addEventListener("click", () => { S.tasks = { items: [], od: null }; save(); render(); });
  $("#bk").onclick = () => { const blob = new Blob([JSON.stringify({ app: CONFIG.nazwa, kopia: true, zapisano: new Date().toISOString(), stan: S }, null, 1)], { type: "application/json" }); shareFile(blob, `My_Map_backup_${toDateInput(new Date())}.json`, "Backup"); };
  $("#imp").onchange = async ev => {
    const f = ev.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text()); const st = j.stan || j;
      if (!Array.isArray(st.entries)) throw 0;
      const have = new Set(S.entries.map(e => e.id)); let n = 0;
      st.entries.forEach(e => { if (!have.has(e.id)) { S.entries.push(e); n++; } });
      S.read = Object.assign({}, st.read || {}, S.read);
      if (!S.settings.name && st.settings?.name) S.settings.name = st.settings.name;
      save(); toast(`Loaded ${n} new entries`); render();
    } catch (e) { toast("This is not a valid backup file."); }
  };
  $("#wipe").onclick = () => {
    if (!confirm("Are you sure you want to delete all entries and settings from this device?")) return;
    if (!confirm("This is the last warning. Your data will be deleted permanently.")) return;
    S = def(); save(); toast("Data deleted"); location.hash = "#/";
  };
}

function parseCode(code) {
  let s = String(code || "").trim();
  const m = s.match(/(?:zadania|tasks)=([^&#\s]+)/); if (m) s = decodeURIComponent(m[1]);
  return [...new Set(s.split(/[,;\s]+/).map(x => x.trim()).filter(Boolean).map(id => ALIASY[id] || id).filter(id => exById(id) || lessonById(id)))];
}
function applyTasks(code) {
  const ids = parseCode(code);
  if (!ids.length) { toast("Task code not recognised."); return false; }
  S.tasks = { items: ids, od: new Date().toISOString() }; save();
  toast(`Tasks from your therapist added: ${ids.length}`); return true;
}

function vInstalacja(m) {
  setHeader("Installation", "#/wiecej"); setTab("wiecej");
  m.innerHTML = `<article class="lesson">
  <h1>How to add the app to your home screen</h1>
  ${isStandalone() ? `<div class="tip">The app is already installed. You are using it from your home screen.</div>` : ""}
  <h3>iPhone and iPad (Safari)</h3>
  <ol><li>Open the link in <b>Safari</b>.</li><li>Tap the <b>Share</b> button (a square with an arrow pointing up) at the bottom of the screen.</li><li>Scroll down and choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. The My Map icon will appear on your screen.</li></ol>
  <div class="note"><b>Important on iPhone:</b> entries made in Safari and entries made in the app opened from the home screen are stored separately. Once you have added the icon, use only the icon.</div>
  <h3>Android (Chrome)</h3>
  <ol><li>Open the link in <b>Chrome</b>.</li><li>Tap the <b>⋮</b> menu in the top-right corner.</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li></ol>
  <h3>Working offline</h3>
  <p>After you open it for the first time, the app also works offline. You only need the internet to download new content.</p>
  <h3>Changing phones</h3>
  <p>In the More tab, save a backup, send the file to your new phone and load it there in the same place.</p></article>`;
}

function vTerapeuta(m) {
  setHeader("For the therapist", "#/wiecej"); setTab("wiecej");
  const base = NATIVE ? (CONFIG.adresWWW || "(web address not set)") : (CONFIG.adresWWW || location.origin + location.pathname);
  m.innerHTML = `<p class="lead">Select exercises and lessons for the coming week. The app will prepare a code, a link and a ready-to-paste email snippet.</p>
  ${ETAPY_CW.map(et => `<div class="card"><b>${et.dodatkowy ? et.tytul : "Stage " + et.id + " · " + esc(et.tytul)}</b><div class="chips tsel">${CWICZENIA.filter(c => c.etap === et.id).map(c => `<button type="button" data-v="${c.id}">${esc(c.tytul)}</button>`).join("")}</div></div>`).join("")}
  <div class="card"><b>Lessons</b><div class="chips tsel">${LEKCJE.filter(l => l.etap !== 7).map(l => `<button type="button" data-v="${l.id}">${etapById(l.etap).dodatkowy ? "P" : l.etap}. ${esc(l.tytul)}</button>`).join("")}</div></div>
  <div class="card"><span class="lbl">Task code</span><input type="text" id="tcode" readonly>
  <span class="lbl">Link with tasks</span><input type="text" id="tlink" readonly>
  <span class="lbl">Email snippet</span><textarea id="tmail" rows="12" readonly></textarea>
  <div class="row"><button class="btn" id="cp3">Copy email snippet</button><button class="btn ghost" id="cp1">Copy code</button><button class="btn ghost" id="cp2">Copy link</button></div></div>`;
  const upd = () => {
    const ids = $$(".tsel button.on", m).map(b => b.dataset.v);
    $("#tcode").value = ids.join(",");
    $("#tlink").value = ids.length ? `${base}?tasks=${ids.join(",")}` : base;
    $("#tmail").value = mailBlock(ids, base);
  };
  m.addEventListener("click", ev => { const b = ev.target.closest(".tsel button"); if (b) { b.classList.toggle("on"); upd(); } });
  const cp = async id => { try { await navigator.clipboard.writeText($(id).value); toast("Copied"); } catch (e) { $(id).select(); toast("Selected – copy it manually"); } };
  $("#cp1").onclick = () => cp("#tcode"); $("#cp2").onclick = () => cp("#tlink"); $("#cp3").onclick = () => cp("#tmail");
  upd();
}

/* Email text */
function mailBlock(ids, base) {
  const items = ids.map(id => exById(id) ? `• ${exById(id).tytul} (exercise)` : lessonById(id) ? `• ${lessonById(id).tytul} (lesson)` : "").filter(Boolean);
  const kod = ids.join(",");
  return [
    "Exercises for this week in the My Map app:",
    ...(items.length ? items : ["• (choose tasks)"]),
    "",
    `Open: ${ids.length ? `${base}?tasks=${kod}` : base}`,
    "",
    "If you already have My Map on your home screen, copy this code and on the Start screen tap “Paste task code”:",
    kod || "(code)",
    "",
    "First time? Open the link in Safari (iPhone) or Chrome (Android) and add the app to your home screen: iPhone – Share → Add to Home Screen; Android – menu ⋮ → Install app. After that, use only the icon.",
    "Your entries are stored only on your phone. Before the session, send me a report: Report tab → Send report."
  ].join("\n");
}


function vNoweZadania(m) {
  setHeader("Tasks from your therapist"); setTab("start");
  const ids = S.tasks.items, kod = ids.join(",");
  m.innerHTML = `<section class="hero small-hero"><div class="hero-txt"><span class="pill light">New tasks</span><h1>You have tasks for this week.</h1></div></section>
  <div class="list">${ids.map(id => { const ex = exById(id), lk = lessonById(id); return ex ? `<a class="item" href="#/cwiczenie/${ex.id}"><span class="tag t-cw">exercise</span><span class="it">${esc(ex.tytul)}</span>${ICON.chev}</a>` : `<a class="item" href="#/lekcja/${id}"><span class="tag t-lk">lesson</span><span class="it">${esc(lk.tytul)}</span>${ICON.chev}</a>`; }).join("")}</div>
  <div class="card"><b>Already have My Map on your home screen?</b><p>On iPhone, the app opened from the icon has separate storage. Copy the code and paste it in the app: Start → “Paste task code”.</p>
  <input type="text" readonly value="${esc(kod)}" id="kod"><div class="row"><button class="btn" id="cpk">Copy code</button></div></div>
  <div class="card"><b>First time?</b><p>Add the app to your home screen: tap <b>Share</b> (a square with an arrow) → <b>Add to Home Screen</b> → <b>Add</b>. Then open it from the icon and paste the code.</p><a class="btn ghost" href="#/instalacja">Detailed instructions</a></div>
  <a class="btn ghost" href="#/">Continue to the app here</a>`;
  $("#cpk").onclick = async () => { try { await navigator.clipboard.writeText(kod); toast("Code copied"); } catch (e) { $("#kod").select(); } };
}

/* ───────── REMINDERS ───────── */
function vPrzypomnienia(m) {
  setHeader("Reminders", "#/wiecej"); setTab("wiecej");
  ensureReminders();
  if (!NATIVE) return vPrzypomnieniaKalendarz(m);
  const opts = id => CWICZENIA.map(c => `<option value="${c.id}" ${c.id === id ? "selected" : ""}>${esc(c.tytul)}</option>`).join("");
  m.innerHTML = `<p class="lead">Your phone will remind you about an exercise every day at the time you choose. Tapping the notification opens a new entry.</p>
    <div id="rems">${S.reminders.map(r => `<div class="card rem" data-id="${r.id}">
      <label class="switch"><input type="checkbox" data-k="on" ${r.on ? "checked" : ""}><span>${r.on ? "On" : "Off"}</span></label>
      <div class="row"><input type="time" data-k="h" value="${esc(r.h)}"><select data-k="ex">${opts(r.ex)}</select></div>
      <input type="text" data-k="txt" value="${esc(r.txt)}" placeholder="Reminder text">
      <button type="button" class="btn ghost danger sm" data-del="${r.id}">Delete</button></div>`).join("")}</div>
    <button type="button" class="btn ghost" id="addRem">+ Add reminder</button>
    <button type="button" class="btn big" id="saveRem">Save reminders</button>
    <p class="meta">Reminders work offline. If they don’t appear, check that the app is allowed to send notifications in your phone settings.</p>`;
  const box = $("#rems");
  box.addEventListener("input", ev => {
    const c = ev.target.closest(".rem"), k = ev.target.dataset.k; if (!c || !k) return;
    const r = S.reminders.find(x => x.id === Number(c.dataset.id));
    r[k] = ev.target.type === "checkbox" ? ev.target.checked : ev.target.value;
    if (k === "on") ev.target.nextElementSibling.textContent = r.on ? "On" : "Off";
    if (k === "ex") { const ex = exById(r.ex); if (ex) { r.txt = `${ex.tytul}: time for a short entry.`; c.querySelector("[data-k=txt]").value = r.txt; } }
  });
  box.addEventListener("click", ev => {
    const id = Number(ev.target.dataset.del); if (!id) return;
    S.reminders = S.reminders.filter(x => x.id !== id); save(); render();
  });
  $("#addRem").onclick = () => {
    const id = Math.max(0, ...S.reminders.map(r => r.id)) + 1;
    S.reminders.push({ id, on: true, h: "19:00", ex: "pauza", txt: "Pause: what am I feeling and what do I need right now?" }); save(); render();
  };
  $("#saveRem").onclick = async () => { save(); const n = await scheduleReminders(true); if (n >= 0) toast(n ? `Reminders set: ${n}` : "Reminders off"); };
}

async function scheduleReminders(ask) {
  const LN = PLUG.LocalNotifications; if (!LN) return -1;
  try {
    const pend = await LN.getPending();
    if (pend.notifications && pend.notifications.length) await LN.cancel({ notifications: pend.notifications.map(n => ({ id: n.id })) });
    const act = S.reminders.filter(r => r.on && /^\d{2}:\d{2}$/.test(r.h));
    if (!act.length) return 0;
    let perm = await LN.checkPermissions();
    if (perm.display !== "granted" && ask) perm = await LN.requestPermissions();
    if (perm.display !== "granted") { toast("Notifications are not allowed. Turn them on in your phone settings."); return -1; }
    await LN.schedule({ notifications: act.map(r => {
      const [hour, minute] = r.h.split(":").map(Number);
      return { id: r.id, title: CONFIG.nazwa, body: r.txt || "Time for a short entry.", schedule: { on: { hour, minute } }, extra: { route: "#/wpis/" + r.ex + "/nowy" } };
    }) });
    return act.length;
  } catch (e) { toast("Could not set reminders."); return -1; }
}

function ensureReminders() { if (!Array.isArray(S.reminders)) { S.reminders = defaultReminders(); save(); } }
function initNative() {
  if (!NATIVE) return;
  if (!Array.isArray(S.reminders)) { S.reminders = defaultReminders(); save(); }
  PLUG.LocalNotifications?.addListener("localNotificationActionPerformed", a => {
    const r = a && a.notification && a.notification.extra && a.notification.extra.route;
    if (r) location.hash = r;
  });
  PLUG.App?.addListener("backButton", () => {
    if (curRoute === "start") PLUG.App.exitApp(); else history.back();
  });
  scheduleReminders(false);
}

/* Web version: reminders via the phone calendar (no server) */
function vPrzypomnieniaKalendarz(m) {
  const opts = id => CWICZENIA.map(c => `<option value="${c.id}" ${c.id === id ? "selected" : ""}>${esc(c.tytul)}</option>`).join("");
  const apple = isIOS() || /Macintosh/.test(navigator.userAgent);
  m.innerHTML = `<p class="lead">Set the times and exercises, then add the reminders to your phone’s calendar. The calendar will notify you every day at that time, even when the app is closed.</p>
    <div id="rems">${S.reminders.map(r => `<div class="card rem" data-id="${r.id}">
      <label class="switch"><input type="checkbox" data-k="on" ${r.on ? "checked" : ""}><span>${r.on ? "Add to calendar" : "Skip"}</span></label>
      <div class="row"><input type="time" data-k="h" value="${esc(r.h)}"><select data-k="ex">${opts(r.ex)}</select></div>
      <input type="text" data-k="txt" value="${esc(r.txt)}" placeholder="Reminder text">
      <button type="button" class="btn ghost danger sm" data-del="${r.id}">Delete</button></div>`).join("")}</div>
    <button type="button" class="btn ghost" id="addRem">+ Add a time</button>
    <div class="card soft"><b>Add the selected ones to your calendar</b>
      <div class="row stack">
        <button type="button" class="btn${apple ? "" : " ghost"}" id="calApple">Apple Calendar (iPhone, iPad, Mac)</button>
        <button type="button" class="btn${apple ? " ghost" : ""}" id="calGoogle">Google Calendar (Android)</button>
      </div>
      <div id="gLinks"></div>
      <p class="meta">iPhone: after tapping the button, choose “Add All”. Android: Google Calendar opens for each time – tap “Save”.</p></div>
    <details class="howto"><summary>How to change or turn off reminders?</summary><p>Reminders are ordinary events in your calendar that repeat every day. To change or remove them, open the “My Map…” event in your calendar and choose <b>Delete Event → Delete All Future Events</b>. Then you can add new times here.</p>
    <p>After a notification, open My Map <b>from the icon on your home screen</b>. Your entries are there.</p></details>`;
  const box = $("#rems");
  box.addEventListener("input", ev => {
    const c = ev.target.closest(".rem"), k = ev.target.dataset.k; if (!c || !k) return;
    const r = S.reminders.find(x => x.id === Number(c.dataset.id));
    r[k] = ev.target.type === "checkbox" ? ev.target.checked : ev.target.value;
    if (k === "on") ev.target.nextElementSibling.textContent = r.on ? "Add to calendar" : "Skip";
    if (k === "ex") { const ex = exById(r.ex); if (ex) { r.txt = `${ex.tytul}: time for a short entry.`; c.querySelector("[data-k=txt]").value = r.txt; } }
    save();
  });
  box.addEventListener("click", ev => { const id = Number(ev.target.dataset.del); if (!id) return; S.reminders = S.reminders.filter(x => x.id !== id); save(); render(); });
  $("#addRem").onclick = () => { const id = Math.max(0, ...S.reminders.map(r => r.id)) + 1; S.reminders.push({ id, on: true, h: "19:00", ex: "pauza", txt: "Pause: what am I feeling and what do I need right now?" }); save(); render(); };
  const chosen = () => { const a = S.reminders.filter(r => r.on && /^\d{2}:\d{2}$/.test(r.h)); if (!a.length) toast("Select at least one time."); return a; };
  $("#calApple").onclick = () => { const a = chosen(); if (a.length) openIcs(buildIcs(a)); };
  $("#calGoogle").onclick = () => {
    const a = chosen(); if (!a.length) return;
    const links = a.map(r => ({ r, url: googleCalUrl(r) }));
    if (links.length === 1) { window.open(links[0].url, "_blank"); return; }
    $("#gLinks").innerHTML = `<p class="meta">Tap each time in turn:</p><div class="list">${links.map(l => `<a class="item" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="it">${esc(l.r.h)} · ${esc(exById(l.r.ex)?.tytul || "")}</span>${ICON.chev}</a>`).join("")}</div>`;
  };
}

function calStart(h) {
  const [hh, mm] = h.split(":").map(Number);
  const d = new Date(); d.setSeconds(0, 0); d.setHours(hh, mm);
  if (d < new Date()) d.setDate(d.getDate() + 1);
  return d;
}
const icsDate = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const icsEsc = s => String(s || "").replace(/\\/g, "\\\\").replace(/[,;]/g, m => "\\" + m).replace(/\n/g, "\\n");
function buildIcs(list) {
  const now = new Date(), stamp = now.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const ev = list.map(r => {
    const ex = exById(r.ex);
    return ["BEGIN:VEVENT", `UID:mymap-en-${r.id}-${now.getTime()}@gabinety-cbt-mlynska`, `DTSTAMP:${stamp}`,
      `DTSTART:${icsDate(calStart(r.h))}`, "DURATION:PT10M", "RRULE:FREQ=DAILY",
      `SUMMARY:${icsEsc("My Map: " + (r.txt || (ex ? ex.tytul : "short entry")))}`,
      `DESCRIPTION:${icsEsc("Open My Map from the icon on your phone and make a short entry" + (ex ? ": " + ex.tytul : "") + ".")}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(r.txt || "My Map")}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT"].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gabinety CBT Mlynska//My Map//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", ...ev, "END:VCALENDAR"].join("\r\n") + "\r\n";
}
function openIcs(ics) {
  if (isIOS()) { location.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics); return; }
  download(new Blob([ics], { type: "text/calendar" }), "My_Map_reminders.ics");
}
function googleCalUrl(r) {
  const ex = exById(r.ex), d = calStart(r.h), e = new Date(d.getTime() + 10 * 60000);
  const q = new URLSearchParams({ action: "TEMPLATE", text: "My Map: " + (r.txt || (ex ? ex.tytul : "short entry")),
    dates: `${icsDate(d)}/${icsDate(e)}`, ctz: Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Warsaw", recur: "RRULE:FREQ=DAILY",
    details: "Open My Map and make a short entry" + (ex ? ": " + ex.tytul : "") + (CONFIG.adresWWW ? "\n" + CONFIG.adresWWW : "") });
  return "https://calendar.google.com/calendar/render?" + q.toString();
}

/* ───────── start ───────── */
(function init() {
  const q = new URLSearchParams(location.search);
  if (q.get("zadania") || q.get("tasks")) {
    const ok = applyTasks(q.get("zadania") || q.get("tasks"));
    history.replaceState(null, "", location.pathname + "#/");
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  initNative();
  if (!NATIVE && "serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
    let had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) $("#update").hidden = false; had = true; });
  }
  $("#update").onclick = () => location.reload();
  $("#hdr-search").onclick = () => { location.hash = "#/szukaj/"; };
  render();
})();
