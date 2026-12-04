import usePageMeta from "../hooks/usePageMeta.js";
import Plan from "../components/Plan.jsx";
import Faq from "../components/Faq.jsx";
import CtaBand from "../components/CtaBand.jsx";
import pricingPlans from "../data/pricingPlans.js";

export default function PricingPage() {
  usePageMeta(
    "수강료와 FAQ | 말문 영어",
    "말문 영어 스탠다드, 플러스, 프리미엄 플랜의 수강료와 환불 규정, 자주 묻는 질문을 안내합니다."
  );

  return (
    <>
      <section className="section section--page" id="pricing">
        <div className="container">
          <header className="section__head">
            <h1>수강료 안내</h1>
            <p>모든 과정은 첫 주 수강 후 100% 환불이 가능합니다.</p>
          </header>

          <div className="plans">
            {pricingPlans.map((plan) => (
              <Plan key={plan.id} plan={plan} heading="h2" price={plan.price} period="12주" cta="신청하기" />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ: 메뉴의 /pricing#faq 링크가 이 위치로 이동합니다 */}
      <section className="section section--tint" id="faq">
        <div className="container container--narrow">
          <header className="section__head">
            <h2>자주 묻는 질문</h2>
          </header>

          <Faq />
        </div>
      </section>

      <CtaBand
        title="결제 전에 먼저 들어 보세요"
        desc="체험 수업 후 플랜을 정하셔도 늦지 않아요."
        label="무료 체험 신청하기"
      />
    </>
  );
}
