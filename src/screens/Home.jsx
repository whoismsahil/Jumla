import { useStoreVersion, getS, setUiLevel } from "../lib/store.js";
import { levels, levelById, levelIds, learnedIn, nextUnit, dueIds } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { pct, go } from "../lib/utils.jsx";
import { openDeck } from "../lib/session.js";
import StatsBar from "../components/StatsBar.jsx";
import Tabs from "../components/Tabs.jsx";
import { IconCheck, IconStar } from "../components/Icons.jsx";

const OFF = [0, 52, 78, 52, 0, -52, -78, -52];

export default function Home() {
  useStoreVersion();
  const lvls = levels();
  const nu = nextUnit();
  const S = getS();
  const lvId = S.ui.level && lvls.some((l) => l.id === S.ui.level) ? S.ui.level : nu ? nu.level : lvls[0].id;
  const l = levelById(lvId);
  useTheme(lvId);
  const ids = levelIds(lvId);
  const learned = learnedIn(ids);
  const nextHere = nextUnit(lvId);
  const due = dueIds().length;

  return (
    <>
      <div className="screen fade-in">
        <StatsBar />
        <div className="kicker" style={{ marginTop: 10 }}>Learn</div>
        <div className="levels">
          {lvls.map((x) => (
            <button key={x.id} className={`lv-chip t-${x.id} ${x.id === lvId ? "on" : ""}`} onClick={() => setUiLevel(x.id)}>
              {x.name}
            </button>
          ))}
        </div>
        <section className="banner">
          <div className="top">
            <div>
              <div className="kicker">
                {l.code} · {l.units.length} lessons
              </div>
              <div className="h1">{l.name}</div>
            </div>
            <span className="ar">{l.ar}</span>
          </div>
          <p className="t">{l.tagline}</p>
          <div className="meter">
            <div className="bar">
              <i style={{ width: `${pct(learned, ids.length)}%` }} />
            </div>
            <span className="small">
              {learned}/{ids.length} words
            </span>
          </div>
          {nextHere ? (
            <button className="btn" onClick={() => go(`#/unit/${nextHere.id}`)}>
              {learnedIn(nextHere.ids) ? "Continue" : "Start"} · {nextHere.title}
            </button>
          ) : (
            <button className="btn ghost" onClick={() => openDeck("review", false)}>
              Level complete · Review
            </button>
          )}
        </section>
        {due ? (
          <button className="tile review-card" onClick={() => go("#/deck/review")}>
            <span className="ic">🔁</span>
            <span>
              <div className="h3">Review time</div>
              <div className="small">Cards your memory is about to drop</div>
            </span>
            <span className="n">{due}</span>
          </button>
        ) : null}
        <div className="path">
          {l.units.map((u, i) => {
            const ln = learnedIn(u.ids);
            const done = ln === u.ids.length;
            const next = nextHere && nextHere.id === u.id;
            let cls = "node";
            let inner = <span>{u.n}</span>;
            let style = {};
            if (done) {
              cls += " done";
              inner = <IconCheck />;
            } else if (next) {
              cls += " next";
              inner = <IconStar />;
            } else if (ln) {
              cls += " part";
              style = { "--p": pct(ln, u.ids.length) };
              inner = <span>{pct(ln, u.ids.length)}%</span>;
            }
            return (
              <div key={u.id} className="node-wrap" style={{ transform: `translateX(${OFF[i % OFF.length]}px)` }}>
                <button className={cls} style={style} aria-label={u.title} onClick={() => go(`#/unit/${u.id}`)}>
                  {inner}
                </button>
                <div className="node-label">{u.title}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Tabs active="home" />
    </>
  );
}
