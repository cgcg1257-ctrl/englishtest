import { useEffect, useRef, useState } from "react";

/** 수업 화면 슬라이드 하나. 이미지 파일이 없으면 자리 표시 화면을 보여 줍니다. */
export default function ClassShot({ shot, ...rest }) {
  const [missing, setMissing] = useState(false);
  const imgRef = useRef(null);

  // 이벤트 연결 전에 이미 실패한 경우까지 확인
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <figure className="shot" {...rest}>
      <div className={`screen${missing ? " is-missing" : ""}`}>
        <img ref={imgRef} src={shot.src} alt={shot.alt} loading="lazy" onError={() => setMissing(true)} />
        <span className="screen__placeholder">{shot.placeholder}</span>
      </div>
      <figcaption>
        <span className="shot__step">{shot.step}</span>{" "}
        <strong>{shot.title}</strong>{" "}
        {shot.desc}
      </figcaption>
    </figure>
  );
}
