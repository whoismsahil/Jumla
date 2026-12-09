import { useLayoutEffect, useRef } from "react";
import { useStoreVersion, getSession, setSession } from "../lib/store.js";
import { CARDS, st } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { pct, go } from "../lib/utils.jsx";
import { startSession, answer } from "../lib/session.js";
import { IconClose } from "../components/Icons.jsx";
import Card from "../components/Card.jsx";
import StatsBar from "../components/StatsBar.jsx";
import Tabs from "../components/Tabs.jsx";

export default function Deck({ kind }) {
  useStoreVersion();
  const session = getSession();

  // Ensure a session matching this URL exists (handles direct navigation /
  // back-forward; the normal "Start" button path already sets it before the
  // hash changes, so this is usually a no-op).
  useLayoutEffect(() => {
    const cur = getSession();
    if (!cur || cur.kind !== kind) setSession(startSession(kind, false));
  }, [kind]);

  useTheme(session ? session.theme : "review");

  const cardRef = useRef(null);

  if (!session || session.kind !== kind) return null;

  if (!session.queue.length) {
    if (kind === "review") return <EmptyReview />;
    go("#/");
    return null;
  }

  const cardId = session.queue[0];
  const card = CARDS[cardId];
  const cardState = st(cardId);

  function handleAnswer(ok) {
    const done = answer(ok);
    if (done) go("#/done");
  }

  const closeHref = kind === "review" ? "#/" : kind.startsWith("root:") ? `#/root/${kind.slice(5)}` : `#/unit/${kind}`;

  return (
    <div className="screen deck no-tabs">
      <div className="top-x">
        <button className="icon-btn" aria-label="Close" onClick={() => go(closeHref)}>
          <IconClose />
        </button>
        <div className="bar">
          <i style={{ width: `${pct(session.learned, session.total)}%` }} />
        </div>
      </div>
      <div className="tally">
        <span className="rep">
          Repeat <b>{session.repeats}</b>
        </span>
        <span>{session.title}</span>
        <span className="ok">
          Learned <b>{session.learned}</b>/{session.total}
        </span>
      </div>
      <div className="stage">
        {session.queue.length > 1 ? <div className="card behind" /> : null}
        <Card key={cardId} ref={cardRef} card={card} cardState={cardState} onAnswer={handleAnswer} />
      </div>
      <div className="actions2">
        <button className="btn rep" onClick={() => cardRef.current?.flyOut(-1)}>
          ↺ Repeat
        </button>
        <button className="btn ok" onClick={() => cardRef.current?.flyOut(1)}>
          Learned ✓
        </button>
      </div>
    </div>
  );
}

function EmptyReview() {
  useTheme("review");
  return (
    <>
      <div className="screen fade-in">
        <StatsBar />
        <div className="kicker" style={{ marginTop: 10 }}>Review</div>
        <div className="done-hero">
          <div style={{ fontSize: 72 }}>🎉</div>
          <div className="h1" style={{ marginTop: 8 }}>
            All caught up!
          </div>
          <p className="small" style={{ marginTop: 10, fontSize: 15, lineHeight: 1.5 }}>
            Cards you learn come back here right before you'd forget them.
          </p>
        </div>
        <div style={{ marginTop: 28 }}>
          <button className="btn" onClick={() => go("#/")}>
            Learn something new
          </button>
        </div>
      </div>
      <Tabs active="review" />
    </>
  );
}
