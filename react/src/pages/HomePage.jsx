import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta.js";
import PhraseCard from "../components/PhraseCard.jsx";
import BillingPlans from "../components/BillingPlans.jsx";
import Slider from "../components/Slider.jsx";
import ClassShot from "../components/ClassShot.jsx";
import CtaBand from "../components/CtaBand.jsx";
import features from "../data/features.js";
import routes from "../data/routes.js";
import reviews from "../data/reviews.js";
import classScreens from "../data/classScreens.js";

export default function HomePage() {
  usePageMeta(
    "말문 영어: 입이 먼저 트이는 12주 영어 회화",
    "하루 25분, 12주 동안 입이 먼저 트이는 영어 회화 강의. 레벨별 커리큘럼과 1:1 피드백을 제공합니다."
  );

  return (
    <>
      {/* 히어로 */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="hero__kicker">3월에 시작하는 12주 회화 과정</p>
            <h1 className="hero__title">탑클래스 영어학원입니다.</h1>
            <p className="hero__desc">
              하루 25분, 듣고 따라 말하는 훈련만 남겼습니다.
              외우는 영어가 아니라 <strong>입에서 먼저 나오는 영어</strong>를 12주 안에 만들어 드려요.
            </p>
            <div className="hero__actions">
              <Link to="/apply" className="btn">무료 체험 수업 신청</Link>
              <Link to="/curriculum" className="btn btn--ghost">커리큘럼 보기</Link>
            </div>
            <ul className="hero__stats">
              <li><strong>12주</strong> 과정</li>
              <li>하루 <strong>25분</strong></li>
              <li>완강률 <strong>96%</strong></li>
            </ul>
          </div>

          <PhraseCard />
        </div>
      </section>

      {/* 구독 요금제: 가격은 src/data/subscriptionPlans.js에서 바꾸세요 */}
      <section className="section section--tint" id="subscribe">
        <div className="container">
          <header className="section__head subs__head">
            <h2>매달 부담 없이, 구독으로 시작하세요</h2>
            <p>약정 없이 한 달 단위로 이용하고, 언제든 해지할 수 있어요.</p>
          </header>

          <BillingPlans />

          <p className="subs__foot">모든 요금제 7일 무료 체험 · 체험 기간 내 해지 시 결제되지 않아요</p>
        </div>
      </section>

      {/* 강의 특징 */}
      <section className="section" id="features">
        <div className="container">
          <header className="section__head">
            <h2>덜 외우고, 더 많이 말합니다</h2>
            <p>수업 시간의 70%를 직접 말하는 데 씁니다. 나머지는 전부 덜어냈어요.</p>
          </header>

          <div className="features">
            {features.map((f) => (
              <article className="feature" key={f.title}>
                <p className="feature__fig">{f.fig}</p>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 둘러보기: 하위 페이지로 연결 */}
      <section className="section section--tint" id="explore">
        <div className="container">
          <header className="section__head">
            <h2>더 자세히 알아보기</h2>
            <p>레벨별 과정, 가르치는 사람, 수강료를 각각 확인해 보세요.</p>
          </header>

          <div className="routes">
            {routes.map((r) => (
              <Link to={r.to} className="route" key={r.to}>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 수강 후기 */}
      <section className="section section--dark" id="reviews">
        <div className="container">
          <header className="section__head">
            <h2>먼저 말문이 트인 분들</h2>
          </header>

          <Slider label="후기" autoplay>
            {reviews.map((r) => (
              <figure className="review" key={r.name}>
                <blockquote>{r.quote}</blockquote>
                <figcaption><strong>{r.name}</strong>, {r.info}</figcaption>
              </figure>
            ))}
          </Slider>
        </div>
      </section>

      {/* 실제 수업 화면 */}
      <section className="section" id="class-screens">
        <div className="container">
          <header className="section__head">
            <h2>실제 수업은 이렇게 진행돼요</h2>
            <p>수업 화면 예시로 진행 방식을 보여 드릴게요.</p>
          </header>

          <Slider label="수업 화면" light>
            {classScreens.map((shot) => (
              <ClassShot shot={shot} key={shot.step} />
            ))}
          </Slider>
        </div>
      </section>

      {/* 신청 유도 */}
      <CtaBand label="무료 체험 신청하기" />
    </>
  );
}
