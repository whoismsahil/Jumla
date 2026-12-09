import { useStoreVersion } from "../lib/store.js";
import { streak } from "../lib/data.js";
import { go } from "../lib/utils.jsx";

export default function StatsBar() {
  useStoreVersion();
  const s = streak();
  return (
    <header className="stats-bar">
      <button className={`stat-chip fire ${s ? "" : "dim"}`} aria-label={`${s} day streak`} onClick={() => go("#/progress")}>
        <span className="e">🔥</span>
        {s}
      </button>
    </header>
  );
}
