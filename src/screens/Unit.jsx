import { useStoreVersion } from "../lib/store.js";
import { UNITS, levelById, learnedIn, isDue, st, rootOf } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { pct, go } from "../lib/utils.jsx";
import { openDeck } from "../lib/session.js";
import { IconClose } from "../components/Icons.jsx";
import LessonBlock, { blockVisible } from "../components/LessonBlock.jsx";
import RootChip from "../components/RootChip.jsx";

export default function Unit({ uid }) {
  useStoreVersion();
  const u = UNITS[uid];
  useTheme(u ? u.level : "brand");
  if (!u) {
    go("#/");
    return null;
  }
  const l = levelById(u.level);
  const ln = learnedIn(u.ids);
  const fresh = u.ids.filter((id) => !st(id) || isDue(id)).length;
  const families = [...new Set(u.ids.map(rootOf).filter(Boolean))];

  return (
    <div className="screen no-tabs fade-in">
      <div className="top-x">
        <button className="icon-btn" aria-label="Close" onClick={() => go("#/")}>
          <IconClose />
        </button>
        <div className="bar thin">
          <i style={{ width: `${pct(ln, u.ids.length)}%` }} />
        </div>
        <span className="small">
          {ln}/{u.ids.length}
        </span>
      </div>
      <div className="lesson-head">
        <span className="kicker">
          {l.name} · Lesson {u.n} of {l.units.length}
        </span>
        <span className="ar">{u.ar}</span>
        <span className="h1">{u.title}</span>
        <span className="small">{u.ids.length} cards</span>
      </div>
      <div className="goal">
        <span className="e">🎯</span>
        <span>{u.goal}</span>
      </div>
      <div className="blocks">
        {u.lesson.filter(blockVisible).map((b, i) => (
          <LessonBlock key={i} b={b} />
        ))}
      </div>
      {families.length ? (
        <>
          <h3 className="blk-h">🌱 Word families in this lesson</h3>
          <p className="blk-p">These words grow from roots. Tap one to see its whole family.</p>
          <div className="chip-wrap">
            {families.map((k) => (
              <RootChip key={k} k={k} />
            ))}
          </div>
        </>
      ) : null}
      <div className="sticky-cta">
        <button className="btn" onClick={() => openDeck(u.id, false)}>
          {fresh ? `Start · ${fresh} cards` : "Practise again"}
        </button>
        {fresh && fresh < u.ids.length ? (
          <button className="btn white" onClick={() => openDeck(u.id, true)}>
            Practise all {u.ids.length}
          </button>
        ) : null}
      </div>
    </div>
  );
}
