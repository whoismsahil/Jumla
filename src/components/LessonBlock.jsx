import { isEg } from "../lib/data.js";
import { arabizeNodes } from "../lib/utils.jsx";

// MSA mode: hide tips that are only about Egyptian, and drop the Egyptian
// table column / sentences about Egypt from paragraphs.
export const blockVisible = (b) => isEg() || !(b[0] === "tip" && /Egypt/.test(b[1]));

export default function LessonBlock({ b }) {
  const [type, ...a] = b;
  if (type === "h") return <h3 className="blk-h">{a[0]}</h3>;
  if (type === "p") {
    const text = isEg()
      ? a[0]
      : a[0]
          .split(/(?<=[.!?؟])\s+/)
          .filter((x) => !/Egyptian|Cairo/.test(x))
          .join(" ");
    return text ? <p className="blk-p">{arabizeNodes(text)}</p> : null;
  }
  if (type === "tip")
    return (
      <div className="blk-tip">
        <span className="e">💡</span>
        <span>{arabizeNodes(a[0])}</span>
      </div>
    );
  if (type === "ex")
    return (
      <div className="tile blk-ex">
        <span className="tr">{a[1]}</span>
        <span className="ar">{a[0]}</span>
        <span className="en">{a[2]}</span>
      </div>
    );
  if (type === "table") {
    let [headers, rows] = a;
    if (!isEg()) {
      const drop = headers.indexOf("Egyptian");
      if (drop >= 0) {
        headers = headers.filter((_, i) => i !== drop);
        rows = rows.map((r) => r.filter((_, i) => i !== drop));
      }
    }
    return (
      <div className="tbl-wrap">
        <table className="tbl">
          <tbody>
            <tr>
              {headers.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
            {rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td key={ci}>{arabizeNodes(c)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
}
