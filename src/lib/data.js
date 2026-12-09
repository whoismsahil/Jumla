/* Course + root data index, and every read-only derived value (dialect
 * filtering, Leitner due-dates, streaks…). Ported directly from the
 * vanilla-JS app — these are plain functions over the store, not React
 * state, so components call them straight from render after subscribing
 * with useStoreVersion().
 */
import { CURRICULUM, ROOTS as ROOTS_RAW } from "../content/index.js";
import { getS } from "./store.js";

export const LEVELS = CURRICULUM;
export const GLYPH = { foundations: "أ", beginner: "ب", intermediate: "ج", advanced: "د", egyptian: "م" };
export const CARDS = {};
export const UNITS = {};
const ORDER_ALL = [];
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
export const levelById = (id) => (id === "roots" ? ROOTS_LEVEL : LEVELS.find((l) => l.id === id));

// ---------- word roots ----------------------------------------------------
export const ROOTS = ROOTS_RAW;
export const ROOT = {};
const norm = (s) => {
  let t = s.replace(/[ً-ْٰـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/[؟?!.,،]/g, "").trim();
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
const cardRoot = {};
export const courseByWord = new Map();
for (const id in CARDS) {
  const c = CARDS[id];
  if (c.root) continue;
  const parts = c.ar.split(/[\/·→]/).map((x) => x.trim()).filter(Boolean);
  for (const p of parts) {
    const n = norm(p);
    if (!courseByWord.has(n)) courseByWord.set(n, []);
    courseByWord.get(n).push(id);
  }
  let hit = null;
  for (const p of parts) {
    hit = wordIndex.get(norm(p));
    if (hit) break;
  }
  if (!hit)
    for (const p of parts) {
      for (const w of p.split(/\s+/)) {
        hit = wordIndex.get(norm(w));
        if (hit) break;
      }
      if (hit) break;
    }
  if (hit) cardRoot[id] = hit;
}
export const rootOf = (id) => CARDS[id].root || cardRoot[id] || null;
export const rootIds = () => ROOTS.flatMap((r) => r.ids);

// ---------- persistence-derived (spaced repetition) ------------------------
const DAY = 86400000;
export const INTERVAL = [0, 1, 3, 7, 16, 35]; // days per Leitner box

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// dialect-aware views of the course
export const isEg = () => getS().settings.dialect === "eg";
export const levels = () => LEVELS.filter((l) => isEg() || !l.altLabel);
export const order = () => levels().flatMap((l) => l.units);
export const allIds = () => order().flatMap((u) => u.ids);

export const st = (id) => getS().cards[id];
export const isLearned = (id) => (st(id)?.b || 0) >= 1;
export const isDue = (id) => !!st(id) && st(id).due <= Date.now();
export const learnedIn = (ids) => ids.filter(isLearned).length;
export const levelIds = (lv) => levelById(lv).units.flatMap((u) => u.ids);
export const dueIds = () => {
  const ok = new Set([...allIds(), ...rootIds()]);
  return Object.keys(getS().cards)
    .filter((id) => ok.has(id) && isDue(id))
    .sort((a, b) => st(a).due - st(b).due);
};
export const totalLearned = () => allIds().filter(isLearned).length;
export const nextUnit = (lv) => (lv ? levelById(lv).units : order()).find((u) => learnedIn(u.ids) < u.ids.length) || null;
export const unitsDone = () => order().filter((u) => learnedIn(u.ids) === u.ids.length).length;

export function streak() {
  let n = 0;
  const d = new Date();
  const S = getS();
  if (!S.days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (S.days[dayKey(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

// what a card shows in the current dialect
export function face(c) {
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

// ---------- root-family helpers --------------------------------------------
export const wordKnown = (r, i) => isLearned(r.ids[i]) || (courseByWord.get(norm(r.w[i][0])) || []).some(isLearned);
export const knownIn = (r) => r.w.filter((_, i) => wordKnown(r, i)).length;
