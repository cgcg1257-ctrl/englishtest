/*
 * 모든 페이지가 이 파일 하나를 함께 씁니다.
 * 페이지마다 있는 요소가 다르므로, 각 init 함수는 자기 요소가 없으면 아무 일도 하지 않습니다.
 */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
  // 모든 페이지 공통
  initHeader();
  initMobileMenu();
  initFooterYear();

  // 해당 요소가 있는 페이지에서만 동작
  initPhraseCard();   // index.html
  initSliders();      // index.html (후기, 수업 화면)
  initBilling();      // index.html (구독 요금제)
  initTabs();         // curriculum.html
  initFaq();          // pricing.html
  initApplyForm();    // apply.html
});

/* ---------- 헤더 스크롤 상태 & 맨 위로 버튼 ---------- */
function initHeader() {
  const header = document.getElementById("header");
  const toTop = document.getElementById("toTop");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
    toTop.classList.toggle("is-visible", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}

/* ---------- 모바일 메뉴 ---------- */
function initMobileMenu() {
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    menuBtn.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  };

  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

/* ---------- 푸터 연도 ---------- */
function initFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ---------- 오늘의 표현 카드 ---------- */
function initPhraseCard() {
  const card = document.querySelector(".phrase");
  if (!card) return;

  // *별표* 사이는 세게 읽는 부분(강세). 화면에서는 위에 점이 찍힙니다.
  const phrases = [
    { en: "I'm on my *way*.", ko: "지금 가는 중이야.", note: '"I\'m coming"보다 이미 출발했다는 느낌이 강해요.' },
    { en: "That makes *sense*.", ko: "그거 말 되네. / 이해했어.", note: "상대의 설명에 납득했을 때 가장 자연스러운 맞장구예요." },
    { en: "Let me get *back* to you.", ko: "확인하고 다시 연락드릴게요.", note: "바로 답하기 어려울 때 쓰는 회의 필수 표현이에요." },
    { en: "It's *up* to you.", ko: "네가 정해. / 너한테 달렸어.", note: "결정권을 상대에게 넘길 때 써요. 무관심하게 들리지 않게 밝은 톤으로." },
    { en: "I'm *run*ning *late*.", ko: "나 좀 늦을 것 같아.", note: '"I\'m late"는 이미 늦은 상황, "running late"는 늦어지고 있는 상황이에요.' },
  ];

  const plain = (text) => text.replaceAll("*", "");

  // 별표 사이 부분을 <b>로 감싸 화면에 그림 (innerHTML 대신 DOM으로 만들어 안전하게)
  const renderStress = (el, text) => {
    el.replaceChildren();
    text.split("*").forEach((part, i) => {
      if (!part) return;
      if (i % 2 === 1) {
        const b = document.createElement("b");
        b.textContent = part;
        el.append(b);
      } else {
        el.append(part);
      }
    });
  };

  const phraseEn = document.getElementById("phraseEn");
  const phraseKo = document.getElementById("phraseKo");
  const phraseNote = document.getElementById("phraseNote");
  const phraseNum = document.getElementById("phraseNum");
  const speakBtn = document.getElementById("speakBtn");
  let index = 0;

  const render = () => {
    const phrase = phrases[index];
    renderStress(phraseEn, phrase.en);
    phraseKo.textContent = phrase.ko;
    phraseNote.textContent = phrase.note;
    phraseNum.textContent = `${index + 1} / ${phrases.length}`;
  };

  document.getElementById("nextBtn").addEventListener("click", () => {
    index = (index + 1) % phrases.length;
    if (reduceMotion) {
      render();
      return;
    }
    card.classList.add("is-changing");
    setTimeout(() => {
      render();
      card.classList.remove("is-changing");
    }, 250);
  });

  // 브라우저 내장 음성 합성으로 발음 듣기
  if ("speechSynthesis" in window) {
    speakBtn.addEventListener("click", () => {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(plain(phrases[index].en));
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    });
  } else {
    speakBtn.hidden = true;
  }
}

/* ---------- 슬라이더 (후기, 수업 화면 공통) ----------
 * <div class="slider" data-slider data-label="후기" data-autoplay> 형태로 쓰면 됩니다.
 * data-label: 점 버튼의 스크린리더 안내 문구 / data-autoplay: 있으면 6초마다 자동 넘김
 */
function initSliders() {
  document.querySelectorAll("[data-slider]").forEach(initSlider);
}

function initSlider(slider) {
  const track = slider.querySelector(".slider__track");
  const dotsWrap = slider.querySelector(".slider__dots");
  const slides = [...track.children];
  const slideCount = slides.length;
  const label = slider.dataset.label || "슬라이드";
  const autoplay = slider.hasAttribute("data-autoplay");
  let slideIndex = 0;
  let autoTimer = null;

  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider__dot";
    dot.setAttribute("aria-label", `${i + 1}번째 ${label} 보기`);
    dot.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(dot);
    return dot;
  });

  function goToSlide(i) {
    slideIndex = (i + slideCount) % slideCount;
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
    dots.forEach((dot, n) => dot.classList.toggle("is-active", n === slideIndex));
    slides.forEach((slide, n) => slide.setAttribute("aria-hidden", String(n !== slideIndex)));
  }

  const stopAuto = () => clearInterval(autoTimer);
  const startAuto = () => {
    if (!autoplay || reduceMotion) return;
    stopAuto();
    autoTimer = setInterval(() => goToSlide(slideIndex + 1), 6000);
  };

  slider.querySelector("[data-slider-prev]").addEventListener("click", () => goToSlide(slideIndex - 1));
  slider.querySelector("[data-slider-next]").addEventListener("click", () => goToSlide(slideIndex + 1));
  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);
  slider.addEventListener("focusin", stopAuto);
  slider.addEventListener("focusout", startAuto);

  // 키보드 좌우 화살표
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goToSlide(slideIndex - 1);
    if (e.key === "ArrowRight") goToSlide(slideIndex + 1);
  });

  // 터치 스와이프
  let touchStartX = 0;
  track.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) goToSlide(slideIndex + (diff < 0 ? 1 : -1));
  });

  // 이미지 파일이 아직 없으면 자리 표시 화면을 보여 줌
  slider.querySelectorAll(".screen img").forEach((img) => {
    const markMissing = () => img.closest(".screen").classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener("error", markMissing);
  });

  goToSlide(0);
  startAuto();
}

/* ---------- 커리큘럼 탭 ---------- */
function initTabs() {
  const tabs = [...document.querySelectorAll(".tabs__tab")];
  const panels = [...document.querySelectorAll(".tabs__panel")];

  const activate = (tab) => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel.id === `panel-${tab.dataset.tab}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(i + dir + tabs.length) % tabs.length];
      activate(next);
      next.focus();
    });
  });
}

/* ---------- FAQ 아코디언 ---------- */
function initFaq() {
  document.querySelectorAll(".faq__q").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const willOpen = !item.classList.contains("is-open");

      document.querySelectorAll(".faq__item.is-open").forEach((opened) => {
        opened.classList.remove("is-open");
        opened.querySelector(".faq__q").setAttribute("aria-expanded", "false");
      });

      item.classList.toggle("is-open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
    });
  });
}

/* ---------- 신청 폼 ---------- */
function initApplyForm() {
  const form = document.getElementById("applyForm");
  if (!form) return;

  const success = document.getElementById("formSuccess");

  // 다른 페이지에서 넘어온 선택값 반영 (예: apply.html?plan=premium&level=biz)
  const params = new URLSearchParams(window.location.search);
  ["plan", "level"].forEach((name) => {
    const value = params.get(name);
    const select = form.elements[name];
    if (value && [...select.options].some((option) => option.value === value)) {
      select.value = value;
    }
  });

  const validators = {
    name: (v) => (v.trim().length >= 2 ? "" : "이름을 2자 이상 입력해 주세요."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "올바른 이메일 주소를 입력해 주세요."),
    phone: (v) => (/^01[0-9]-?\d{3,4}-?\d{4}$/.test(v.trim()) ? "" : "연락처를 정확히 입력해 주세요. (예: 010-1234-5678)"),
    level: (v) => (v ? "" : "희망 레벨을 선택해 주세요."),
  };

  const showError = (name, message) => {
    const field = form.elements[name];
    const errorEl = form.querySelector(`[data-error="${name}"]`);
    if (errorEl) errorEl.textContent = message;
    if (field && field.type !== "checkbox") field.classList.toggle("is-invalid", Boolean(message));
    return !message;
  };

  const validateField = (name) => showError(name, validators[name](form.elements[name].value));

  Object.keys(validators).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener("blur", () => validateField(name));
    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) validateField(name);
    });
  });

  form.elements.agree.addEventListener("change", () => {
    if (form.elements.agree.checked) showError("agree", "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success.hidden = true;

    const results = Object.keys(validators).map(validateField);
    const agreed = showError("agree", form.elements.agree.checked ? "" : "개인정보 수집 및 이용에 동의해 주세요.");

    if (results.includes(false) || !agreed) {
      const firstInvalid = form.querySelector(".is-invalid") || form.elements.agree;
      firstInvalid.focus();
      return;
    }

    // 실제 서비스에서는 이 위치에서 서버로 데이터를 전송합니다. (예: fetch("/api/apply", ...))
    const name = form.elements.name.value.trim();
    success.textContent = `${name}님, 신청이 접수되었습니다! 24시간 안에 레벨 테스트 안내를 보내 드릴게요.`;
    success.hidden = false;
    form.reset();
  });
}

/* ---------- 구독 요금제: 월간 / 연간 전환 ---------- */
function initBilling() {
  const options = [...document.querySelectorAll(".billing__opt")];
  if (!options.length) return;

  const plans = [...document.querySelectorAll(".subs .plan")];
  const won = (n) => n.toLocaleString("ko-KR");

  function setBilling(type) {
    options.forEach((opt) => {
      const on = opt.dataset.billing === type;
      opt.classList.toggle("is-active", on);
      opt.setAttribute("aria-pressed", String(on));
    });
    plans.forEach((plan) => {
      const monthly = Number(plan.dataset.monthly);
      const price = Number(plan.dataset[type]);
      plan.querySelector(".js-price").textContent = won(price);
      plan.querySelector(".js-bill").textContent =
        type === "yearly"
          ? `연 ${won(price * 12)}원 결제 · ${won((monthly - price) * 12)}원 절약`
          : "매달 자동 결제";
    });
  }

  options.forEach((opt) => opt.addEventListener("click", () => setBilling(opt.dataset.billing)));
}
