import { ROOT } from "../lib/data.js";
import { go } from "../lib/utils.jsx";

export default function RootChip({ k }) {
  const r = ROOT[k];
  if (!r) return null;
  return (
    <button className="root-chip" onClick={() => go(`#/root/${k}`)}>
      <span className="sprout">🌱</span>
      <span className="ar">{r.l}</span>
      <span className="m">{r.m}</span>
      <span className="arr">›</span>
    </button>
  );
}
