import usePageMeta from "../hooks/usePageMeta.js";
import LevelTabs from "../components/LevelTabs.jsx";
import CtaBand from "../components/CtaBand.jsx";

export default function CurriculumPage() {
  usePageMeta(
    "커리큘럼 | 말문 영어",
    "입문, 중급, 비즈니스 레벨별 12주 영어 회화 커리큘럼을 주차별로 안내합니다."
  );

  return (
    <>
      <section className="section section--page" id="curriculum">
        <div className="container">
          <header className="section__head">
            <h1>내 레벨에 맞춰 시작하세요</h1>
            <p>레벨 테스트 후 배정되며, 수강 중에도 자유롭게 변경할 수 있습니다.</p>
          </header>

          <LevelTabs />
        </div>
      </section>

      <CtaBand
        title="내 레벨이 어디인지 모르겠다면"
        desc="무료 체험 신청 시 10분 레벨 테스트로 맞는 과정을 안내해 드려요."
        label="무료 레벨 테스트 받기"
      />
    </>
  );
}
