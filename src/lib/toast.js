import { useSyncExternalStore } from "react";

let msg = null;
let timer = null;
const listeners = new Set();
function notify() {
  listeners.forEach((l) => l());
}
function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function getSnapshot() {
  return msg;
}

export function showToast(text) {
  msg = text;
  notify();
  clearTimeout(timer);
  timer = setTimeout(() => {
    msg = null;
    notify();
  }, 1600);
}

export function useToast() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
