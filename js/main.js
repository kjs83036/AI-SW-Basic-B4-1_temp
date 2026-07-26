/**
 * main.js — 웹 포트폴리오 메인 인터랙션 및 GitHub API 제어
 *
 * 코딩 컨벤션 지침 (Airbnb Style Guide 기반):
 *  - 'use strict' 명시를 통한 안전한 실행 환경 보장
 *  - const/let 전용 변수 선언 (var 사용 금지)
 *  - DOM 요소 파일 상단 전역 캐싱 (성능 최적화)
 *  - 단일 상태 객체(state)를 활용한 상태 기반 데이터 관리
 *  - 이벤트 처리 및 렌더링 함수 가독성 극대화
 *  - 화살표 함수, 템플릿 리터럴, 구조 분해 할당 준수
 */

'use strict';

/* ===================================================
   1. 데이터 및 애플리케이션 상태 (State)
   =================================================== */
const state = {
  /** 테마 상태 ('light' | 'dark') */
  theme: 'light',

  /** GitHub API로 불러온 전체 프로젝트 데이터 */
  allProjects: [],

  /** 현재 선택된 언어 필터 ('All' | 'JavaScript' | ...) */
  selectedLanguage: 'All',
};

/* ===================================================
   2. 전역 설정 및 상수 (Constants)
   =================================================== */
const GITHUB_USERNAME = 'kjs83036';
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated`;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ===================================================
   3. DOM 요소 선택 및 상단 캐싱 (DOM Caching)
   =================================================== */
// 네비게이션 & 헤더
const navbar = document.querySelector('.nav');
const hamburgerBtn = document.querySelector('#hamburger-btn');
const navMenu = document.querySelector('.nav-menu');

// 테마 및 스크롤 탑
const themeToggleBtn = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scrollTopBtn');

// 스크롤 등장 애니메이션 요소
const revealElements = document.querySelectorAll('.reveal');

// Contact 폼 요소
const contactForm = document.querySelector('#contactForm');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

const nameError = document.querySelector('#nameError');
const emailError = document.querySelector('#emailError');
const messageError = document.querySelector('#messageError');
const successMessage = document.querySelector('#successMessage');

// GitHub 프로젝트 영역
const projectsContainer = document.querySelector('.projects-grid');
const initLoadBtn = document.querySelector('#init-load-btn');

/* ===================================================
   4. 다크 모드 제어 (Theme Controller)
   =================================================== */

/** 초기 테마 결정 (localStorage -> prefers-color-scheme) */
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    return savedTheme;
  }
  const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return userPrefersDark ? 'dark' : 'light';
};

/** 상태 기반 테마 적용 */
const applyTheme = (theme) => {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
};

/** 테마 초기화 및 이벤트 등록 */
const initThemeModule = () => {
  const initialTheme = getInitialTheme();
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }
};

/* ===================================================
   5. 네비게이션 & 스크롤 제어 (Navigation & Scroll)
   =================================================== */

/** 햄버거 메뉴 토글 초기화 */
const initNavigationModule = () => {
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }
};

/** 스크롤 핸들러 (네비게이션 배경 + 탑 버튼 노출) */
const handleScrollEvents = () => {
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

/** 최상단 스크롤 버튼 등록 */
const initScrollTopButton = () => {
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }
};

/* ===================================================
   6. 스크롤 애니메이션 (IntersectionObserver)
   =================================================== */
const initIntersectionObserver = () => {
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-50px 0px',
    threshold: 0.2,
  };

  const observerCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  revealElements.forEach((element) => observer.observe(element));
};

/* ===================================================
   7. Contact Form 검증 및 제출 (Form Controller)
   =================================================== */

/** 에러 상태 표시 헬퍼 */
const showError = (inputElement, errorElement, message) => {
  if (inputElement) inputElement.classList.add('invalid');
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }
};

/** 에러 상태 초기화 헬퍼 */
const resetFormErrors = () => {
  const inputs = [nameInput, emailInput, messageInput];
  const errors = [nameError, emailError, messageError];

  inputs.forEach((input) => input && input.classList.remove('invalid'));
  errors.forEach((error) => {
    if (error) {
      error.textContent = '';
      error.classList.remove('show');
    }
  });

  if (successMessage) {
    successMessage.classList.remove('show');
  }
};

/** 실시간 에러 제거 UX */
const initFormInputEvents = () => {
  const inputs = [nameInput, emailInput, messageInput];

  inputs.forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      input.classList.remove('invalid');
      const errorSpan = document.getElementById(`${input.id}Error`);
      if (errorSpan) {
        errorSpan.textContent = '';
        errorSpan.classList.remove('show');
      }
    });
  });
};

/** Contact Form 제출 처리 */
const initContactForm = () => {
  if (!contactForm) return;

  initFormInputEvents();

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    resetFormErrors();

    let isValid = true;

    // 1. 이름 검증
    if (!nameInput.value.trim()) {
      showError(nameInput, nameError, '이름을 입력해주세요.');
      isValid = false;
    }

    // 2. 이메일 검증
    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      showError(emailInput, emailError, '이메일을 입력해주세요.');
      isValid = false;
    } else if (!EMAIL_REGEX.test(emailValue)) {
      showError(emailInput, emailError, '올바른 이메일 형식이 아닙니다.');
      isValid = false;
    }

    // 3. 메시지 검증
    if (!messageInput.value.trim()) {
      showError(messageInput, messageError, '메시지를 입력해주세요.');
      isValid = false;
    }

    // 4. 검증 통과 시 전송
    if (!isValid) return;

    try {
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: contactForm.method || 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        if (successMessage) successMessage.classList.add('show');
        contactForm.reset();
      } else {
        const data = await response.json();
        if (data && data.errors) {
          alert(data.errors.map((err) => err.message).join(', '));
        } else {
          alert('메일 전송 도중 오류가 발생했습니다.');
        }
      }
    } catch (error) {
      console.error('Form Submit Error:', error);
      alert('네트워크 오류가 발생했습니다. 다시 시도해 주세요.');
    }
  });
};

/* ===================================================
   8. GitHub API & 프로젝트 필터링 (GitHub Module)
   =================================================== */

/** 인위적 지연(Delay) 생성 헬퍼 함수 */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** 로딩 렌더링 */
const renderProjectsLoading = () => {
  if (projectsContainer) {
    projectsContainer.innerHTML = `
      <div class="loading-container">
        <div class="spinner" role="status" aria-label="로딩 중"></div>
        <p class="loading-text">GitHub 프로젝트를 불러오는 중입니다 (5초 테스트 진행 중)...</p>
      </div>
    `;
  }
};

/** 카드 목록 렌더링 */
const renderProjectsList = (repos) => {
  if (!projectsContainer) return;

  if (repos.length === 0) {
    projectsContainer.innerHTML = `<p class="empty-text">조건에 맞는 프로젝트가 없습니다.</p>`;
    return;
  }

  projectsContainer.innerHTML = repos
    .map(
      ({ name, language, description, stargazers_count, html_url }, index) => `
      <article class="project-card" aria-labelledby="project-title-${index}">
        <div class="project-header">
          <h3 id="project-title-${index}">${name}</h3>
          ${language ? `<span class="project-tech-stack">${language}</span>` : ''}
        </div>

        <p class="project-desc">${description || '설명이 없는 레포지토리입니다.'}</p>
        
        <div class="project-footer">
          <span class="project-stars" aria-label="GitHub Stars">
            ⭐ ${stargazers_count ? stargazers_count.toLocaleString() : 0}
          </span>
          <a href="${html_url}" target="_blank" rel="noopener noreferrer" class="btn-more">자세히 보기</a>
        </div>
      </article>
    `
    )
    .join('');
};

/** 에러 렌더링 */
const renderProjectsError = (message) => {
  if (!projectsContainer) return;

  projectsContainer.innerHTML = `
    <div class="error-container">
      <p class="error-message">${message}</p>
      <button type="button" id="retry-btn" class="btn-more">다시 시도</button>
    </div>
  `;

  const retryBtn = document.querySelector('#retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', fetchGitHubProjects);
  }
};

/** 동적 언어 필터 버튼 생성 */
const createLanguageFilterButtons = (repos) => {
  if (!projectsContainer) return;

  let filterContainer = document.querySelector('.filter-container');
  if (!filterContainer) {
    filterContainer = document.createElement('div');
    filterContainer.className = 'filter-container';
    projectsContainer.parentNode.insertBefore(filterContainer, projectsContainer);
  }

  const languages = ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean))];

  filterContainer.innerHTML = languages
    .map(
      (lang) => `
      <button class="btn-filter ${lang === state.selectedLanguage ? 'active' : ''}" data-language="${lang}">
        ${lang}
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
        const filteredProjects = state.allProjects.filter((repo) => repo.language === selectedLang);
        renderProjectsList(filteredProjects);
      }
    });
  });
};

/** GitHub 레포지토리 로드 (5초 인위적 딜레이 적용) */
const fetchGitHubProjects = async () => {
  renderProjectsLoading();
  try {
    // API 데이터 요청과 5초 타이머를 Promise.all로 병렬 실행하여 최소 5초간 로딩 스피너 보장
    const [response] = await Promise.all([
      fetch(GITHUB_API_URL),
      delay(5000),
    ]);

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
    console.error('GitHub API Fetch Error:', error);
    if (error.message === 'API_LIMIT_EXCEEDED') {
      renderProjectsError('API 호출 한도를 초과했습니다. 잠시 후 다시 시도해주세요.');
    } else {
      renderProjectsError('프로젝트를 불러올 수 없습니다. 네트워크 상태를 확인하고 다시 시도해주세요.');
    }
  }
};

/** GitHub 모듈 초기화 */
const initGitHubProjectsModule = () => {
  if (initLoadBtn) {
    initLoadBtn.addEventListener('click', fetchGitHubProjects);
  }
};

/* ===================================================
   9. 애플리케이션 메인 초기화 (Main Initialization)
   =================================================== */
const initApp = () => {
  initThemeModule();
  initNavigationModule();
  initScrollTopButton();
  initIntersectionObserver();
  initContactForm();
  initGitHubProjectsModule();

  // 스크롤 이벤트 수신기 등록
  window.addEventListener('scroll', handleScrollEvents);
};

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', initApp);
