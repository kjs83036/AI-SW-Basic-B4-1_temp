/**
 * navigation.js — 네비게이션 & 스크롤 제어 모듈
 */
const navbar = document.querySelector('.nav');
const hamburgerBtn = document.querySelector('#hamburger-btn');
const navMenu = document.querySelector('.nav-menu');
const scrollTopBtn = document.querySelector('#scrollTopBtn');
const dimOverlay = document.querySelector('#dim-overlay') || document.querySelector('.dim-overlay');

/** 햄버거 메뉴 토글 및 리사이즈 초기화 */
export const initNavigationModule = () => {
  if (hamburgerBtn && navMenu) {
    const closeMenu = () => {
      hamburgerBtn.classList.remove('active');
      navMenu.classList.remove('active');
      if (dimOverlay) dimOverlay.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    };

    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      if (dimOverlay) dimOverlay.classList.toggle('active', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    if (dimOverlay) {
      dimOverlay.addEventListener('click', closeMenu);
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }
};

/** 스크롤 핸들러 (네비게이션 배경 + 탑 버튼 노출) */
export const handleScrollEvents = () => {
  const scrollY = window.scrollY || document.documentElement.scrollTop;

  // 네비게이션 배경 클래스 토글 (60px 이상)
  if (navbar) {
    navbar.classList.toggle('scrolled', scrollY >= 60);
  }

  // 최상단 이동 버튼 노출 제어 (300px 이상)
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('show', scrollY >= 300);
  }
};

/** Throttle 헬퍼 (requestAnimationFrame 기반) */
let isScrolling = false;
window.__scroll_throttled__ = true;

export const throttledScrollEvents = () => {
  if (!isScrolling) {
    window.requestAnimationFrame(() => {
      handleScrollEvents();
      isScrolling = false;
    });
    isScrolling = true;
  }
};

/** 최상단 스크롤 버튼 등록 */
export const initScrollTopButton = () => {
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }
};
