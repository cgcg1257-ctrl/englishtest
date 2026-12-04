# english-course → React 전환 계획

`english-course`(HTML 5개 + `style.css` + `script.js`)를 `react` 폴더에 React 프로젝트로 옮기는 계획입니다.
목표는 **내용과 화면, 동작이 원본과 거의 같게** 유지하는 것입니다.

---

## 1. 기술 선택

| 항목 | 선택 | 이유 |
|---|---|---|
| 언어 | JavaScript | 원본 `script.js`가 JS라서 |
| 라우팅 | React Router (`BrowserRouter`) | HTML 5개 페이지를 주소 5개로 그대로 옮기려고 |
| 빌드도구 | Vite | 현재 React 공식 문서가 권장하는 표준 도구 |
| 스타일링 | 일반 CSS 파일 1개 (`style.css` 그대로) | 원본 CSS를 고치지 않아야 화면이 똑같이 나옴 |

### 기본 방침
- `style.css`를 고치지 않고 통째로 가져옵니다.
- JSX의 `className`을 원본 HTML의 클래스 이름과 똑같이 씁니다.
- 바뀌는 부분은 JS뿐입니다. `script.js`가 DOM을 직접 바꾸던 동작을 React의 state와 컴포넌트로 옮깁니다.
- 지금은 5개 HTML에 헤더와 푸터가 복사되어 있습니다. 이것을 `Layout` 컴포넌트 하나로 합칩니다.
- HTML에 직접 적혀 있던 문구와 가격 등은 `src/data/` 폴더로 분리합니다. 문구는 한 글자도 바꾸지 않습니다.

---

## 2. 페이지 → 라우트

| 기존 파일 | 라우트 | 페이지 컴포넌트 |
|---|---|---|
| index.html | `/` | `HomePage` |
| curriculum.html | `/curriculum` | `CurriculumPage` |
| teachers.html | `/teachers` | `TeachersPage` |
| pricing.html (`#faq` 포함) | `/pricing` | `PricingPage` |
| apply.html?plan=&level= | `/apply` | `ApplyPage` |

정의되지 않은 주소로 들어오면 홈(`/`)으로 보냅니다.

---

## 3. 폴더 구조

```
react/
├─ index.html              ← Google Fonts 링크, lang="ko"
├─ package.json / vite.config.js / .gitignore
├─ public/images/          ← class-1~3.jpg 복사
└─ src/
   ├─ main.jsx             ← BrowserRouter, style.css import
   ├─ App.jsx              ← 라우트 정의
   ├─ styles/style.css     ← 원본 그대로
   ├─ hooks/
   │  ├─ useReducedMotion.js   ← '동작 줄이기' 설정 감지
   │  ├─ useScrollY.js         ← 스크롤 위치
   │  └─ usePageMeta.js        ← 페이지별 title, description
   ├─ data/                ← HTML에 직접 적혀 있던 내용을 배열로 분리
   │  ├─ phrases.js  subscriptionPlans.js  pricingPlans.js  features.js
   │  └─ reviews.js  classScreens.js  curriculum.js  teachers.js  faq.js
   ├─ components/
   │  ├─ Layout.jsx  Header.jsx  Footer.jsx  ToTop.jsx  ScrollManager.jsx
   │  ├─ CtaBand.jsx  Plan.jsx  PhraseCard.jsx  Slider.jsx  ClassShot.jsx
   │  └─ BillingPlans.jsx  LevelTabs.jsx  Faq.jsx  ApplyForm.jsx
   └─ pages/
      └─ HomePage.jsx  CurriculumPage.jsx  TeachersPage.jsx  PricingPage.jsx  ApplyPage.jsx
```

---

## 4. script.js 기능 → React로 옮기는 방법

| 기존 함수 | React 구현 |
|---|---|
| `initHeader` (스크롤 상태, 맨 위로 버튼) | `useScrollY` 훅으로 헤더에 `is-scrolled`(10px 초과), `ToTop`에 `is-visible`(600px 초과) |
| `initMobileMenu` | `Header`의 `open` state. Esc 키로 닫기, 페이지가 바뀌면 자동으로 닫기 |
| `initFooterYear` | `{new Date().getFullYear()}` |
| `initPhraseCard` | `index`, `changing` state. `*강세*` 표시는 `split("*")`로 `<b>`를 그림. 음성 합성(`speechSynthesis`)을 지원하지 않으면 발음 버튼 숨김 |
| `initSlider` | 공통 `<Slider label autoplay light>` 컴포넌트. 점 버튼은 슬라이드 개수만큼 자동 생성. 6초 자동 넘김(마우스를 올리거나 포커스가 있으면 멈춤). 좌우 화살표 키, 터치 스와이프(50px) |
| 이미지 없을 때 자리 표시 | `ClassShot` 컴포넌트에서 이미지 `onError`가 나면 `is-missing` 클래스 추가 |
| `initBilling` | `billing` state(`monthly`/`yearly`)에 따라 가격과 "○원 절약" 문구 계산 |
| `initTabs` | `LevelTabs`의 `active` state. 좌우 화살표로 탭 이동하고 `ref`로 포커스 이동. `aria-*` 속성과 `hidden` 유지 |
| `initFaq` | `openIndex` state. 한 번에 하나만 열림 |
| `initApplyForm` | 입력값을 state로 관리. `useSearchParams`로 `?plan=`, `?level=` 미리 선택. 검증 정규식은 원본 그대로. 입력란을 떠날 때 검증, 오류가 난 칸은 입력할 때마다 다시 검증. 제출 실패 시 첫 오류 칸으로 포커스. 성공 메시지 표시 후 초기화 |
| `prefers-reduced-motion` | `useReducedMotion` 훅. 부드러운 스크롤, 카드 전환 효과, 자동 넘김에 적용 |

### SPA로 바꾸면서 새로 챙겨야 할 것
- **페이지 이동 시 스크롤:** 여러 페이지 사이트와 달리 스크롤 위치가 남으므로, `ScrollManager`에서 이동할 때마다 맨 위로 올립니다.
- **`#해시` 이동:** `/pricing#faq`로 들어오면 FAQ 위치로 스크롤합니다.
- **페이지 제목:** 페이지마다 `document.title`과 description을 원본 `<title>`, `<meta>`와 같게 설정합니다.
- **링크:** `<a href="x.html">` 대신 `<Link to="/x">`를 씁니다.
- **현재 메뉴 표시:** 원본은 `aria-current="page"`를 직접 적었습니다. React에서는 `NavLink`가 자동으로 붙여 줍니다. FAQ 링크는 원본처럼 표시되지 않도록 일반 `Link`로 둡니다.
- **신청 폼 다시 만들기:** 신청 페이지에서 주소의 `?plan=`이나 `?level=`이 바뀌면 폼을 새로 만들어 선택값을 다시 반영합니다(`key={search}`).

---

## 5. 작업 순서

1. **프로젝트 생성:** `package.json`, `vite.config.js`, `index.html`을 만들고 `npm install`로 `react`, `react-dom`, `react-router-dom`, `vite`를 설치합니다.
2. **기본 자산 옮기기:** `style.css`와 이미지를 복사하고, `index.html`에 폰트 링크와 메타 태그를 넣습니다.
3. **공통 틀 만들기:** `Layout`, `Header`, `Footer`, `ToTop`, `ScrollManager`를 만들고 라우터를 연결합니다.
4. **데이터 분리:** HTML의 문구를 `src/data/*.js`로 옮깁니다.
5. **정적인 페이지부터:** Teachers → Pricing(Plan, FAQ) → Curriculum(LevelTabs) 순서로 만듭니다.
6. **홈 페이지:** PhraseCard, BillingPlans, 특징, 둘러보기 카드, 후기 Slider(자동 넘김), 수업 화면 Slider, CtaBand를 만듭니다.
7. **신청 페이지:** ApplyForm과 쿼리 파라미터 연동을 만듭니다.
8. **확인:** 아래 체크리스트로 확인합니다.

---

## 6. 확인 체크리스트

- [ ] `npm run build`가 오류 없이 끝남
- [ ] 원본 HTML과 화면을 나란히 놓고 비교 (데스크톱 / 모바일 너비)
- [ ] 헤더: 스크롤하면 아래 테두리 생김, 현재 페이지 메뉴 표시
- [ ] 모바일 메뉴: 열기, 닫기, Esc 키, 링크 클릭 시 닫힘
- [ ] 맨 위로 버튼: 600px 아래로 내리면 나타남
- [ ] 오늘의 표현: 다음 표현, 발음 듣기
- [ ] 구독 요금제: 월간/연간 전환 시 가격과 절약 문구 변경
- [ ] 후기 슬라이더: 6초 자동 넘김, 마우스를 올리면 멈춤, 화살표·점·키보드·스와이프
- [ ] 수업 화면 슬라이더: 이미지 표시, 이미지가 없으면 자리 표시 화면
- [ ] 커리큘럼 탭: 클릭, 좌우 화살표 키
- [ ] FAQ: 한 번에 하나만 열림, 메뉴의 FAQ 링크로 해당 위치 이동
- [ ] 신청 폼: 빈칸 제출 시 오류, `?plan=premium&level=biz` 미리 선택, 성공 메시지

---

## 7. 실행 방법

```
cd react
npm install      # 처음 한 번만
npm run dev      # 개발 서버 실행 → 터미널에 나오는 주소(보통 http://localhost:5173)를 브라우저로 열기
npm run build    # 배포용 파일을 dist 폴더에 생성
```

> 참고: `BrowserRouter`는 서버 설정을 할 수 없는 곳(예: GitHub Pages)에 올리면 새로고침할 때 404가 납니다. 그런 곳에 배포한다면 `HashRouter`로 바꿉니다.
