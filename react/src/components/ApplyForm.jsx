import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

// value는 커리큘럼(/apply?level=...)과 수강료(/apply?plan=...) 링크와 맞춰야 합니다.
const LEVELS = [
  { value: "", label: "선택해 주세요" },
  { value: "basic", label: "입문" },
  { value: "inter", label: "중급" },
  { value: "biz", label: "비즈니스" },
  { value: "unsure", label: "잘 모르겠어요" },
];
const PLANS = [
  { value: "standard", label: "스탠다드" },
  { value: "plus", label: "플러스" },
  { value: "premium", label: "프리미엄" },
];

// 원본 폼의 기본값 (form.reset() 시 돌아가는 값)
const DEFAULTS = { name: "", email: "", phone: "", level: "", plan: "plus", agree: false };

const validators = {
  name: (v) => (v.trim().length >= 2 ? "" : "이름을 2자 이상 입력해 주세요."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "올바른 이메일 주소를 입력해 주세요."),
  phone: (v) => (/^01[0-9]-?\d{3,4}-?\d{4}$/.test(v.trim()) ? "" : "연락처를 정확히 입력해 주세요. (예: 010-1234-5678)"),
  level: (v) => (v ? "" : "희망 레벨을 선택해 주세요."),
};
const FIELDS = Object.keys(validators); // 화면 순서와 같음

/** 다른 페이지에서 넘어온 선택값 반영 (예: /apply?plan=premium&level=biz) */
function initialValues(params) {
  const values = { ...DEFAULTS };
  const pick = (name, options) => {
    const value = params.get(name);
    if (value && options.some((option) => option.value === value)) values[name] = value;
  };
  pick("level", LEVELS);
  pick("plan", PLANS);
  return values;
}

export default function ApplyForm() {
  const [params] = useSearchParams();
  const [values, setValues] = useState(() => initialValues(params));
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const refs = useRef({});

  const setError = (name, message) => setErrors((prev) => ({ ...prev, [name]: message }));
  const validateField = (name, value = values[name]) => {
    const message = validators[name](value);
    setError(name, message);
    return !message;
  };

  // 오류가 난 칸은 입력할 때마다 다시 검증
  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) validateField(name, value);
  };

  const onAgree = (e) => {
    const checked = e.target.checked;
    setValues((prev) => ({ ...prev, agree: checked }));
    if (checked) setError("agree", "");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setSuccess("");

    const results = FIELDS.map((name) => validateField(name));
    const agreeMessage = values.agree ? "" : "개인정보 수집 및 이용에 동의해 주세요.";
    setError("agree", agreeMessage);

    if (results.includes(false) || agreeMessage) {
      const firstInvalid = FIELDS.find((_, i) => !results[i]) ?? "agree";
      refs.current[firstInvalid].focus();
      return;
    }

    // 실제 서비스에서는 이 위치에서 서버로 데이터를 전송합니다. (예: fetch("/api/apply", ...))
    setSuccess(`${values.name.trim()}님, 신청이 접수되었습니다! 24시간 안에 레벨 테스트 안내를 보내 드릴게요.`);
    setValues(DEFAULTS);
    setErrors({});
  };

  // 입력란 공통 속성
  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    ref: (el) => { refs.current[name] = el; },
    className: errors[name] ? "is-invalid" : undefined,
    onChange,
    onBlur: () => validateField(name),
  });

  const errorText = (name) => <p className="form__error" data-error={name}>{errors[name]}</p>;

  return (
    <form className="form" id="applyForm" noValidate onSubmit={onSubmit}>
      <div className="form__field">
        <label htmlFor="name">이름</label>
        <input type="text" placeholder="홍길동" autoComplete="name" {...field("name")} />
        {errorText("name")}
      </div>
      <div className="form__field">
        <label htmlFor="email">이메일</label>
        <input type="email" placeholder="hello@example.com" autoComplete="email" {...field("email")} />
        {errorText("email")}
      </div>
      <div className="form__field">
        <label htmlFor="phone">연락처</label>
        <input type="tel" placeholder="010-1234-5678" autoComplete="tel" {...field("phone")} />
        {errorText("phone")}
      </div>
      <div className="form__row">
        <div className="form__field">
          <label htmlFor="level">희망 레벨</label>
          <select {...field("level")}>
            {LEVELS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errorText("level")}
        </div>
        <div className="form__field">
          <label htmlFor="plan">관심 플랜</label>
          <select id="plan" name="plan" value={values.plan} onChange={onChange}>
            {PLANS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>
      <label className="form__check">
        <input
          type="checkbox"
          id="agree"
          name="agree"
          checked={values.agree}
          ref={(el) => { refs.current.agree = el; }}
          onChange={onAgree}
        />
        <span>개인정보 수집 및 이용에 동의합니다.</span>
      </label>
      {errorText("agree")}

      <button type="submit" className="btn btn--full">무료 체험 신청하기</button>
      <p className="form__success" id="formSuccess" role="status" hidden={!success}>{success}</p>
    </form>
  );
}
