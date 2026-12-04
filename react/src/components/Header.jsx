import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import useScrollY from "../hooks/useScrollY.js";

// NavLink가 기본으로 붙이는 "active" 클래스를 막고, 원본 클래스만 쓰도록 함수로 넘깁니다.
// 현재 페이지 표시는 NavLink가 자동으로 붙이는 aria-current="page"로 CSS가 처리합니다.
const cls = (name) => () => name;

export default function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollY() > 10;
  const location = useLocation();

  // 페이지가 바뀌면 (같은 주소의 링크를 눌러도) 메뉴를 닫음
  useEffect(() => {
    setOpen(false);
  }, [location.key]);

  // Esc 키로 닫기
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`} id="header">
      <div className="container header__inner">
        <Link to="/" className="logo" aria-label="말문 영어 홈">
          <span className="logo__mark">말</span>
          <span className="logo__text">말문 영어</span>
        </Link>

        <nav
          className={`nav${open ? " is-open" : ""}`}
          id="nav"
          aria-label="주요 메뉴"
          onClick={(e) => {
            if (e.target.closest("a")) setOpen(false); // 링크를 누르면 바로 닫기
          }}
        >
          <NavLink to="/curriculum" className={cls(undefined)}>커리큘럼</NavLink>
          <NavLink to="/teachers" className={cls(undefined)}>강사진</NavLink>
          <NavLink to="/pricing" className={cls(undefined)}>수강료</NavLink>
          {/* 원본처럼 현재 페이지로 표시하지 않도록 일반 Link 사용 */}
          <Link to="/pricing#faq">FAQ</Link>
          <NavLink to="/apply" className={cls("btn btn--small nav__cta")}>무료 체험 신청</NavLink>
        </nav>

        <button
          className={`menu-btn${open ? " is-open" : ""}`}
          id="menuBtn"
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
