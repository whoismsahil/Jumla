export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const go = (h) => {
  location.hash = h;
};
export const stripHarakat = (s) => s.replace(/[ً-ٰٟـ]/g, "");

/* Wraps runs of Arabic script in <span className="ar"> for mixed-language
 * sentences, returning React children instead of an HTML string. */
export function arabizeNodes(text) {
  const re = /([؀-ۿ][؀-ۿً-ٰ\s()]*[؀-ۿً-ٰ]|[؀-ۿ])/g;
  const out = [];
  let last = 0;
  let m;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <span className="ar" key={key++}>
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/* Splits a "·"-joined note like "راح · rāḥ" into styled segments. */
export function fmtPairNodes(str) {
  return str
    .split("·")
    .map((p) => p.trim())
    .map((p, i) =>
      /[؀-ۿ]/.test(p) && !/[A-Za-z]/.test(p) ? (
        <span className="ar" key={i}>
          {p}
        </span>
      ) : (
        <span key={i}>{arabizeNodes(p)}</span>
      )
    );
}
