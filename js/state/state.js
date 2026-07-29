/**
 * state.js — 단일 애플리케이션 상태 객체
 */
export const state = {
  /** 테마 상태 ('light' | 'dark') */
  theme: 'light',

  /** GitHub API로 불러온 전체 프로젝트 데이터 */
  allProjects: [],

  /** 현재 선택된 언어 필터 ('All' | 'JavaScript' | ...) */
  selectedLanguage: 'All',
};
