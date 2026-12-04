import { useEffect, useRef, useState } from "react";
import phrases from "../data/phrases.js";
import useReducedMotion from "../hooks/useReducedMotion.js";

const plain = (text) => text.replaceAll("*", "");
const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

/** *별표* 사이 부분을 <b>로 감싸 강세를 표시 */
function Stress({ text }) {
  return text.split("*").map((part, i) => {
    if (!part) return null;
    return i % 2 === 1 ? <b key={i}>{part}</b> : part;
  });
}

/** 오늘의 표현 카드: 한국어 생각(흰 말풍선) → 영어 말(파란 말풍선). 점은 세게 읽는 부분 */
export default function PhraseCard() {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(0); // 화면에 그려진 표현
  const [changing, setChanging] = useState(false);
  const indexRef = useRef(0); // 다음 버튼을 누른 즉시 바뀌는 현재 표현 (원본과 동일)
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const next = () => {
    indexRef.current = (indexRef.current + 1) % phrases.length;
    const target = indexRef.current;
    if (reduceMotion) {
      setShown(target);
      return;
    }
    setChanging(true);
    timerRef.current = setTimeout(() => {
      setShown(target);
      setChanging(false);
    }, 250);
  };

  const speak = () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(plain(phrases[indexRef.current].en));
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const phrase = phrases[shown];

  return (
    <aside className={`phrase${changing ? " is-changing" : ""}`} aria-label="오늘의 표현">
      <div className="phrase__top">
        <span>
          오늘의 표현 <span className="phrase__num" id="phraseNum">{shown + 1} / {phrases.length}</span>
        </span>
        <span className="phrase__legend">세게 읽는 부분</span>
      </div>
      <p className="phrase__ko" id="phraseKo">{phrase.ko}</p>
      <p className="phrase__en" id="phraseEn" lang="en"><Stress text={phrase.en} /></p>
      <p className="phrase__note" id="phraseNote">{phrase.note}</p>
      <div className="phrase__actions">
        <button className="phrase__btn" id="speakBtn" type="button" hidden={!canSpeak} onClick={speak}>
          발음 듣기
        </button>
        <button className="phrase__btn phrase__btn--next" id="nextBtn" type="button" onClick={next}>
          다음 표현
        </button>
      </div>
    </aside>
  );
}
