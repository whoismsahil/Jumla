/* Persistent app state (localStorage) + a tiny external store so React
 * components can subscribe to it. Mirrors the original vanilla-JS `S` object
 * and its mutation helpers 1:1 — this is not Redux, just a shared mutable
 * record with a version counter components can watch.
 */
import { useSyncExternalStore } from "react";

export const KEY = "harf.v2";

const defaults = () => ({
  cards: {},
  days: {},
  xp: 0,
  ui: {},
  settings: { translit: true, front: "ar", dialect: "msa", appearance: "light" },
});

let S;
try {
  S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || "{}"));
} catch {
  S = defaults();
}
S.settings = Object.assign(defaults().settings, S.settings);

let version = 0;
const listeners = new Set();
function bump() {
  version++;
  listeners.forEach((l) => l());
}
function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function getVersion() {
  return version;
}

/** Call inside a component to re-render whenever the store changes. */
export function useStoreVersion() {
  return useSyncExternalStore(subscribe, getVersion);
}

export function getS() {
  return S;
}
export function save() {
  localStorage.setItem(KEY, JSON.stringify(S));
}
/** Persist + notify subscribers. Call after mutating fields on getS(). */
export function commit() {
  save();
  bump();
}

export function bumpDay() {
  const d = new Date();
  const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  S.days[k] = (S.days[k] || 0) + 1;
}

export function setUiLevel(id) {
  S.ui.level = id;
  commit();
}
export function setDialect(d) {
  S.settings.dialect = d;
  if (d === "msa" && S.ui.level === "egyptian") S.ui.level = "";
  commit();
}
export function setFront(f) {
  S.settings.front = f;
  commit();
}
export function setAppearance(mode) {
  S.settings.appearance = mode;
  commit();
}
export function toggleSetting(key) {
  S.settings[key] = !S.settings[key];
  commit();
}
export function resetProgress() {
  const keep = S.settings;
  S = defaults();
  S.settings = keep;
  commit();
}

// ---------- in-progress deck session (ephemeral, not persisted) -----------
let session = null;
let lastResult = null;

export function getSession() {
  return session;
}
export function setSession(s) {
  session = s;
  bump();
}
export function getLastResult() {
  return lastResult;
}
export function setLastResult(r) {
  lastResult = r;
}
