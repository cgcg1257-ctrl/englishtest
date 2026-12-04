// 수강료 페이지의 12주 과정 요금
const pricingPlans = [
  {
    id: "standard",
    name: "스탠다드",
    desc: "혼자서 꾸준히 하고 싶은 분",
    price: "129,000",
    features: ["전체 강의 60강", "표현 노트 PDF", "주 1회 녹음 피드백"],
  },
  {
    id: "plus",
    name: "플러스",
    desc: "말할 기회가 더 필요한 분",
    price: "189,000",
    best: true,
    features: ["스탠다드의 모든 혜택", "주 3회 녹음 피드백", "주 1회 라이브 소그룹 회화", "수료 후 복습 3개월"],
  },
  {
    id: "premium",
    name: "프리미엄",
    desc: "빠르게 결과가 필요한 분",
    price: "329,000",
    features: ["플러스의 모든 혜택", "매일 녹음 피드백", "주 1회 1:1 화상 코칭", "평생 복습"],
  },
];

export default pricingPlans;
