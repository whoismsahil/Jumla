import { useStoreVersion } from "../lib/store.js";
import { streak } from "../lib/data.js";
import { go } from "../lib/utils.jsx";

export default function StatsBar() {
  useStoreVersion();
  const s = streak();
  return (
    <header className="stats-bar">
      <button className="wordmark" aria-label="Jumla home" onClick={() => go("#/")}>
        <img src="/assets/wordmark.png" alt="Jumla · جملة" />
      </button>
      <button className={`stat-chip fire ${s ? "" : "dim"}`} aria-label={`${s} day streak`} onClick={() => go("#/progress")}>
        <span className="e">🔥</span>
        {s}
      </button>
    </header>
  );
}
