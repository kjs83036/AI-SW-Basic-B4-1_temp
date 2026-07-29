/**
 * github.js — GitHub REST API & 동적 필터링 모듈
 */
import { GITHUB_API_URL } from '../config/constants.js';
import { state } from '../state/state.js';

const projectsContainer = document.querySelector('.projects-grid');
const initLoadBtn = document.querySelector('#init-load-btn');

/** 과제 요구사항: 로딩 스피너 확인을 위한 최소 지연시간 생성 헬퍼 */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** HTML 특수문자 이스케이프 헬퍼 (XSS 방지) */
const escapeHTML = (str) => {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

/** 로딩 렌더링 */
export const renderProjectsLoading = () => {
  if (projectsContainer) {
    projectsContainer.innerHTML = `
      <div class="loading-container">
        <div class="spinner" role="status" aria-label="로딩 중"></div>
        <p class="loading-text">GitHub 프로젝트를 불러오는 중입니다 (2초 테스트 진행 중)...</p>
      </div>
    `;
  }
};

/** 카드 목록 렌더링 (대표 언어 표시) */
export const renderProjectsList = (repos) => {
  if (!projectsContainer) return;

  if (repos.length === 0) {
    projectsContainer.innerHTML = `<p class="empty-text">조건에 맞는 프로젝트가 없습니다.</p>`;
    return;
  }

  projectsContainer.innerHTML = repos
    .map(
      ({ name, language, description, stargazers_count, html_url }, index) => {
        const languageBadge = language
          ? `<span class="project-tech-stack">${escapeHTML(language)}</span>`
          : '';

        const safeName = escapeHTML(name);
        const safeDesc = escapeHTML(description || '설명이 없는 레포지토리입니다.');
        const safeUrl = escapeHTML(html_url);
        const safeStars = stargazers_count ? stargazers_count.toLocaleString() : 0;

        return `
        <article class="project-card" aria-labelledby="project-title-${index}">
          <div class="project-header">
            <h3 id="project-title-${index}">${safeName}</h3>
            <div class="project-tech-wrapper">${languageBadge}</div>
          </div>

          <p class="project-desc">${safeDesc}</p>
          
          <div class="project-footer">
            <span class="project-stars" aria-label="GitHub Stars">
              ⭐ ${safeStars}
            </span>
            <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn-more">자세히 보기</a>
          </div>
        </article>
      `;
      }
    )
    .join('');
};

/** 에러 렌더링 */
export const renderProjectsError = (message) => {
  if (!projectsContainer) return;

  const safeMessage = escapeHTML(message);
  projectsContainer.innerHTML = `
    <div class="error-container">
      <p class="error-message">${safeMessage}</p>
      <button type="button" id="retry-btn" class="btn-more">다시 시도</button>
    </div>
  `;

  const retryBtn = document.querySelector('#retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', fetchGitHubProjects);
  }
};

/** 동적 언어 필터 버튼 생성 */
export const createLanguageFilterButtons = (repos) => {
  if (!projectsContainer) return;

  let filterContainer = document.querySelector('.filter-container');
  if (!filterContainer) {
    filterContainer = document.createElement('div');
    filterContainer.className = 'filter-container';
    projectsContainer.parentNode.insertBefore(filterContainer, projectsContainer);
  }

  const allLangsSet = new Set();
  repos.forEach((repo) => {
    if (repo.language) {
      allLangsSet.add(repo.language);
    }
  });

  const languages = ['All', ...Array.from(allLangsSet)];

  filterContainer.innerHTML = languages
    .map(
      (lang) => `
      <button class="btn-filter ${lang === state.selectedLanguage ? 'active' : ''}" data-language="${escapeHTML(lang)}">
        ${escapeHTML(lang)}
      </button>
    `
    )
    .join('');

  const filterButtons = filterContainer.querySelectorAll('.btn-filter');
  filterButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      const selectedLang = e.currentTarget.getAttribute('data-language');
      state.selectedLanguage = selectedLang;

      filterButtons.forEach((btn) => btn.classList.remove('active'));
      e.currentTarget.classList.add('active');

      if (selectedLang === 'All') {
        renderProjectsList(state.allProjects);
      } else {
        const filteredProjects = state.allProjects.filter(
          (repo) => repo.language === selectedLang
        );
        renderProjectsList(filteredProjects);
      }
    });
  });
};

/** GitHub 레포지토리 로드 (로딩 스피너 확인 요구사항을 위한 최소 2초 지연 병렬 처리) */
export const fetchGitHubProjects = async () => {
  renderProjectsLoading();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    // 과제 요구사항: 로딩 스피너 보장을 위해 fetch와 2초 지연을 병렬 처리 (최소 2초 대기)
    const [response] = await Promise.all([
      fetch(GITHUB_API_URL, { signal: controller.signal }),
      delay(2000),
    ]);
    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('API_LIMIT_EXCEEDED');
      }
      throw new Error(`HTTP_${response.status}`);
    }

    const repos = await response.json();

    if (repos.length === 0) {
      if (projectsContainer) {
        projectsContainer.innerHTML = `<p class="empty-text">표시할 프로젝트가 없습니다.</p>`;
      }
    } else {
      state.allProjects = repos;
      state.selectedLanguage = 'All';
      createLanguageFilterButtons(repos);
      renderProjectsList(repos);
    }
  } catch (error) {
    clearTimeout(timeoutId);
    console.error('GitHub API Fetch Error:', error);
    if (error.name === 'AbortError' || error.message === 'TIMEOUT') {
      renderProjectsError('요청 시간이 초과(타임아웃)되었습니다. 네트워크 상태를 확인하고 다시 시도해주세요.');
    } else if (error.message === 'API_LIMIT_EXCEEDED') {
      renderProjectsError('API 호출 한도를 초과했습니다. 잠시 후 다시 시도해주세요.');
    } else {
      renderProjectsError('프로젝트를 불러올 수 없습니다. 네트워크 상태를 확인하고 다시 시도해주세요.');
    }
  }
};

/** GitHub 모듈 초기화 */
export const initGitHubProjectsModule = () => {
  if (initLoadBtn) {
    initLoadBtn.addEventListener('click', fetchGitHubProjects);
  }
};

