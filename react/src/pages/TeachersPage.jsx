import usePageMeta from "../hooks/usePageMeta.js";
import CtaBand from "../components/CtaBand.jsx";
import teachers from "../data/teachers.js";

export default function TeachersPage() {
  usePageMeta("강사진 | 말문 영어", "녹음 과제를 직접 듣고 피드백하는 말문 영어 강사진을 소개합니다.");

  return (
    <>
      <section className="section section--page" id="teachers">
        <div className="container">
          <header className="section__head">
            <h1>가르치는 사람이 다릅니다</h1>
            <p>모든 강사가 직접 과제를 듣고 피드백합니다.</p>
          </header>

          <div className="teachers">
            {teachers.map((t) => (
              <article className="teacher" key={t.name}>
                <div className={`teacher__avatar teacher__avatar--${t.avatar}`} aria-hidden="true">{t.initial}</div>
                <h2>{t.name}</h2>
                <p className="teacher__role">{t.role}</p>
                <p>{t.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="강사의 피드백을 직접 받아 보세요"
        desc="체험 수업에서도 녹음 과제 1회에 음성 피드백을 드립니다."
        label="무료 체험 신청하기"
      />
    </>
  );
}
