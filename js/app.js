/* Jumla · جُمْلَة — swipe flashcards for Arabic
 * Swipe LEFT  = repeat (card returns in a few cards, memory box resets)
 * Swipe RIGHT = learned (card moves up a Leitner box → reviewed later)
 * Tap card    = reveal
 * Dialect setting: "msa" (Modern Standard) or "eg" (Egyptian). One at a time.
 */
(() => {
  "use strict";

  // ---------- data index ---------------------------------------------------
  const LEVELS = window.CURRICULUM;
  const GLYPH = { foundations: "أ", beginner: "ب", intermediate: "ج", advanced: "د", egyptian: "م" };
  const CARDS = {}, UNITS = {}, ORDER_ALL = [];
  for (const level of LEVELS) {
    level.units.forEach((u, ui) => {
      u.level = level.id;
      u.n = ui + 1;
      u.ids = u.cards.map((c, i) => {
        const id = `${u.id}-${String(i).padStart(2, "0")}`;
        CARDS[id] = { id, unit: u.id, level: level.id, ar: c[0], tr: c[1], en: c[2], eg: c[3] || "", ex: c[4] || "" };
        return id;
      });
      UNITS[u.id] = u;
      ORDER_ALL.push(u);
    });
  }
  const ROOTS_LEVEL = { id: "roots", name: "Word roots", units: [] };
  const levelById = (id) => (id === "roots" ? ROOTS_LEVEL : LEVELS.find((l) => l.id === id));

  // ---------- word roots ----------------------------------------------------
  const ROOTS = window.ROOTS || [];
  const ROOT = {};
  const norm = (s) => {
    let t = s.replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/[؟?!.,،]/g, "").trim();
    if (t.startsWith("ال") && t.length > 4) t = t.slice(2);
    return t;
  };
  const wordIndex = new Map();
  for (const r of ROOTS) {
    ROOT[r.k] = r;
    r.ids = r.w.map((w, i) => {
      const id = `r:${r.k}:${i}`;
      CARDS[id] = { id, unit: "root:" + r.k, level: "roots", ar: w[0], tr: w[1], en: w[2], eg: "", ex: `Root ${r.l} · ${r.m}`, pat: w[3], root: r.k };
      const n = norm(w[0]);
      if (w[3] !== "careful" && !wordIndex.has(n)) wordIndex.set(n, r.k);
      return id;
    });
  }
  // match course cards to a root family by their Arabic
  const cardRoot = {}, courseByWord = new Map();
  for (const id in CARDS) {
    const c = CARDS[id];
    if (c.root) continue;
    const parts = c.ar.split(/[\/·→]/).map((x) => x.trim()).filter(Boolean);
    for (const p of parts) { const n = norm(p); if (!courseByWord.has(n)) courseByWord.set(n, []); courseByWord.get(n).push(id); }
    let hit = null;
    for (const p of parts) { hit = wordIndex.get(norm(p)); if (hit) break; }
    if (!hit) for (const p of parts) { for (const w of p.split(/\s+/)) { hit = wordIndex.get(norm(w)); if (hit) break; } if (hit) break; }
    if (hit) cardRoot[id] = hit;
  }
  const rootOf = (id) => CARDS[id].root || cardRoot[id] || null;
  const rootIds = () => ROOTS.flatMap((r) => r.ids);

  // ---------- persistence ---------------------------------------------------
  const KEY = "harf.v2";
  const DAY = 86400000;
  const INTERVAL = [0, 1, 3, 7, 16, 35]; // days per Leitner box
  const defaults = () => ({ cards: {}, days: {}, xp: 0, ui: {}, settings: { translit: true, front: "ar", dialect: "msa" } });
  let S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = defaults(); }
  S.settings = Object.assign(defaults().settings, S.settings);
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const bump = () => { const k = dayKey(); S.days[k] = (S.days[k] || 0) + 1; };

  // dialect-aware views of the course
  const isEg = () => S.settings.dialect === "eg";
  const levels = () => LEVELS.filter((l) => isEg() || !l.altLabel);
  const order = () => levels().flatMap((l) => l.units);
  const allIds = () => order().flatMap((u) => u.ids);

  const st = (id) => S.cards[id];
  const isLearned = (id) => (st(id)?.b || 0) >= 1;
  const isDue = (id) => !!st(id) && st(id).due <= Date.now();
  const learnedIn = (ids) => ids.filter(isLearned).length;
  const levelIds = (lv) => levelById(lv).units.flatMap((u) => u.ids);
  const dueIds = () => { const ok = new Set([...allIds(), ...rootIds()]); return Object.keys(S.cards).filter((id) => ok.has(id) && isDue(id)).sort((a, b) => st(a).due - st(b).due); };
  const totalLearned = () => allIds().filter(isLearned).length;
  const nextUnit = (lv) => (lv ? levelById(lv).units : order()).find((u) => learnedIn(u.ids) < u.ids.length) || null;
  const unitsDone = () => order().filter((u) => learnedIn(u.ids) === u.ids.length).length;

  function streak() {
    let n = 0;
    const d = new Date();
    if (!S.days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (S.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  // what a card shows in the current dialect
  function face(c) {
    const lvl = levelById(c.level);
    const hasAr = (s) => /[؀-ۿ]/.test(s);
    if (lvl.altLabel) return { ar: c.ar, tr: c.tr, en: c.en, note: c.ex }; // Egyptian track: front is already Egyptian
    if (isEg() && c.eg) {
      if (hasAr(c.eg)) {
        const [ar, ...rest] = c.eg.split("·").map((s) => s.trim());
        return { ar, tr: rest.join(" · ") || c.tr, en: c.en, note: c.ex };
      }
      return { ar: c.ar, tr: c.tr, en: c.en, note: c.ex, egNote: c.eg }; // e.g. "pronounced g"
    }
    return { ar: c.ar, tr: c.tr, en: c.en, note: c.ex };
  }

  // ---------- helpers -------------------------------------------------------
  const $app = document.getElementById("app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const go = (h) => { location.hash = h; };
  const theme = (t) => { document.body.dataset.theme = t; };
  const stripHarakat = (s) => s.replace(/[ً-ٰٟـ]/g, "");
  const arabize = (s) => s.replace(/([؀-ۿ][؀-ۿً-ٰ\s()]*[؀-ۿً-ٰ]|[؀-ۿ])/g, '<span class="ar">$1</span>');

  const I = {
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`,
    review: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="13" height="16" rx="3"/><path d="M4 7v11a3 3 0 0 0 3 3h9"/></svg>`,
    stats: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 20v-7M12 20V5M19 20v-11"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M2.5 12h3M18.5 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
    root: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 12c0-4 3-7 8-7 0 4-3 7-8 7z"/><path d="M12 14c0-3-2.5-5.5-7-5.5 0 3.5 2.5 5.5 7 5.5z"/><path d="M8 21h8"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>`,
  };

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 1600);
  }

  function tabs(active) {
    const due = dueIds().length;
    const b = (id, href, icon, label, badge = "") => `<button class="${active === id ? "on" : ""}" data-go="${href}">${icon}<span>${label}</span>${badge}</button>`;
    return `<nav class="tabs">
      ${b("home", "#/", I.home, "Learn")}
      ${b("review", "#/deck/review", I.review, "Review", due ? `<span class="badge">${due > 99 ? "99+" : due}</span>` : "")}
      ${b("roots", "#/roots", I.root, "Roots")}
      ${b("progress", "#/progress", I.stats, "Progress")}
      ${b("settings", "#/settings", I.gear, "Settings")}
    </nav>`;
  }

  function statsBar() {
    const s = streak();
    return `<header class="stats-bar">
      <button class="wordmark" data-go="#/" aria-label="Jumla home"><img src="assets/wordmark.png" alt="Jumla · جملة"></button>
      <button class="stat-chip fire ${s ? "" : "dim"}" data-go="#/progress" aria-label="${s} day streak"><span class="e">🔥</span>${s}</button>
    </header>`;
  }

  // ---------- HOME (level path) ---------------------------------------------
  function viewHome() {
    const lvls = levels();
    const nu = nextUnit();
    let lvId = S.ui.level && lvls.some((l) => l.id === S.ui.level) ? S.ui.level : (nu ? nu.level : lvls[0].id);
    const l = levelById(lvId);
    theme(lvId);
    const ids = levelIds(lvId);
    const learned = learnedIn(ids);
    const nextHere = nextUnit(lvId);
    const due = dueIds().length;
    const OFF = [0, 52, 78, 52, 0, -52, -78, -52];

    const nodes = l.units.map((u, i) => {
      const ln = learnedIn(u.ids);
      const done = ln === u.ids.length;
      const next = nextHere && nextHere.id === u.id;
      let cls = "node", inner = `<span>${u.n}</span>`, style = "";
      if (done) { cls += " done"; inner = I.check; }
      else if (next) { cls += " next"; inner = I.star; }
      else if (ln) { cls += " part"; style = `--p:${pct(ln, u.ids.length)}`; inner = `<span>${pct(ln, u.ids.length)}%</span>`; }
      return `<div class="node-wrap" style="transform:translateX(${OFF[i % OFF.length]}px)">
        <button class="${cls}" style="${style}" data-go="#/unit/${u.id}" aria-label="${esc(u.title)}">${inner}</button>
        <div class="node-label">${esc(u.title)}</div>
      </div>`;
    }).join("");

    $app.innerHTML = `<div class="screen fade-in">
      ${statsBar()}
      <div class="levels">${lvls.map((x) => `<button class="lv-chip t-${x.id} ${x.id === lvId ? "on" : ""}" data-level="${x.id}">${x.name}</button>`).join("")}</div>
      <section class="banner">
        <div class="top">
          <div><div class="kicker">${esc(l.code)} · ${l.units.length} lessons</div><div class="h1">${esc(l.name)}</div></div>
          <span class="ar">${l.ar}</span>
        </div>
        <p class="t">${esc(l.tagline)}</p>
        <div class="meter"><div class="bar"><i style="width:${pct(learned, ids.length)}%"></i></div><span class="small">${learned}/${ids.length} words</span></div>
        ${nextHere ? `<button class="btn" data-go="#/unit/${nextHere.id}">${learnedIn(nextHere.ids) ? "Continue" : "Start"} · ${esc(nextHere.title)}</button>` : `<button class="btn ghost" data-deck="review">Level complete · Review</button>`}
      </section>
      ${due ? `<button class="tile review-card" data-go="#/deck/review"><span class="ic">🔁</span>
        <span><div class="h3">Review time</div><div class="small">Cards your memory is about to drop</div></span><span class="n">${due}</span></button>` : ""}
      <div class="path">${nodes}</div>
    </div>${tabs("home")}`;
  }

  // ---------- ROOTS ---------------------------------------------------------
  const wordKnown = (r, i) => isLearned(r.ids[i]) || (courseByWord.get(norm(r.w[i][0])) || []).some(isLearned);
  const knownIn = (r) => r.w.filter((_, i) => wordKnown(r, i)).length;
  const rootChip = (k, big) => { const r = ROOT[k]; return `<button class="root-chip${big ? " big" : ""}" data-go="#/root/${k}"><span class="sprout">🌱</span><span class="ar">${r.l}</span><span class="m">${esc(r.m)}</span><span class="arr">›</span></button>`; };

  function viewRoots() {
    theme("roots");
    const list = ROOTS.map((r, i) => ({ r, i, k: knownIn(r) })).sort((a, b) => (b.k > 0) - (a.k > 0) || a.i - b.i);
    const met = list.filter((x) => x.k).length;
    $app.innerHTML = `<div class="screen fade-in">
      ${statsBar()}
      <div class="roots-hero">
        <div class="kicker">Word roots · الجُذُور</div>
        <div class="h1">One root, many words</div>
        <p>Almost every Arabic word is built from a <b>3‑letter root</b> that carries a meaning. Learn the root once and you can guess whole families of words.</p>
        <div class="root-demo">
          <div class="rd-root"><span class="ar">ك ت ب</span><span>writing</span></div>
          <div class="rd-words">
            <span><b class="ar">كَاتِب</b>writer</span><span><b class="ar">مَكْتَب</b>office</span>
            <span><b class="ar">مَكْتُوب</b>written</span><span><b class="ar">كِتَاب</b>book</span>
          </div>
        </div>
      </div>
      <div class="tile panel patterns">
        <span class="h3">Patterns to spot</span>
        <div class="pat-row"><span class="ar">فَاعِل</span><span><b>doer</b> — the one who does it</span></div>
        <div class="pat-row"><span class="ar">مَفْعُول</span><span><b>done-to</b> — the thing it's done to</span></div>
        <div class="pat-row"><span class="ar">مَفْعَل</span><span><b>place</b> — where it happens</span></div>
        <div class="pat-row"><span class="ar">مِفْعَال</span><span><b>tool</b> — what you do it with</span></div>
        <div class="pat-row"><span class="ar">أَفْعَل</span><span><b>comparative</b> — bigger, better…</span></div>
        <p class="small" style="margin-top:8px;line-height:1.5">ف ع ل stand in for the three root letters.</p>
      </div>
      <div class="row" style="margin-top:20px"><span class="h2">${ROOTS.length} root families</span><span class="small">${met} met so far</span></div>
      <div class="roots-grid">${list.map(({ r, k }) => `<button class="root-tile ${k ? "met" : ""}" data-go="#/root/${r.k}">
        <span class="ar">${r.l}</span><span class="m">${esc(r.m)}</span>
        <span class="bar thin"><i style="width:${pct(k, r.w.length)}%"></i></span><span class="cnt">${k}/${r.w.length} words</span></button>`).join("")}</div>
    </div>${tabs("roots")}`;
  }

  function viewRoot(k) {
    const r = ROOT[k];
    if (!r) return go("#/roots");
    theme("roots");
    const k2 = knownIn(r);
    const letters = r.l.split(" ");
    $app.innerHTML = `<div class="screen no-tabs fade-in">
      <div class="top-x"><button class="icon-btn" data-go="#/roots" aria-label="Back">${I.close}</button><div class="bar thin"><i style="width:${pct(k2, r.w.length)}%"></i></div><span class="small">${k2}/${r.w.length}</span></div>
      <div class="root-head">
        <div class="letters">${letters.map((x) => `<span class="ar">${x}</span>`).join("")}</div>
        <div class="kicker">Root meaning</div>
        <div class="h1">${esc(r.m)}</div>
      </div>
      <p class="blk-p" style="margin-top:14px">Every word below contains the letters <span class="ar" style="white-space:nowrap">${r.l}</span> in the same order. The extra letters around them (the pattern) tell you <i>what kind</i> of word it is.</p>
      <div class="word-list">${r.w.map((w, i) => `<div class="tile word-row ${wordKnown(r, i) ? "known" : ""}">
        <span class="ar">${esc(w[0])}</span>
        <span class="info"><b>${esc(w[2])}</b><span class="tr">${esc(w[1])}</span></span>
        <span class="pat ${w[3] === "careful" ? "warn" : ""}">${wordKnown(r, i) ? "✓ " : ""}${esc(w[3])}</span>
      </div>`).join("")}</div>
      <div class="sticky-cta"><button class="btn" data-deck="root:${r.k}" data-all="1">Study this family · ${r.w.length} cards</button></div>
    </div>`;
  }

  // ---------- LESSON --------------------------------------------------------
  function renderBlock(b) {
    const [type, ...a] = b;
    if (type === "h") return `<h3 class="blk-h">${esc(a[0])}</h3>`;
    if (type === "p") {
      // MSA mode: drop sentences that are about the Egyptian dialect
      const text = isEg() ? a[0] : a[0].split(/(?<=[.!?؟])\s+/).filter((x) => !/Egyptian|Cairo/.test(x)).join(" ");
      return text ? `<p class="blk-p">${arabize(esc(text))}</p>` : "";
    }
    if (type === "tip") return `<div class="blk-tip"><span class="e">💡</span><span>${arabize(esc(a[0]))}</span></div>`;
    if (type === "ex") return `<div class="tile blk-ex"><span class="tr">${esc(a[1])}</span><span class="ar">${esc(a[0])}</span><span class="en">${esc(a[2])}</span></div>`;
    if (type === "table") return `<div class="tbl-wrap"><table class="tbl"><tr>${a[0].map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${a[1].map((r) => `<tr>${r.map((c) => `<td>${arabize(esc(c))}</td>`).join("")}</tr>`).join("")}</table></div>`;
    return "";
  }
  // MSA mode: hide tips that are only about Egyptian, and Egyptian table columns
  const blockVisible = (b) => isEg() || !(b[0] === "tip" && /Egypt/.test(b[1]));
  function msaTable(b) {
    if (isEg() || b[0] !== "table") return b;
    const drop = b[1].indexOf("Egyptian");
    if (drop < 0) return b;
    return ["table", b[1].filter((_, i) => i !== drop), b[2].map((r) => r.filter((_, i) => i !== drop))];
  }

  function viewUnit(uid) {
    const u = UNITS[uid];
    if (!u) return go("#/");
    theme(u.level);
    const l = levelById(u.level);
    const ln = learnedIn(u.ids);
    const fresh = u.ids.filter((id) => !st(id) || isDue(id)).length;
    $app.innerHTML = `<div class="screen no-tabs fade-in">
      <div class="top-x"><button class="icon-btn" data-go="#/" aria-label="Close">${I.close}</button><div class="bar thin"><i style="width:${pct(ln, u.ids.length)}%"></i></div><span class="small">${ln}/${u.ids.length}</span></div>
      <div class="lesson-head">
        <span class="kicker">${l.name} · Lesson ${u.n} of ${l.units.length}</span>
        <span class="ar">${esc(u.ar)}</span>
        <span class="h1">${esc(u.title)}</span>
        <span class="small">${u.ids.length} cards</span>
      </div>
      <div class="goal"><span class="e">🎯</span><span>${esc(u.goal)}</span></div>
      <div class="blocks">${u.lesson.filter(blockVisible).map(msaTable).map(renderBlock).join("")}</div>
      ${(() => { const ks = [...new Set(u.ids.map(rootOf).filter(Boolean))]; return ks.length ? `<h3 class="blk-h">🌱 Word families in this lesson</h3>
        <p class="blk-p">These words grow from roots. Tap one to see its whole family.</p><div class="chip-wrap">${ks.map((k) => rootChip(k)).join("")}</div>` : ""; })()}
      <div class="sticky-cta">
        <button class="btn" data-deck="${u.id}">${fresh ? `Start · ${fresh} cards` : "Practise again"}</button>
        ${fresh && fresh < u.ids.length ? `<button class="btn white" data-deck="${u.id}" data-all="1">Practise all ${u.ids.length}</button>` : ""}
      </div>
    </div>`;
  }

  // ---------- DECK ----------------------------------------------------------
  let session = null, lastResult = null;

  function startSession(kind, all) {
    let ids, title, th;
    if (kind === "review") {
      ids = dueIds().slice(0, 40);
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      title = "Review"; th = "review";
    } else if (kind.startsWith("root:")) {
      const r = ROOT[kind.slice(5)];
      if (!r) return null;
      ids = all ? r.ids.slice() : r.ids.filter((id) => !st(id) || isDue(id));
      if (!ids.length) ids = r.ids.slice();
      title = `Root ${r.l}`; th = "roots";
    } else {
      const u = UNITS[kind];
      if (!u) return null;
      ids = all ? u.ids.slice() : u.ids.filter((id) => !st(id) || isDue(id));
      if (!ids.length) ids = u.ids.slice();
      title = u.title; th = u.level;
    }
    return { kind, title, theme: th, queue: ids, total: ids.length, learned: 0, repeats: 0, xp: 0, lapsed: new Set(), firstTry: 0, flipped: false };
  }

  function viewDeck(kind) {
    if (!session || session.kind !== kind) session = startSession(kind, false);
    if (!session || !session.queue.length) {
      session = null;
      if (kind === "review") return viewEmptyReview();
      return go("#/");
    }
    theme(session.theme);
    renderDeck();
  }

  function viewEmptyReview() {
    theme("review");
    $app.innerHTML = `<div class="screen fade-in">
      ${statsBar()}
      <div class="done-hero"><div style="font-size:72px">🎉</div><div class="h1" style="margin-top:8px">All caught up!</div>
      <p class="small" style="margin-top:10px;font-size:15px;line-height:1.5">Cards you learn come back here right before you'd forget them.</p></div>
      <div style="margin-top:28px"><button class="btn" data-go="#/">Learn something new</button></div>
    </div>${tabs("review")}`;
  }

  function renderDeck() {
    const s = session;
    const c = CARDS[s.queue[0]];
    const f = face(c);
    const cs = st(c.id);
    const tag = !cs ? `<span class="pill new">New word</span>` : cs.b ? `<span class="pill">Level ${cs.b}</span>` : `<span class="pill again">Try again</span>`;
    const plain = stripHarakat(f.ar).replace(/\s/g, "");
    const arCls = plain.length <= 2 ? "xl" : plain.length > 20 ? "long" : "";
    const enFront = S.settings.front === "en";

    const front = enFront ? `<div class="card-en-front">${esc(f.en)}</div>` : `<div class="card-ar ${arCls}">${esc(f.ar)}</div>`;
    const reveal = `
      ${enFront ? `<div class="card-ar ${arCls === "xl" ? "" : arCls}">${esc(f.ar)}</div>` : ""}
      ${S.settings.translit ? `<div class="rv-tr">${esc(f.tr)}</div>` : ""}
      ${enFront ? "" : `<div class="rv-en">${esc(f.en)}</div>`}
      ${f.egNote ? `<div class="rv-box"><span class="lbl">In Egypt</span><span>${esc(f.egNote)}</span></div>` : ""}
      ${f.note && !c.root ? `<div class="rv-box"><span class="lbl">Note</span>${fmtPair(f.note)}</div>` : ""}
      ${c.root ? `<span class="pat">${esc(c.pat)}</span>` : ""}
      ${rootOf(c.id) ? rootChip(rootOf(c.id)) : ""}`;

    $app.innerHTML = `<div class="screen deck no-tabs">
      <div class="top-x"><button class="icon-btn" data-go="${s.kind === "review" ? "#/" : s.kind.startsWith("root:") ? `#/root/${s.kind.slice(5)}` : `#/unit/${s.kind}`}" aria-label="Close">${I.close}</button>
        <div class="bar"><i style="width:${pct(s.learned, s.total)}%"></i></div></div>
      <div class="tally"><span class="rep">Repeat <b>${s.repeats}</b></span><span>${esc(s.title)}</span><span class="ok">Learned <b>${s.learned}</b>/${s.total}</span></div>
      <div class="stage">
        ${s.queue.length > 1 ? `<div class="card behind"></div>` : ""}
        <div class="card ${s.flipped ? "flipped" : ""}" id="card">
          <div class="card-top">${tag}<span class="pill">${esc(levelById(c.level).name)}</span></div>
          <div class="card-body">${front}<div class="hint">👆 Tap to reveal</div><div class="reveal">${reveal}</div></div>
          <div class="stamp left">REPEAT</div><div class="stamp right">GOT IT</div>
        </div>
      </div>
      <div class="actions2">
        <button class="btn rep" id="btnRep">↺ Repeat</button>
        <button class="btn ok" id="btnOk">Learned ✓</button>
      </div>
    </div>`;

    bindSwipe(document.getElementById("card"));
    document.getElementById("btnRep").onclick = () => flyOut(-1);
    document.getElementById("btnOk").onclick = () => flyOut(1);
  }

  function fmtPair(str) {
    return str.split("·").map((p) => p.trim()).map((p) => /[؀-ۿ]/.test(p) && !/[A-Za-z]/.test(p)
      ? `<span class="ar">${esc(p)}</span>` : `<span>${arabize(esc(p))}</span>`).join("");
  }

  function bindSwipe(el) {
    let x0 = 0, y0 = 0, t0 = 0, dx = 0, dy = 0, active = false, moved = false;
    const sL = el.querySelector(".stamp.left"), sR = el.querySelector(".stamp.right");
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".root-chip")) return;
      active = true; moved = false; x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); dx = dy = 0;
      el.classList.remove("anim"); el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!active) return;
      dx = e.clientX - x0; dy = e.clientY - y0;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      el.style.transform = `translate(${dx}px, ${dy * 0.25}px) rotate(${dx / 20}deg)`;
      const k = Math.min(Math.abs(dx) / 90, 1);
      sL.style.opacity = dx < 0 ? k : 0;
      sR.style.opacity = dx > 0 ? k : 0;
    });
    const end = () => {
      if (!active) return;
      active = false;
      const v = Math.abs(dx) / Math.max(1, performance.now() - t0);
      if (!moved) { session.flipped = !session.flipped; el.classList.toggle("flipped", session.flipped); el.style.transform = ""; return; }
      if (Math.abs(dx) > 90 || (v > 0.6 && Math.abs(dx) > 30)) return flyOut(dx > 0 ? 1 : -1, el);
      el.classList.add("anim"); el.style.transform = ""; sL.style.opacity = sR.style.opacity = 0;
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }

  let flying = false;
  function flyOut(dir, el = document.getElementById("card")) {
    if (flying || !el) return;
    flying = true;
    el.classList.add("anim");
    el.querySelector(dir > 0 ? ".stamp.right" : ".stamp.left").style.opacity = 1;
    el.style.transform = `translate(${dir * 140}%, -4%) rotate(${dir * 20}deg)`;
    if (navigator.vibrate) navigator.vibrate(dir > 0 ? 12 : [8, 40, 8]);
    setTimeout(() => { flying = false; answer(dir > 0); }, 240);
  }

  function answer(ok) {
    const s = session;
    const id = s.queue.shift();
    const cur = S.cards[id] || { b: 0, due: 0, seen: 0, ok: 0, rep: 0 };
    cur.seen++;
    if (ok) {
      cur.ok++;
      cur.b = s.lapsed.has(id) ? 1 : Math.min((cur.b || 0) + 1, 5);
      cur.due = Date.now() + INTERVAL[cur.b] * DAY;
      s.learned++;
      if (!s.lapsed.has(id)) s.firstTry++;
      s.xp += 10; S.xp += 10;
    } else {
      cur.rep++;
      cur.b = 0; cur.due = Date.now();
      s.lapsed.add(id);
      s.repeats++;
      s.xp += 2; S.xp += 2;
      s.queue.splice(Math.min(3, s.queue.length), 0, id); // back in ~3 cards
    }
    S.cards[id] = cur;
    bump();
    save();
    s.flipped = false;
    if (!s.queue.length) {
      lastResult = { kind: s.kind, title: s.title, theme: s.theme, learned: s.learned, repeats: s.repeats, total: s.total, firstTry: s.firstTry, xp: s.xp };
      session = null;
      return go("#/done");
    }
    renderDeck();
  }

  function viewDone() {
    const r = lastResult;
    if (!r) return go("#/");
    theme(r.theme);
    const u = UNITS[r.kind];
    const rk = r.kind.startsWith("root:") ? r.kind.slice(5) : null;
    const ord = order();
    const nxt = u ? ord[ord.indexOf(u) + 1] : nextUnit();
    $app.innerHTML = `<div class="screen no-tabs fade-in">
      <div class="done-hero">
        <div class="big-ar">أَحْسَنْتَ!</div>
        <div class="h1">${r.kind === "review" ? "Review complete!" : rk ? "Family learned!" : "Lesson complete!"}</div>
        <p class="small" style="margin-top:6px;font-size:15px">${esc(r.title)} · ${r.learned} cards</p>
      </div>
      <div class="result-tiles">
        <div class="rt" style="--c:var(--gold)"><div class="lbl">Total XP</div><div class="val">⭐ ${r.xp}</div></div>
        <div class="rt" style="--c:var(--teal)"><div class="lbl">First try</div><div class="val">🎯 ${pct(r.firstTry, r.total)}%</div></div>
        <div class="rt" style="--c:var(--orange)"><div class="lbl">Streak</div><div class="val">🔥 ${streak()}</div></div>
      </div>
      <div style="margin-top:auto;padding-top:30px;display:grid;gap:12px">
        ${rk ? `<button class="btn" data-go="#/roots">More roots</button>` : nxt ? `<button class="btn t-${nxt.level}" data-go="#/unit/${nxt.id}">Next: ${esc(nxt.title)}</button>` : ""}
        ${u || rk ? `<button class="btn white" data-deck="${r.kind}" data-all="1">Practise again</button>` : ""}
        <button class="btn white" data-go="#/">Home</button>
      </div>
    </div>`;
  }

  // ---------- PROGRESS ------------------------------------------------------
  function viewProgress() {
    theme("brand");
    const ids = allIds();
    const boxes = [0, 0, 0, 0, 0, 0];
    let unseen = 0;
    for (const id of ids) { const c = st(id); if (!c) unseen++; else boxes[c.b]++; }
    const days = [];
    const d = new Date(); d.setDate(d.getDate() - 20);
    for (let i = 0; i < 21; i++) { days.push(S.days[dayKey(d)] || 0); d.setDate(d.getDate() + 1); }
    const max = Math.max(10, ...days);
    const cols = [unseen, ...boxes];
    const cmax = Math.max(1, ...cols);
    const colName = ["New", "Again", "1d", "3d", "1w", "16d", "5w"];

    $app.innerHTML = `<div class="screen fade-in">
      <div class="h1">Progress</div>
      <div class="grid2">
        <div class="tile stat-tile"><span class="e">🔥</span><span><b>${streak()}</b><span>day streak</span></span></div>
        <div class="tile stat-tile"><span class="e">⭐</span><span><b>${S.xp}</b><span>total XP</span></span></div>
        <div class="tile stat-tile"><span class="e">📚</span><span><b>${totalLearned()}</b><span>words learned</span></span></div>
        <div class="tile stat-tile"><span class="e">🏁</span><span><b>${unitsDone()}/${order().length}</b><span>lessons done</span></span></div>
      </div>
      <div class="tile panel">
        <div class="row"><span class="h3">Last 3 weeks</span><span class="small">cards per day</span></div>
        <div class="chart">${days.map((n) => `<i class="${n ? "" : "zero"}" style="height:${Math.max(6, (n / max) * 100)}%"></i>`).join("")}</div>
      </div>
      <div class="tile panel">
        <span class="h3">Levels</span>
        ${levels().map((l) => { const li = levelIds(l.id); const ln = learnedIn(li); return `<button class="lv-row t-${l.id}" data-level-go="${l.id}">
          <span class="badge-ar">${GLYPH[l.id]}</span><span><div class="n">${l.name}</div><div class="bar thin"><i style="width:${pct(ln, li.length)}%"></i></div></span>
          <span class="small">${ln}/${li.length}</span></button>`; }).join("")}
      </div>
      <div class="tile panel">
        <div class="row"><span class="h3">Memory strength</span><span class="small">next review in…</span></div>
        <div class="boxes">${cols.map((n, i) => `<div><b>${n}</b><i style="height:${Math.max(6, (n / cmax) * 70)}%"></i><span>${colName[i]}</span></div>`).join("")}</div>
        <p class="small" style="margin-top:12px;line-height:1.5">Every right swipe pushes a card further out — 1 day up to 5 weeks. A left swipe sends it back to "Again".</p>
      </div>
    </div>${tabs("progress")}`;
  }

  // ---------- SETTINGS ------------------------------------------------------
  function viewSettings() {
    theme("brand");
    const dl = S.settings.dialect, fr = S.settings.front;
    $app.innerHTML = `<div class="screen fade-in">
      <div class="h1">Settings</div>
      <div class="sec-title">Which Arabic?</div>
      <div class="choice">
        <button class="${dl === "msa" ? "on" : ""}" data-dialect="msa"><span class="ar">فُصْحَى</span><div class="t">Standard (MSA)</div><div class="d">News, books, formal Arabic — understood everywhere</div></button>
        <button class="${dl === "eg" ? "on" : ""}" data-dialect="eg"><span class="ar">مَصْرِي</span><div class="t">Egyptian</div><div class="d">Everyday spoken Arabic of Egypt, films and songs</div></button>
      </div>
      <div class="sec-title">Cards</div>
      <div class="choice">
        <button class="${fr === "ar" ? "on" : ""}" data-front="ar"><div class="t">Arabic first</div><div class="d">See Arabic, recall the meaning</div></button>
        <button class="${fr === "en" ? "on" : ""}" data-front="en"><div class="t">English first</div><div class="d">See English, recall the Arabic</div></button>
      </div>
      <div class="tile list">
        <button class="item" data-toggle="translit"><span><div class="t">Transliteration</div><div class="d">Show pronunciation in English letters</div></span><span class="switch ${S.settings.translit ? "on" : ""}"></span></button>
        <button class="item danger" data-reset><span><div class="t">Reset progress</div><div class="d">Clear learned cards, XP and streak</div></span></button>
      </div>
      <div class="tile about"><img src="assets/icon-512.png" alt=""><span><div class="t">Jumla<span class="ar">جُمْلَة</span></div>
        <div class="d">"Jumla" means <b>sentence</b> — from the root <span class="ar">ج م ل</span> — the same letters as <span class="ar">جَمِيل</span> beautiful.</div></span></div>
      <p class="small" style="margin-top:16px;line-height:1.6">You're learning <b>${dl === "eg" ? "Egyptian Arabic" : "Modern Standard Arabic"}</b> · ${order().length} lessons · ${allIds().length} cards. Your progress is stored in this browser.</p>
    </div>${tabs("settings")}`;
  }

  // ---------- router & events ----------------------------------------------
  function route() {
    const [, view, arg] = (location.hash || "#/").split("/");
    window.scrollTo(0, 0);
    if (view !== "deck") session = null;
    switch (view) {
      case "unit": return viewUnit(arg);
      case "deck": return viewDeck(arg);
      case "done": return viewDone();
      case "roots": return viewRoots();
      case "root": return viewRoot(arg);
      case "progress": return viewProgress();
      case "settings": return viewSettings();
      default: return viewHome();
    }
  }
  window.addEventListener("hashchange", route);

  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.go) return go(d.go);
    if (d.level) { S.ui.level = d.level; save(); return viewHome(); }
    if (d.levelGo) { S.ui.level = d.levelGo; save(); return go("#/"); }
    if (d.deck) {
      session = startSession(d.deck, !!d.all);
      if (location.hash === `#/deck/${d.deck}`) return route();
      return go(`#/deck/${d.deck}`);
    }
    if (d.dialect) {
      S.settings.dialect = d.dialect;
      if (d.dialect === "msa" && S.ui.level === "egyptian") S.ui.level = "";
      save(); toast(d.dialect === "eg" ? "Switched to Egyptian Arabic" : "Switched to Standard Arabic (MSA)");
      return viewSettings();
    }
    if (d.front) { S.settings.front = d.front; save(); return viewSettings(); }
    if (d.toggle) { S.settings[d.toggle] = !S.settings[d.toggle]; save(); return viewSettings(); }
    if (b.hasAttribute("data-reset") && confirm("Reset all progress? This can't be undone.")) {
      const keep = S.settings; S = defaults(); S.settings = keep; save(); toast("Progress reset"); viewSettings();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("card")) return;
    if (e.key === "ArrowLeft") flyOut(-1);
    else if (e.key === "ArrowRight") flyOut(1);
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault(); session.flipped = !session.flipped;
      document.getElementById("card").classList.toggle("flipped", session.flipped);
    }
  });

  route();
})();
