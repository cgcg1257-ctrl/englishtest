import { Link } from "react-router-dom";

/** 페이지 하단의 신청 유도 띠. title이 없으면 버튼만 표시합니다 (홈). */
export default function CtaBand({ title, desc, label }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        {title && (
          <div>
            <h2>{title}</h2>
            <p>{desc}</p>
          </div>
        )}
        <Link to="/apply" className="btn">{label}</Link>
      </div>
    </section>
  );
}
