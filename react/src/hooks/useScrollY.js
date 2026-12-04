import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

const getSnapshot = () => window.scrollY;

/** 현재 세로 스크롤 위치(px) */
export default function useScrollY() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
