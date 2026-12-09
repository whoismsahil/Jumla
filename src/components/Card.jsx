import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { face, levelById, rootOf } from "../lib/data.js";
import { getS } from "../lib/store.js";
import { stripHarakat, fmtPairNodes } from "../lib/utils.jsx";
import RootChip from "./RootChip.jsx";

/* One flashcard: tap to flip, swipe (or the Repeat/Learned buttons, or the
 * arrow keys) to answer. Exposes flyOut(dir) via ref so the deck's own
 * Repeat/Learned buttons can trigger the same animation as a swipe. */
const Card = forwardRef(function Card({ card, cardState, onAnswer }, ref) {
  const [flipped, setFlipped] = useState(false);
  const elRef = useRef(null);
  const flyingRef = useRef(false);
  const onAnswerRef = useRef(onAnswer);
  useEffect(() => {
    onAnswerRef.current = onAnswer;
  });

  function flyOut(dir) {
    const el = elRef.current;
    if (flyingRef.current || !el) return;
    flyingRef.current = true;
    el.classList.add("anim");
    const stamp = el.querySelector(dir > 0 ? ".stamp.right" : ".stamp.left");
    if (stamp) stamp.style.opacity = 1;
    el.style.transform = `translate(${dir * 140}%, -4%) rotate(${dir * 20}deg)`;
    if (navigator.vibrate) navigator.vibrate(dir > 0 ? 12 : [8, 40, 8]);
    setTimeout(() => {
      flyingRef.current = false;
      onAnswerRef.current(dir > 0);
    }, 240);
  }

  useImperativeHandle(ref, () => ({ flyOut }));

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    let x0 = 0,
      y0 = 0,
      t0 = 0,
      dx = 0,
      dy = 0,
      active = false,
      moved = false;
    const sL = el.querySelector(".stamp.left");
    const sR = el.querySelector(".stamp.right");
    function onDown(e) {
      if (e.target.closest(".root-chip")) return;
      active = true;
      moved = false;
      x0 = e.clientX;
      y0 = e.clientY;
      t0 = performance.now();
      dx = dy = 0;
      el.classList.remove("anim");
      el.setPointerCapture(e.pointerId);
    }
    function onMove(e) {
      if (!active) return;
      dx = e.clientX - x0;
      dy = e.clientY - y0;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      el.style.transform = `translate(${dx}px, ${dy * 0.25}px) rotate(${dx / 20}deg)`;
      const k = Math.min(Math.abs(dx) / 90, 1);
      if (sL) sL.style.opacity = dx < 0 ? k : 0;
      if (sR) sR.style.opacity = dx > 0 ? k : 0;
    }
    function onUp() {
      if (!active) return;
      active = false;
      const v = Math.abs(dx) / Math.max(1, performance.now() - t0);
      if (!moved) {
        setFlipped((f) => !f);
        el.style.transform = "";
        return;
      }
      if (Math.abs(dx) > 90 || (v > 0.6 && Math.abs(dx) > 30)) return flyOut(dx > 0 ? 1 : -1);
      el.classList.add("anim");
      el.style.transform = "";
      if (sL) sL.style.opacity = 0;
      if (sR) sR.style.opacity = 0;
    }
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") flyOut(-1);
      else if (e.key === "ArrowRight") flyOut(1);
      else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const f = face(card);
  const tag = !cardState
    ? { cls: "pill new", text: "New word" }
    : cardState.b
    ? { cls: "pill", text: `Level ${cardState.b}` }
    : { cls: "pill again", text: "Try again" };
  const plain = stripHarakat(f.ar).replace(/\s/g, "");
  const arCls = plain.length <= 2 ? "xl" : plain.length > 20 ? "long" : "";
  const S = getS();
  const enFront = S.settings.front === "en";
  const rk = rootOf(card.id);

  return (
    <div className={`card ${flipped ? "flipped" : ""}`} ref={elRef}>
      <div className="card-top">
        <span className={tag.cls}>{tag.text}</span>
        <span className="pill">{levelById(card.level).name}</span>
      </div>
      <div className="card-body">
        {enFront ? <div className="card-en-front">{f.en}</div> : <div className={`card-ar ${arCls}`}>{f.ar}</div>}
        <div className="hint">👆 Tap to reveal</div>
        <div className="reveal">
          {enFront ? <div className={`card-ar ${arCls === "xl" ? "" : arCls}`}>{f.ar}</div> : null}
          {S.settings.translit ? <div className="rv-tr">{f.tr}</div> : null}
          {!enFront ? <div className="rv-en">{f.en}</div> : null}
          {f.egNote ? (
            <div className="rv-box">
              <span className="lbl">In Egypt</span>
              <span>{f.egNote}</span>
            </div>
          ) : null}
          {f.note && !card.root ? (
            <div className="rv-box">
              <span className="lbl">Note</span>
              {fmtPairNodes(f.note)}
            </div>
          ) : null}
          {card.root ? <span className="pat">{card.pat}</span> : null}
          {rk ? <RootChip k={rk} /> : null}
        </div>
      </div>
      <div className="stamp left">REPEAT</div>
      <div className="stamp right">GOT IT</div>
    </div>
  );
});

export default Card;
