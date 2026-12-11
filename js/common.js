// 공통 메뉴와 헤더 동작
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".mobile-menu");

  // 모바일 메뉴를 열거나 닫고 접근성 상태를 갱신합니다.
  function setMenuOpen(isOpen) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
    menu.setAttribute("aria-hidden", String(!isOpen));
    menu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-is-open", isOpen);
  }

  // 햄버거 버튼 클릭으로 메뉴를 전환합니다.
  toggle?.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // 메뉴 배경이나 링크를 누르면 메뉴를 닫습니다.
  menu?.addEventListener("click", (event) => {
    if (event.target === menu || event.target.closest("a")) setMenuOpen(false);
  });

  // Escape 키로 열린 모바일 메뉴를 닫습니다.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  // 데스크톱 폭으로 전환되면 모바일 메뉴를 닫습니다.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 600) setMenuOpen(false);
  });

  let previousScrollY = window.scrollY;

  // 스크롤 방향에 따라 상단 고정 헤더를 숨기거나 표시합니다.
  function handleHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const currentScrollY = window.scrollY;
    const menuIsOpen = toggle?.getAttribute("aria-expanded") === "true";
    if (currentScrollY <= 0 || currentScrollY < previousScrollY || menuIsOpen) {
      header.classList.remove("is-hidden");
    } else if (currentScrollY > previousScrollY && currentScrollY > header.offsetHeight) {
      header.classList.add("is-hidden");
    }
    previousScrollY = currentScrollY;
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
});
