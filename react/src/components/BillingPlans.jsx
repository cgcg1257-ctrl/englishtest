import { useState } from "react";
import Plan from "./Plan.jsx";
import subscriptionPlans from "../data/subscriptionPlans.js";

const won = (n) => n.toLocaleString("ko-KR");

/** 홈의 구독 요금제: 월간 / 연간 결제 전환 */
export default function BillingPlans() {
  const [billing, setBilling] = useState("monthly");

  const options = [
    { type: "monthly", label: "월간 결제" },
    { type: "yearly", label: <>연간 결제 <span className="billing__save">20% 할인</span></> },
  ];

  return (
    <>
      <div className="billing" role="group" aria-label="결제 주기">
        {options.map((opt) => {
          const on = billing === opt.type;
          return (
            <button
              key={opt.type}
              type="button"
              className={`billing__opt${on ? " is-active" : ""}`}
              aria-pressed={on}
              onClick={() => setBilling(opt.type)}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="plans subs">
        {subscriptionPlans.map((plan) => {
          const price = plan[billing];
          const bill =
            billing === "yearly"
              ? `연 ${won(price * 12)}원 결제 · ${won((plan.monthly - price) * 12)}원 절약`
              : "매달 자동 결제";
          return (
            <Plan
              key={plan.id}
              plan={plan}
              heading="h3"
              price={won(price)}
              period="월"
              bill={bill}
              cta="7일 무료로 시작"
            />
          );
        })}
      </div>
    </>
  );
}
