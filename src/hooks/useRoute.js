import { useEffect, useState } from "react";
import { getSession, setSession } from "../lib/store.js";

function parseHash() {
  const [, view, arg] = (location.hash || "#/").split("/");
  return { view: view || "home", arg };
}

/** Mirrors the original `route()` dispatcher: tracks location.hash, scrolls
 * to top on change, and clears the in-progress deck session whenever you
 * navigate away from a deck screen. */
export function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    function onHashChange() {
      const r = parseHash();
      window.scrollTo(0, 0);
      if (r.view !== "deck" && getSession()) setSession(null);
      setRoute(r);
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  return route;
}
