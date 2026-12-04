import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

/** 운영체제의 '동작 줄이기' 설정이 켜져 있으면 true */
export default function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
