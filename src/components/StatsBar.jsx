import { useStoreVersion } from "../lib/store.js";
import { streak } from "../lib/data.js";
import { go } from "../lib/utils.jsx";

export default function StatsBar({ title }) {
  useStoreVersion();
  const s = streak();
  return (
    <header className="stats-bar">
      {title ? <span className="kicker">{title}</span> : <span />}
      <button className={`stat-chip fire ${s ? "" : "dim"}`} aria-label={`${s} day streak`} onClick={() => go("#/progress")}>
        <span className="e">🔥</span>
        {s}
      </button>
    </header>
  );
}
