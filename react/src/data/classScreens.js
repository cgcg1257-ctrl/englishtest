// 실제 수업 화면. public/images 폴더에 class-1.jpg ~ class-3.jpg 를 넣으면 표시됩니다 (권장 비율 16:9).
// 슬라이드를 늘리려면 항목을 추가하세요. 점 버튼은 자동으로 늘어납니다.
const classScreens = [
  {
    src: "/images/class-1.jpg",
    alt: "따라 말하기 훈련 화면: 원어민 음성을 듣고 바로 녹음하는 모습",
    placeholder: "수업 화면 1",
    step: "01",
    title: "따라 말하기 훈련",
    desc: "원어민 음성을 듣고 바로 녹음해요. 강세와 억양이 화면에 함께 표시됩니다.",
  },
  {
    src: "/images/class-2.jpg",
    alt: "1:1 음성 피드백 화면: 강사가 녹음 구간별로 교정 코멘트를 남긴 모습",
    placeholder: "수업 화면 2",
    step: "02",
    title: "1:1 음성 피드백",
    desc: "제출한 녹음에 강사가 구간별로 음성 코멘트를 남겨요. 48시간 안에 도착합니다.",
  },
  {
    src: "/images/class-3.jpg",
    alt: "토요일 라이브 소그룹 회화 화면: 6명 이하가 화상으로 대화하는 모습",
    placeholder: "수업 화면 3",
    step: "03",
    title: "토요일 라이브 회화",
    desc: "6명 이하 소그룹으로 모여 그 주에 배운 표현을 실제 대화에 써 봐요.",
  },
];

export default classScreens;
