/* Deck session: building a queue of cards, and scoring an answer. Ported
 * directly from the vanilla app's startSession()/answer(). The session
 * object itself lives in store.js (ephemeral, not persisted); this module
 * only contains the logic that builds and scores it.
 */
import { getS, commit, bumpDay, getSession, setSession, setLastResult } from "./store.js";
import { UNITS, ROOT, dueIds, st, isDue, INTERVAL } from "./data.js";

const DAY = 86400000;

export function startSession(kind, all) {
  let ids, title, th;
  if (kind === "review") {
    ids = dueIds().slice(0, 40);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    title = "Review";
    th = "review";
  } else if (kind.startsWith("root:")) {
    const r = ROOT[kind.slice(5)];
    if (!r) return null;
    ids = all ? r.ids.slice() : r.ids.filter((id) => !st(id) || isDue(id));
    if (!ids.length) ids = r.ids.slice();
    title = `Root ${r.l}`;
    th = "roots";
  } else {
    const u = UNITS[kind];
    if (!u) return null;
    ids = all ? u.ids.slice() : u.ids.filter((id) => !st(id) || isDue(id));
    if (!ids.length) ids = u.ids.slice();
    title = u.title;
    th = u.level;
  }
  return { kind, title, theme: th, queue: ids, total: ids.length, learned: 0, repeats: 0, xp: 0, lapsed: new Set(), firstTry: 0, flipped: false };
}

/** Sets a fresh session for `kind` and navigates the hash to its deck. */
export function openDeck(kind, all) {
  setSession(startSession(kind, all));
  const target = `#/deck/${kind}`;
  if (location.hash !== target) location.hash = target;
}

/** Scores the current top-of-queue card. Returns true once the deck is done
 * (caller should navigate to #/done), false if there are more cards. */
export function answer(ok) {
  const session = getSession();
  if (!session) return false;
  const S = getS();
  const id = session.queue.shift();
  const cur = S.cards[id] || { b: 0, due: 0, seen: 0, ok: 0, rep: 0 };
  cur.seen++;
  if (ok) {
    cur.ok++;
    cur.b = session.lapsed.has(id) ? 1 : Math.min((cur.b || 0) + 1, 5);
    cur.due = Date.now() + INTERVAL[cur.b] * DAY;
    session.learned++;
    if (!session.lapsed.has(id)) session.firstTry++;
    session.xp += 10;
    S.xp += 10;
  } else {
    cur.rep++;
    cur.b = 0;
    cur.due = Date.now();
    session.lapsed.add(id);
    session.repeats++;
    session.xp += 2;
    S.xp += 2;
    session.queue.splice(Math.min(3, session.queue.length), 0, id); // back in ~3 cards
  }
  S.cards[id] = cur;
  bumpDay();
  session.flipped = false;
  commit(); // saves + re-renders subscribed components with the mutated session
  if (!session.queue.length) {
    setLastResult({
      kind: session.kind,
      title: session.title,
      theme: session.theme,
      learned: session.learned,
      repeats: session.repeats,
      total: session.total,
      firstTry: session.firstTry,
      xp: session.xp,
    });
    setSession(null);
    return true;
  }
  return false;
}
