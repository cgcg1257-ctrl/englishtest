import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import useReducedMotion from "../hooks/useReducedMotion.js";

/**
 * SPA에서는 페이지를 옮겨도 스크롤 위치가 남으므로 직접 관리합니다.
 * - 다른 페이지로 이동: 맨 위로 바로 이동 (원본의 새 페이지 로드와 같게)
 * - 주소에 #해시가 있으면: 해당 요소 위치로 이동 (같은 페이지 안이면 부드럽게)
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const reduceMotion = useReducedMotion();
  const prevPath = useRef(null);

  useEffect(() => {
    const samePage = prevPath.current === pathname;
    prevPath.current = pathname;

    // style.css의 html { scroll-behavior: smooth }를 덮어쓰기 위해 "instant"를 명시
    const behavior = samePage && !reduceMotion ? "smooth" : "instant";
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;

    if (target) {
      target.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
    // key: 같은 주소의 링크를 다시 눌러도 동작하도록
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, key]);

  return null;
}
