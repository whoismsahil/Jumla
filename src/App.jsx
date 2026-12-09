import { useLayoutEffect } from "react";
import { useRoute } from "./hooks/useRoute.js";
import { useStoreVersion, getS } from "./lib/store.js";
import Home from "./screens/Home.jsx";
import Unit from "./screens/Unit.jsx";
import Deck from "./screens/Deck.jsx";
import Done from "./screens/Done.jsx";
import Roots from "./screens/Roots.jsx";
import RootDetail from "./screens/RootDetail.jsx";
import Progress from "./screens/Progress.jsx";
import Settings from "./screens/Settings.jsx";
import Toast from "./components/Toast.jsx";

export default function App() {
  useStoreVersion();
  const { view, arg } = useRoute();
  const mode = getS().settings.appearance;

  useLayoutEffect(() => {
    document.body.dataset.mode = mode;
  }, [mode]);

  let screen;
  switch (view) {
    case "unit":
      screen = <Unit uid={arg} />;
      break;
    case "deck":
      screen = <Deck kind={arg} />;
      break;
    case "done":
      screen = <Done />;
      break;
    case "roots":
      screen = <Roots />;
      break;
    case "root":
      screen = <RootDetail k={arg} />;
      break;
    case "progress":
      screen = <Progress />;
      break;
    case "settings":
      screen = <Settings />;
      break;
    default:
      screen = <Home />;
  }

  return (
    <div className="app">
      {screen}
      <Toast />
    </div>
  );
}
