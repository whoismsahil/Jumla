import { useStoreVersion, getS, setDialect, setFront, setAppearance, toggleSetting, resetProgress } from "../lib/store.js";
import { order, allIds } from "../lib/data.js";
import { useTheme } from "../hooks/useTheme.js";
import { showToast } from "../lib/toast.js";
import StatsBar from "../components/StatsBar.jsx";
import Tabs from "../components/Tabs.jsx";

export default function Settings() {
  useStoreVersion();
  useTheme("brand");
  const S = getS();
  const dl = S.settings.dialect;
  const fr = S.settings.front;
  const mode = S.settings.appearance;

  function onDialect(d) {
    setDialect(d);
    showToast(d === "eg" ? "Switched to Egyptian Arabic" : "Switched to Standard Arabic");
  }

  function onReset() {
    if (!confirm("Reset all progress? This can't be undone.")) return;
    resetProgress();
    showToast("Progress reset");
  }

  return (
    <>
      <div className="screen fade-in">
        <StatsBar />
        <div className="h1" style={{ marginTop: 10 }}>Settings</div>

        <div className="sec-title">Which Arabic?</div>
        <div className="choice">
          <button className={dl === "msa" ? "on" : ""} onClick={() => onDialect("msa")}>
            <span className="ar">فُصْحَى</span>
            <div className="t">Standard (MSA)</div>
            <div className="d">News, books and formal Arabic</div>
          </button>
          <button className={dl === "eg" ? "on" : ""} onClick={() => onDialect("eg")}>
            <span className="ar">مَصْرِي</span>
            <div className="t">Egyptian</div>
            <div className="d">Everyday spoken Arabic</div>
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
        </div>

        <div className="sec-title">Appearance</div>
        <div className="choice">
          <button className={mode === "light" ? "on" : ""} onClick={() => setAppearance("light")}>
            <div className="t">☀️ Light</div>
            <div className="d">Default</div>
          </button>
          <button className={mode === "dark" ? "on" : ""} onClick={() => setAppearance("dark")}>
            <div className="t">🌙 Dark</div>
            <div className="d">Easier at night</div>
          </button>
        </div>

        <div className="sec-title">Data</div>
        <div className="tile list">
          <button className="item danger" onClick={onReset}>
            <span>
              <div className="t">Reset progress</div>
              <div className="d">Clear learned cards, XP and streak</div>
            </span>
          </button>
        </div>

        <div className="sec-title">About</div>
        <div className="tile about">
          <img src="/assets/icon-512.png" alt="" />
          <span>
            <div className="t">
              Jumla<span className="ar">جُمْلَة</span>
            </div>
            <div className="d">
              "Jumla" means <b>sentence</b>, from the root <span className="ar">ج م ل</span>, same letters as <span className="ar">جَمِيل</span> beautiful.
            </div>
          </span>
        </div>
        <p className="small" style={{ marginTop: 16, lineHeight: 1.6 }}>
          {dl === "eg" ? "Egyptian Arabic" : "Modern Standard Arabic"} · {order().length} lessons · {allIds().length} cards · stored in this browser.
        </p>
      </div>
      <Tabs active="settings" />
    </>
  );
}
