import { useStoreVersion } from "../lib/store.js";
import { dueIds } from "../lib/data.js";
import { IconHome, IconReview, IconRoot, IconStats, IconGear } from "./Icons.jsx";
import { go } from "../lib/utils.jsx";

function Tab({ active, id, href, icon, label, badge }) {
  return (
    <button className={active === id ? "on" : ""} onClick={() => go(href)}>
      {icon}
      <span>{label}</span>
      {badge ? <span className="badge">{badge}</span> : null}
    </button>
  );
}

export default function Tabs({ active }) {
  useStoreVersion();
  const due = dueIds().length;
  return (
    <nav className="tabs">
      <Tab active={active} id="home" href="#/" icon={<IconHome />} label="Learn" />
      <Tab active={active} id="review" href="#/deck/review" icon={<IconReview />} label="Review" badge={due ? (due > 99 ? "99+" : due) : ""} />
      <Tab active={active} id="roots" href="#/roots" icon={<IconRoot />} label="Roots" />
      <Tab active={active} id="progress" href="#/progress" icon={<IconStats />} label="Progress" />
      <Tab active={active} id="settings" href="#/settings" icon={<IconGear />} label="Settings" />
    </nav>
  );
}
