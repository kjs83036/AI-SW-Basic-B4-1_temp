/**
 * main.js — 메인 모듈 초기화 엔트리 포인트
 */
import { initThemeModule } from './modules/theme.js';
import { initNavigationModule, throttledScrollEvents, initScrollTopButton } from './modules/navigation.js';
import { initIntersectionObserver } from './modules/animation.js';
import { initContactForm } from './modules/form.js';
import { initGitHubProjectsModule } from './modules/github.js';

const initApp = () => {
  initThemeModule();
  initNavigationModule();
  initScrollTopButton();
  initIntersectionObserver();
  initContactForm();
  initGitHubProjectsModule();

  // 스크롤 이벤트 수신기 등록 (쓰로틀링 적용)
  window.addEventListener('scroll', throttledScrollEvents);
};

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', initApp);
