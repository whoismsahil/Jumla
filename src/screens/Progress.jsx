import { useStoreVersion, getS, setUiLevel } from "../lib/store.js";
import { allIds, dayKey, streak, totalLearned, unitsDone, order, levels, levelIds, learnedIn, GLYPH } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { pct, go } from "../lib/utils.jsx";
import StatsBar from "../components/StatsBar.jsx";
import Tabs from "../components/Tabs.jsx";

const COL_NAME = ["New", "Again", "1d", "3d", "1w", "16d", "5w"];

export default function Progress() {
  useStoreVersion();
  useTheme("brand");
  const S = getS();
  const ids = allIds();
  const boxes = [0, 0, 0, 0, 0, 0];
  let unseen = 0;
  for (const id of ids) {
    const c = S.cards[id];
    if (!c) unseen++;
    else boxes[c.b]++;
  }
  const days = [];
  const d = new Date();
  d.setDate(d.getDate() - 20);
  for (let i = 0; i < 21; i++) {
    days.push(S.days[dayKey(d)] || 0);
    d.setDate(d.getDate() + 1);
  }
  const max = Math.max(10, ...days);
  const cols = [unseen, ...boxes];
  const cmax = Math.max(1, ...cols);

  return (
    <>
      <div className="screen fade-in">
        <StatsBar />
        <div className="h1" style={{ marginTop: 10 }}>Progress</div>
        <div className="grid2">
          <div className="tile stat-tile">
            <span className="e">🔥</span>
            <span>
              <b>{streak()}</b>
              <span>day streak</span>
            </span>
          </div>
          <div className="tile stat-tile">
            <span className="e">⭐</span>
            <span>
              <b>{S.xp}</b>
              <span>total XP</span>
            </span>
          </div>
          <div className="tile stat-tile">
            <span className="e">📚</span>
            <span>
              <b>{totalLearned()}</b>
              <span>words learned</span>
            </span>
          </div>
          <div className="tile stat-tile">
            <span className="e">🏁</span>
            <span>
              <b>
                {unitsDone()}/{order().length}
              </b>
              <span>lessons done</span>
            </span>
          </div>
        </div>
        <div className="tile panel">
          <div className="row">
            <span className="h3">Last 3 weeks</span>
            <span className="small">cards per day</span>
          </div>
          <div className="chart">
            {days.map((n, i) => (
              <i key={i} className={n ? "" : "zero"} style={{ height: `${Math.max(6, (n / max) * 100)}%` }} />
            ))}
          </div>
        </div>
        <div className="tile panel">
          <span className="h3">Levels</span>
          {levels().map((l) => {
            const li = levelIds(l.id);
            const ln = learnedIn(li);
            return (
              <button
                key={l.id}
                className={`lv-row t-${l.id}`}
                onClick={() => {
                  setUiLevel(l.id);
                  go("#/");
                }}
              >
                <span className="badge-ar">{GLYPH[l.id]}</span>
                <span>
                  <div className="n">{l.name}</div>
                  <div className="bar thin">
                    <i style={{ width: `${pct(ln, li.length)}%` }} />
                  </div>
                </span>
                <span className="small">
                  {ln}/{li.length}
                </span>
              </button>
            );
          })}
        </div>
        <div className="tile panel">
          <div className="row">
            <span className="h3">Memory strength</span>
            <span className="small">next review in…</span>
          </div>
          <div className="boxes">
            {cols.map((n, i) => (
              <div key={i}>
                <b>{n}</b>
                <i style={{ height: `${Math.max(6, (n / cmax) * 70)}%` }} />
                <span>{COL_NAME[i]}</span>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 12, lineHeight: 1.5 }}>
            Right swipe moves a card further out. Left swipe sends it back to Again.
          </p>
        </div>
      </div>
      <Tabs active="progress" />
    </>
  );
}
