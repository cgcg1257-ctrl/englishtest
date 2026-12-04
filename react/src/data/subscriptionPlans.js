// 홈의 구독 요금제. monthly: 월간 결제 가격, yearly: 연간 결제 시 월 환산가
const subscriptionPlans = [
  {
    id: "standard",
    name: "스탠다드",
    desc: "혼자서 꾸준히 하고 싶은 분",
    monthly: 39000,
    yearly: 31000,
    features: ["전체 강의 무제한", "표현 노트 PDF", "주 1회 녹음 피드백"],
  },
  {
    id: "plus",
    name: "플러스",
    desc: "말할 기회가 더 필요한 분",
    monthly: 59000,
    yearly: 47000,
    best: true,
    features: ["스탠다드의 모든 혜택", "주 3회 녹음 피드백", "주 1회 라이브 소그룹 회화"],
  },
  {
    id: "premium",
    name: "프리미엄",
    desc: "빠르게 결과가 필요한 분",
    monthly: 99000,
    yearly: 79000,
    features: ["플러스의 모든 혜택", "매일 녹음 피드백", "월 2회 1:1 화상 수업"],
  },
];

export default subscriptionPlans;
