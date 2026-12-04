import { useLocation } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta.js";
import ApplyForm from "../components/ApplyForm.jsx";

export default function ApplyPage() {
  const { search } = useLocation();
  usePageMeta("무료 체험 신청 | 말문 영어", "레벨 테스트와 체험 수업 1회를 무료로 신청하세요. 결제 정보는 받지 않습니다.");

  return (
    <section className="section section--page apply" id="apply">
      <div className="container apply__inner">
        <div className="apply__copy">
          <h1>첫 수업은<br />무료로 들어 보세요</h1>
          <p>신청하시면 레벨 테스트와 체험 수업 1회를 무료로 드립니다. 결제 정보는 받지 않습니다.</p>
          <ul className="apply__list">
            <li>10분 레벨 테스트</li>
            <li>체험 수업 1회 (25분)</li>
            <li>맞춤 학습 플랜 상담</li>
          </ul>
        </div>

        {/* ?plan=, ?level=이 바뀌면 폼을 새로 만들어 선택값을 다시 반영 */}
        <ApplyForm key={search} />
      </div>
    </section>
  );
}
