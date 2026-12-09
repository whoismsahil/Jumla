import { useStoreVersion } from "../lib/store.js";
import { ROOT, knownIn, wordKnown } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { pct, go } from "../lib/utils.jsx";
import { openDeck } from "../lib/session.js";
import { IconClose } from "../components/Icons.jsx";

export default function RootDetail({ k }) {
  useStoreVersion();
  useTheme("roots");
  const r = ROOT[k];
  if (!r) {
    go("#/roots");
    return null;
  }
  const k2 = knownIn(r);
  const letters = r.l.split(" ");

  return (
    <div className="screen no-tabs fade-in">
      <div className="top-x">
        <button className="icon-btn" aria-label="Back" onClick={() => go("#/roots")}>
          <IconClose />
        </button>
        <div className="bar thin">
          <i style={{ width: `${pct(k2, r.w.length)}%` }} />
        </div>
        <span className="small">
          {k2}/{r.w.length}
        </span>
      </div>
      <div className="root-head">
        <div className="letters">
          {letters.map((x, i) => (
            <span key={i} className="ar">
              {x}
            </span>
          ))}
        </div>
        <div className="kicker">Root meaning</div>
        <div className="h1">{r.m}</div>
      </div>
      <p className="blk-p" style={{ marginTop: 14 }}>
        Every word below contains the letters <span className="ar" style={{ whiteSpace: "nowrap" }}>{r.l}</span> in the same order. The extra letters around
        them (the pattern) tell you <i>what kind</i> of word it is.
      </p>
      <div className="word-list">
        {r.w.map((w, i) => (
          <div key={i} className={`tile word-row ${wordKnown(r, i) ? "known" : ""}`}>
            <span className="ar">{w[0]}</span>
            <span className="info">
              <b>{w[2]}</b>
              <span className="tr">{w[1]}</span>
            </span>
            <span className={`pat ${w[3] === "careful" ? "warn" : ""}`}>
              {wordKnown(r, i) ? "✓ " : ""}
              {w[3]}
            </span>
          </div>
        ))}
      </div>
      <div className="sticky-cta">
        <button className="btn" onClick={() => openDeck(`root:${r.k}`, true)}>
          Study this family · {r.w.length} cards
        </button>
      </div>
    </div>
  );
}
