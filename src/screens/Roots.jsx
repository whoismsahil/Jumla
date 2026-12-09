import { useStoreVersion } from "../lib/store.js";
import { ROOTS, knownIn } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { pct, go } from "../lib/utils.jsx";
import StatsBar from "../components/StatsBar.jsx";
import Tabs from "../components/Tabs.jsx";

export default function Roots() {
  useStoreVersion();
  useTheme("roots");
  const list = ROOTS.map((r, i) => ({ r, i, k: knownIn(r) })).sort((a, b) => (b.k > 0) - (a.k > 0) || a.i - b.i);
  const met = list.filter((x) => x.k).length;

  return (
    <>
      <div className="screen fade-in">
        <StatsBar />
        <div className="roots-hero">
          <div className="kicker">Word roots · الجُذُور</div>
          <div className="h1">One root, many words</div>
          <p>
            Almost every Arabic word is built from a <b>3‑letter root</b> that carries a meaning. Learn the root once and you can guess whole families of
            words.
          </p>
          <div className="root-demo">
            <div className="rd-root">
              <span className="ar">ك ت ب</span>
              <span>writing</span>
            </div>
            <div className="rd-words">
              <span>
                <b className="ar">كَاتِب</b>writer
              </span>
              <span>
                <b className="ar">مَكْتَب</b>office
              </span>
              <span>
                <b className="ar">مَكْتُوب</b>written
              </span>
              <span>
                <b className="ar">كِتَاب</b>book
              </span>
            </div>
          </div>
        </div>
        <div className="tile panel patterns">
          <span className="h3">Patterns to spot</span>
          <div className="pat-row">
            <span className="ar">فَاعِل</span>
            <span>
              <b>doer</b> — the one who does it
            </span>
          </div>
          <div className="pat-row">
            <span className="ar">مَفْعُول</span>
            <span>
              <b>done-to</b> — the thing it's done to
            </span>
          </div>
          <div className="pat-row">
            <span className="ar">مَفْعَل</span>
            <span>
              <b>place</b> — where it happens
            </span>
          </div>
          <div className="pat-row">
            <span className="ar">مِفْعَال</span>
            <span>
              <b>tool</b> — what you do it with
            </span>
          </div>
          <div className="pat-row">
            <span className="ar">أَفْعَل</span>
            <span>
              <b>comparative</b> — bigger, better…
            </span>
          </div>
          <p className="small" style={{ marginTop: 8, lineHeight: 1.5 }}>
            ف ع ل stand in for the three root letters.
          </p>
        </div>
        <div className="row" style={{ marginTop: 20 }}>
          <span className="h2">{ROOTS.length} root families</span>
          <span className="small">{met} met so far</span>
        </div>
        <div className="roots-grid">
          {list.map(({ r, k }) => (
            <button key={r.k} className={`root-tile ${k ? "met" : ""}`} onClick={() => go(`#/root/${r.k}`)}>
              <span className="ar">{r.l}</span>
              <span className="m">{r.m}</span>
              <span className="bar thin">
                <i style={{ width: `${pct(k, r.w.length)}%` }} />
              </span>
              <span className="cnt">
                {k}/{r.w.length} words
              </span>
            </button>
          ))}
        </div>
      </div>
      <Tabs active="roots" />
    </>
  );
}
