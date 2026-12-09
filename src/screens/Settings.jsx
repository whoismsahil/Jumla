import { useStoreVersion, getS, setDialect, setFront, toggleSetting, resetProgress } from "../lib/store.js";
import { order, allIds } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { showToast } from "../lib/toast.js";
import Tabs from "../components/Tabs.jsx";

export default function Settings() {
  useStoreVersion();
  useTheme("brand");
  const S = getS();
  const dl = S.settings.dialect;
  const fr = S.settings.front;

  function onDialect(d) {
    setDialect(d);
    showToast(d === "eg" ? "Switched to Egyptian Arabic" : "Switched to Standard Arabic (MSA)");
  }

  function onReset() {
    if (!confirm("Reset all progress? This can't be undone.")) return;
    resetProgress();
    showToast("Progress reset");
  }

  return (
    <>
      <div className="screen fade-in">
        <div className="h1">Settings</div>
        <div className="sec-title">Which Arabic?</div>
        <div className="choice">
          <button className={dl === "msa" ? "on" : ""} onClick={() => onDialect("msa")}>
            <span className="ar">فُصْحَى</span>
            <div className="t">Standard (MSA)</div>
            <div className="d">News, books, formal Arabic — understood everywhere</div>
          </button>
          <button className={dl === "eg" ? "on" : ""} onClick={() => onDialect("eg")}>
            <span className="ar">مَصْرِي</span>
            <div className="t">Egyptian</div>
            <div className="d">Everyday spoken Arabic of Egypt, films and songs</div>
          </button>
        </div>
        <div className="sec-title">Cards</div>
        <div className="choice">
          <button className={fr === "ar" ? "on" : ""} onClick={() => setFront("ar")}>
            <div className="t">Arabic first</div>
            <div className="d">See Arabic, recall the meaning</div>
          </button>
          <button className={fr === "en" ? "on" : ""} onClick={() => setFront("en")}>
            <div className="t">English first</div>
            <div className="d">See English, recall the Arabic</div>
          </button>
        </div>
        <div className="tile list">
          <button className="item" onClick={() => toggleSetting("translit")}>
            <span>
              <div className="t">Transliteration</div>
              <div className="d">Show pronunciation in English letters</div>
            </span>
            <span className={`switch ${S.settings.translit ? "on" : ""}`} />
          </button>
          <button className="item danger" onClick={onReset}>
            <span>
              <div className="t">Reset progress</div>
              <div className="d">Clear learned cards, XP and streak</div>
            </span>
          </button>
        </div>
        <div className="tile about">
          <img src="/assets/icon-512.png" alt="" />
          <span>
            <div className="t">
              Jumla<span className="ar">جُمْلَة</span>
            </div>
            <div className="d">
              "Jumla" means <b>sentence</b> — from the root <span className="ar">ج م ل</span> — the same letters as <span className="ar">جَمِيل</span>{" "}
              beautiful.
            </div>
          </span>
        </div>
        <p className="small" style={{ marginTop: 16, lineHeight: 1.6 }}>
          You're learning <b>{dl === "eg" ? "Egyptian Arabic" : "Modern Standard Arabic"}</b> · {order().length} lessons · {allIds().length} cards. Your
          progress is stored in this browser.
        </p>
      </div>
      <Tabs active="settings" />
    </>
  );
}
