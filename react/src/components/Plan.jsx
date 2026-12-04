import { Link } from "react-router-dom";

/**
 * 요금제 카드 하나. 홈(구독)과 수강료 페이지가 함께 씁니다.
 * - heading: 제목 태그 ("h2" | "h3")
 * - bill: 있으면 가격 아래 결제 안내 문구를 표시 (구독 요금제)
 */
export default function Plan({ plan, heading: Heading = "h2", price, period, bill, cta }) {
  const isBill = bill !== undefined;

  return (
    <article className={`plan${plan.best ? " plan--best" : ""}`}>
      {plan.best && <span className="plan__badge">가장 많이 선택</span>}
      <Heading>{plan.name}</Heading>
      <p className="plan__desc">{plan.desc}</p>
      <p className="plan__price">
        <strong className={isBill ? "js-price" : undefined}>{price}</strong>원 <span>/ {period}</span>
        {isBill && (
          <>
            {" "}
            <small className="plan__bill js-bill">{bill}</small>
          </>
        )}
      </p>
      <ul>
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <Link to={`/apply?plan=${plan.id}`} className={plan.best ? "btn" : "btn btn--ghost"}>
        {cta}
      </Link>
    </article>
  );
}
