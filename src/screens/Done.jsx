import { useStoreVersion, getLastResult } from "../lib/store.js";
import { UNITS, order, nextUnit, streak } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { pct, go } from "../lib/utils.jsx";
import { openDeck } from "../lib/session.js";

export default function Done() {
  useStoreVersion();
  const r = getLastResult();
  useTheme(r ? r.theme : "brand");
  if (!r) {
    go("#/");
    return null;
  }
  const u = UNITS[r.kind];
  const rk = r.kind.startsWith("root:") ? r.kind.slice(5) : null;
  const ord = order();
  const nxt = u ? ord[ord.indexOf(u) + 1] : nextUnit();

  return (
    <div className="screen no-tabs fade-in">
      <div className="done-hero">
        <div className="big-ar">أَحْسَنْتَ!</div>
        <div className="h1">{r.kind === "review" ? "Review complete!" : rk ? "Family learned!" : "Lesson complete!"}</div>
        <p className="small" style={{ marginTop: 6, fontSize: 15 }}>
          {r.title} · {r.learned} cards
        </p>
      </div>
      <div className="result-tiles">
        <div className="rt" style={{ "--c": "var(--gold)" }}>
          <div className="lbl">Total XP</div>
          <div className="val">⭐ {r.xp}</div>
        </div>
        <div className="rt" style={{ "--c": "var(--teal)" }}>
          <div className="lbl">First try</div>
          <div className="val">🎯 {pct(r.firstTry, r.total)}%</div>
        </div>
        <div className="rt" style={{ "--c": "var(--orange)" }}>
          <div className="lbl">Streak</div>
          <div className="val">🔥 {streak()}</div>
        </div>
      </div>
      <div style={{ marginTop: "auto", paddingTop: 30, display: "grid", gap: 12 }}>
        {rk ? (
          <button className="btn" onClick={() => go("#/roots")}>
            More roots
          </button>
        ) : nxt ? (
          <button className={`btn t-${nxt.level}`} onClick={() => go(`#/unit/${nxt.id}`)}>
            Next: {nxt.title}
          </button>
        ) : null}
        {u || rk ? (
          <button className="btn white" onClick={() => openDeck(r.kind, true)}>
            Practise again
          </button>
        ) : null}
        <button className="btn white" onClick={() => go("#/")}>
          Home
        </button>
      </div>
    </div>
  );
}
