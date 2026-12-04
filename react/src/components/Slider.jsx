import { Children, cloneElement, useEffect, useRef, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion.js";

/**
 * 슬라이더 (후기, 수업 화면 공통). 자식 요소 하나하나가 슬라이드입니다.
 * - label: 화살표·점 버튼의 스크린리더 안내 문구
 * - autoplay: 6초마다 자동 넘김 (마우스를 올리거나 포커스가 있으면 멈춤)
 * - light: 밝은 배경용 스타일 (slider--light)
 */
export default function Slider({ label = "슬라이드", autoplay = false, light = false, children }) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const goTo = (i) => setIndex((i + count) % count);

  useEffect(() => {
    if (!autoplay || reduceMotion || paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(timer);
  }, [autoplay, reduceMotion, paused, count]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "ArrowRight") goTo(index + 1);
  };

  const onTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) goTo(index + (diff < 0 ? 1 : -1));
  };

  return (
    <div
      className={`slider${light ? " slider--light" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div className="slider__viewport">
        <div
          className="slider__track"
          style={{ transform: `translateX(-${index * 100}%)` }}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={onTouchEnd}
        >
          {slides.map((slide, n) => cloneElement(slide, { "aria-hidden": String(n !== index) }))}
        </div>
      </div>
      <div className="slider__controls">
        <button className="slider__arrow" type="button" aria-label={`이전 ${label}`} onClick={() => goTo(index - 1)}>←</button>
        <div className="slider__dots">
          {slides.map((_, n) => (
            <button
              key={n}
              type="button"
              className={`slider__dot${n === index ? " is-active" : ""}`}
              aria-label={`${n + 1}번째 ${label} 보기`}
              onClick={() => goTo(n)}
            />
          ))}
        </div>
        <button className="slider__arrow" type="button" aria-label={`다음 ${label}`} onClick={() => goTo(index + 1)}>→</button>
      </div>
    </div>
  );
}
