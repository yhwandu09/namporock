// 메인 페이지 슬라이드와 스크롤 동작
document.addEventListener("DOMContentLoaded", () => {
  // PC와 태블릿은 드래그 슬라이드, 모바일은 카드 효과로 테마를 표시합니다.
  function initThemeSwiper() {
    const swiperElement = document.querySelector(".thema-swiper");
    if (!swiperElement || !window.Swiper) return;
    if (swiperElement.swiper) swiperElement.swiper.destroy(true, true);

    const mobile = window.matchMedia("(max-width: 600px)").matches;
    new window.Swiper(swiperElement, mobile ? {
      effect: "cards",
      slidesPerView: 1,
      grabCursor: true,
      centeredSlides: true,
      cardsEffect: {
        perSlideOffset: 12,
        perSlideRotate: 2,
        rotate: true,
        slideShadows: false
      }
    } : {
      effect: "slide",
      slidesPerView: 3.5,
      spaceBetween: 34,
      speed: 550,
      grabCursor: true,
      simulateTouch: true,
      followFinger: true,
      threshold: 5,
      resistanceRatio: 0.85,
      touchStartPreventDefault: false,
      breakpoints: {
        601: { slidesPerView: 2, spaceBetween: 34 },
        1025: { slidesPerView: 3.5, spaceBetween: 34 }
      }
    });
  }

  let mobileThemeMode = window.matchMedia("(max-width: 600px)").matches;
  initThemeSwiper();
  window.matchMedia("(max-width: 600px)").addEventListener("change", (event) => {
    if (event.matches === mobileThemeMode) return;
    mobileThemeMode = event.matches;
    initThemeSwiper();
  });

  // 소개 섹션을 벗어난 뒤 다시 들어오면 사진과 문구 애니메이션을 재생합니다.
  function initShopIntroReveal() {
    const section = document.querySelector(".shop-intro");
    if (!section) return;

    section.classList.add("shop-intro-reveal-ready");
    if (!("IntersectionObserver" in window)) {
      section.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        section.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.08 });
    observer.observe(section);
  }
  initShopIntroReveal();

  // 테마 섹션에 다시 들어올 때 네 카드가 순서대로 등장하도록 설정합니다.
  function initThemaReveal() {
    const section = document.querySelector(".thema-section");
    if (!section) return;

    section.classList.add("thema-reveal-ready");
    if (!("IntersectionObserver" in window)) {
      section.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        section.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.08 });
    observer.observe(section);
  }
  initThemaReveal();

  // 현재 리뷰 화면 크기에 맞춰 모바일 스와이프를 설정합니다.
  function initReviewSwiper() {
    const swiperElement = document.querySelector(".review-swiper");
    if (!swiperElement) return;
    if (swiperElement.swiper) swiperElement.swiper.destroy(true, true);
    if (!window.matchMedia("(max-width: 600px)").matches || !window.Swiper) return;

    new window.Swiper(swiperElement, {
      initialSlide: 0,
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 22,
      grabCursor: true,
      slideToClickedSlide: true,
      speed: 500
    });
  }

  let mobileReviewMode = window.matchMedia("(max-width: 600px)").matches;
  initReviewSwiper();
  window.matchMedia("(max-width: 600px)").addEventListener("change", (event) => {
    if (event.matches === mobileReviewMode) return;
    mobileReviewMode = event.matches;
    initReviewSwiper();
  });

  // PC와 태블릿에서 제목과 리뷰 카드가 화면에 들어올 때 순서대로 나타나게 합니다.
  function initReviewReveal() {
    const section = document.querySelector(".review-section");
    const targets = section?.querySelectorAll(".review-heading, .review-card");
    if (!section || !targets || window.matchMedia("(max-width: 600px)").matches) return;

    section.classList.add("review-reveal-ready");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    targets.forEach((target) => observer.observe(target));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) return;
        targets.forEach((target) => target.classList.remove("is-visible"));
      });
    }, { threshold: 0 });
    sectionObserver.observe(section);
  }
  initReviewReveal();

  // 선택한 가이드 사진을 표시하고 이전 사진을 감춥니다.
  const guideSlider = document.querySelector(".guide-slider");
  if (guideSlider) {
    const guideSlides = Array.from(guideSlider.querySelectorAll(".guide-slide"));
    let guideCurrent = 0;
    let guideAutoPlayTimer;

    // 사진 슬라이더가 화면에 들어오면 한 번 확대되어 나타나게 합니다.
    function initGuideReveal() {
      const guideSection = guideSlider.closest(".guide-section");
      if (!guideSection) return;
      guideSection.classList.add("guide-reveal-ready");

      if (!("IntersectionObserver" in window)) {
        guideSlider.classList.add("is-visible");
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          guideSlider.classList.toggle("is-visible", entry.isIntersecting);
        });
      }, { threshold: 0.15 });
      observer.observe(guideSlider);
    }

    function showGuideSlide(index) {
      guideCurrent = (index + guideSlides.length) % guideSlides.length;
      guideSlides.forEach((slide, slideIndex) => {
        const active = slideIndex === guideCurrent;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
    }

    // 포인터가 슬라이더 위에 있을 때 자동 넘김을 멈춥니다.
    function stopGuideAutoPlay() {
      window.clearInterval(guideAutoPlayTimer);
    }

    // 포인터가 슬라이더를 벗어나면 3초 간격 자동 넘김을 다시 시작합니다.
    function startGuideAutoPlay() {
      stopGuideAutoPlay();
      guideAutoPlayTimer = window.setInterval(() => showGuideSlide(guideCurrent + 1), 3000);
    }

    initGuideReveal();
    guideSlider.querySelector(".guide-prev")?.addEventListener("click", () => showGuideSlide(guideCurrent - 1));
    guideSlider.querySelector(".guide-next")?.addEventListener("click", () => showGuideSlide(guideCurrent + 1));
    guideSlider.addEventListener("mouseenter", stopGuideAutoPlay);
    guideSlider.addEventListener("mouseleave", startGuideAutoPlay);
    startGuideAutoPlay();
  }

  // 현재 화면 크기에 맞는 메인 배너 장수를 선택합니다.
  const mainSlider = document.querySelector(".main-visual");
  if (mainSlider) {
    const allSlides = Array.from(mainSlider.querySelectorAll(".main-visual-slide"));
    let slides = [];
    let current = 0;
    let autoPlayTimer;

    // 모바일에서는 PC 전용 배너를 감추고 활성 슬라이드 목록을 갱신합니다.
    function updateSlideSet() {
      const mobile = window.matchMedia("(max-width: 600px)").matches;
      allSlides.forEach((slide) => {
        const desktopOnly = slide.classList.contains("main-visual-desktop-only");
        slide.style.display = mobile && desktopOnly ? "none" : "";
        slide.setAttribute("aria-hidden", String(mobile && desktopOnly));
      });
      slides = allSlides.filter((slide) => !(mobile && slide.classList.contains("main-visual-desktop-only")));
      current = 0;
      showSlide(current);
    }

    // 선택한 메인 배너를 표시하고 나머지 배너를 감춥니다.
    function showSlide(index) {
      if (!slides.length) return;
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === current;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
    }

    // 3초마다 다음 메인 배너로 자동 이동합니다.
    function startAutoPlay() {
      window.clearInterval(autoPlayTimer);
      autoPlayTimer = window.setInterval(() => showSlide(current + 1), 3000);
    }

    // 포인터가 메인 배너 위에 있으면 자동 넘김을 잠시 멈춥니다.
    function stopAutoPlay() {
      window.clearInterval(autoPlayTimer);
    }

    mainSlider.querySelector(".main-visual-prev")?.addEventListener("click", () => showSlide(current - 1));
    mainSlider.querySelector(".main-visual-next")?.addEventListener("click", () => showSlide(current + 1));
    mainSlider.addEventListener("mouseenter", stopAutoPlay);
    mainSlider.addEventListener("mouseleave", startAutoPlay);
    mainSlider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showSlide(current - 1);
      if (event.key === "ArrowRight") showSlide(current + 1);
    });

    updateSlideSet();
    startAutoPlay();
    let mobileMainMode = window.matchMedia("(max-width: 600px)").matches;
    window.matchMedia("(max-width: 600px)").addEventListener("change", (event) => {
      if (event.matches === mobileMainMode) return;
      mobileMainMode = event.matches;
      updateSlideSet();
    });
  }
});
