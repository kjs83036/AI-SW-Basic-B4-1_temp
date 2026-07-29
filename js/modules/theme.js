/**
 * theme.js — 다크 모드 제어 모듈
 */
import { state } from '../state/state.js';

const themeToggleBtn = document.querySelector('#theme-toggle');

/** 초기 테마 결정 (URL parameter -> localStorage -> prefers-color-scheme) */
export const getInitialTheme = () => {
  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  if (urlTheme) {
    return urlTheme;
  }
  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
  } catch (err) {
    console.warn('localStorage getItem 실패 (시크릿 모드 또는 스토리지 제한):', err);
  }
  const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return userPrefersDark ? 'dark' : 'light';
};

/** 상태 기반 테마 적용 */
export const applyTheme = (theme) => {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);

  try {
    localStorage.setItem('theme', theme);
  } catch (err) {
    console.warn('localStorage setItem 실패 (시크릿 모드 또는 스토리지 제한):', err);
  }

  if (themeToggleBtn) {
    themeToggleBtn.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
  }
};

/** 테마 모듈 초기화 */
export const initThemeModule = () => {
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }
};
