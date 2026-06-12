/**
 * main.js — 포트폴리오 인터랙션 & GitHub API 연동
 *
 * 규칙 (PDF §4.4 / §7):
 *  - const/let 전용 (var 금지)
 *  - addEventListener 전용 (onclick 속성 금지)
 *  - 인라인 스타일 금지 → classList 조작
 *  - 화살표 함수, 템플릿 리터럴, 구조분해 할당, map/forEach 사용
 */

'use strict';

/* ===================================================
   상태 객체 (PDF §9 — 상태 관리 패턴)
   "이벤트 → 상태 변경 → 화면 업데이트" 흐름 명시
   =================================================== */
const state = {
  /** 상태 1: 다크 모드 (PDF §5.e) */
  isDark: false,

  /** 상태 2: API 로딩/성공/에러/빈 (PDF §8) */
  apiStatus: 'idle', // 'idle' | 'loading' | 'success' | 'error' | 'empty'

  /** 상태 3: 폼 유효성 (PDF §6) */
  formValid: { name: true, email: true, message: true },
};

/* ===================================================
   DOM 요소 선택 (PDF §4.4 — querySelector)
   =================================================== */
const header       = document.querySelector('#header');
const hamburgerBtn = document.querySelector('#hamburgerBtn');
const navMenu      = document.querySelector('#navMenu');
const navLinks     = document.querySelectorAll('.nav__link');
const themeToggleBtn = document.querySelector('#themeToggleBtn');
const themeIcon    = document.querySelector('#themeIcon');
const scrollTopBtn = document.querySelector('#scrollTopBtn');

const projectsLoading = document.querySelector('#projectsLoading');
const projectsError   = document.querySelector('#projectsError');
const projectsErrorMsg = document.querySelector('#projectsErrorMsg');
const projectsEmpty   = document.querySelector('#projectsEmpty');
const projectsGrid    = document.querySelector('#projectsGrid');
const retryBtn        = document.querySelector('#retryBtn');

const contactForm  = document.querySelector('#contactForm');
const inputName    = document.querySelector('#inputName');
const inputEmail   = document.querySelector('#inputEmail');
const inputMessage = document.querySelector('#inputMessage');
const errorName    = document.querySelector('#errorName');
const errorEmail   = document.querySelector('#errorEmail');
const errorMessage = document.querySelector('#errorMessage');
const formSuccess  = document.querySelector('#formSuccess');

/* ===================================================
   GitHub API 설정
   =================================================== */
const GITHUB_USERNAME = 'kjs83036';
const GITHUB_API_URL  = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`;

/* ===================================================
   1. 다크 모드 (PDF §5.e + §9 상태 흐름 1)
   이벤트: click → 상태 변경: state.isDark → 화면: data-theme + 아이콘
   =================================================== */

/** localStorage에서 테마 복원 */
const initTheme = () => {
  const saved = localStorage.getItem('theme');
  state.isDark = saved === 'dark';
  applyTheme();
};

/** 상태 → 화면 업데이트 (렌더링 함수) */
const applyTheme = () => {
  document.documentElement.setAttribute(
    'data-theme',
    state.isDark ? 'dark' : 'light'
  );
  // 아이콘 교체 (classList)
  themeIcon.classList.toggle('fa-moon', !state.isDark);
  themeIcon.classList.toggle('fa-sun',   state.isDark);
};

themeToggleBtn.addEventListener('click', () => {
  state.isDark = !state.isDark;          // 상태 변경
  localStorage.setItem('theme', state.isDark ? 'dark' : 'light'); // 영속화
  applyTheme();                          // 화면 업데이트
});

/* ===================================================
   2. 햄버거 메뉴 토글 (PDF §5.a)
   =================================================== */
hamburgerBtn.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');       // classList.toggle
  hamburgerBtn.classList.toggle('active');
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

/** 네비게이션 링크 클릭 → 메뉴 닫기 */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ===================================================
   3. 스크롤 이벤트 핸들러 (PDF §5.c, §5.d)
   =================================================== */
const handleScroll = () => {
  const scrollY = window.scrollY;

  // §5.d — 60px 이상: nav 배경 변경
  header.classList.toggle('scrolled', scrollY > 60);

  // §5.c — 300px 이상: 스크롤 탑 버튼 표시
  scrollTopBtn.hidden = scrollY <= 300;
};

window.addEventListener('scroll', handleScroll);

/* ===================================================
   4. 부드러운 스크롤 (PDF §5.b)
   =================================================== */
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href.startsWith('#')) return;
    e.preventDefault();                                        // 기본 동작 방지
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===================================================
   5. 스크롤 탑 버튼 (PDF §5.c)
   =================================================== */
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===================================================
   6. 스크롤 애니메이션 — IntersectionObserver (PDF §5.f)
   threshold: 0.2 (PDF 권장값, README에 명시)
   =================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('visible');
        revealObserver.unobserve(target); // 한 번만 실행
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.section, .skills__category, .about__inner').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

/* ===================================================
   7. GitHub API 연동 (PDF §8 + §9 상태 흐름 2)
   이벤트: DOMContentLoaded / 재시도 click
   → 상태: state.apiStatus → 화면: Projects 섹션 렌더링
   =================================================== */

/** 상태 → Projects UI 렌더링 */
const renderProjectsState = () => {
  // 모두 숨기고 해당 상태만 표시
  projectsLoading.hidden = state.apiStatus !== 'loading';
  projectsError.hidden   = state.apiStatus !== 'error';
  projectsEmpty.hidden   = state.apiStatus !== 'empty';
  projectsGrid.hidden    = state.apiStatus !== 'success';
};

/**
 * 저장소 객체 → 카드 HTML 생성 (PDF §7 — 템플릿 리터럴 + 구조분해)
 */
const repoToCardHTML = ({ name, description, language, stargazers_count, html_url, fork }) => {
  const desc = description || '설명이 없습니다.';
  const forkBadge = fork
    ? '<span class="project-card__fork"><i class="fa-solid fa-code-fork"></i> Fork</span>'
    : '';

  return `
    <article class="project-card reveal" role="listitem">
      <h3 class="project-card__name">
        <i class="fa-brands fa-github" aria-hidden="true"></i>
        ${escapeHTML(name)}
        ${forkBadge}
      </h3>
      <p class="project-card__desc">${escapeHTML(desc)}</p>
      <div class="project-card__meta">
        ${language ? `
          <span class="project-card__lang">
            <span class="project-card__lang-dot" data-lang="${escapeHTML(language)}" aria-hidden="true"></span>
            ${escapeHTML(language)}
          </span>` : ''}
        <span>
          <i class="fa-regular fa-star" aria-hidden="true"></i>
          ${stargazers_count}
        </span>
      </div>
      <a href="${html_url}" class="project-card__link" target="_blank" rel="noopener noreferrer">
        GitHub에서 보기 <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </article>
  `;
};

/** XSS 방지용 간단 이스케이프 */
const escapeHTML = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** API 호출 및 상태 전환 */
const fetchRepos = async () => {
  state.apiStatus = 'loading';  // 상태 변경
  renderProjectsState();         // 화면 업데이트

  try {
    const res = await fetch(GITHUB_API_URL);

    // 403: 레이트 리밋 (PDF §8 주의사항)
    if (res.status === 403) {
      throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (!res.ok) {
      throw new Error(`API 오류: ${res.status} ${res.statusText}`);
    }

    const repos = await res.json();

    if (repos.length === 0) {
      state.apiStatus = 'empty'; // 상태 변경
      renderProjectsState();
      return;
    }

    // map으로 카드 HTML 배열 생성 후 innerHTML 삽입 (PDF §7)
    projectsGrid.innerHTML = repos.map(repoToCardHTML).join('');

    // 새로 생성된 카드에 스크롤 애니메이션 적용
    projectsGrid.querySelectorAll('.project-card').forEach(card => {
      revealObserver.observe(card);
    });

    state.apiStatus = 'success'; // 상태 변경
    renderProjectsState();

  } catch (err) {
    state.apiStatus = 'error';   // 상태 변경
    projectsErrorMsg.textContent = err.message || '프로젝트를 불러올 수 없습니다.';
    renderProjectsState();
  }
};

/** 재시도 버튼 */
retryBtn.addEventListener('click', fetchRepos);

/* ===================================================
   8. 폼 유효성 검사 (PDF §6 + §9 상태 흐름 3)
   이벤트: submit / input
   → 상태: state.formValid → 화면: 에러 메시지 표시/숨김
   =================================================== */

/** 이메일 정규식 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * 단일 필드 검증 → state.formValid 업데이트 → 에러 메시지 렌더링
 * @param {HTMLInputElement|HTMLTextAreaElement} input
 * @param {HTMLSpanElement} errorEl
 * @param {string} key - state.formValid 키
 */
const validateField = (input, errorEl, key) => {
  let msg = '';

  if (!input.value.trim()) {
    msg = '필수 항목입니다.';
  } else if (key === 'email' && !EMAIL_REGEX.test(input.value.trim())) {
    msg = '올바른 이메일 형식이 아닙니다.';
  }

  state.formValid[key] = msg === ''; // 상태 변경
  errorEl.textContent = msg;          // 화면 업데이트
  input.classList.toggle('error', !state.formValid[key]);
};

/** input 이벤트: 실시간 검증 (PDF §4.4 — input 이벤트) */
inputName.addEventListener('input', () => validateField(inputName, errorName, 'name'));
inputEmail.addEventListener('input', () => validateField(inputEmail, errorEmail, 'email'));
inputMessage.addEventListener('input', () => validateField(inputMessage, errorMessage, 'message'));

/** submit 이벤트 (PDF §6 + §4.4) */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault(); // 기본 동작 방지 (PDF §4.4)

  // 전체 검증
  validateField(inputName, errorName, 'name');
  validateField(inputEmail, errorEmail, 'email');
  validateField(inputMessage, errorMessage, 'message');

  const allValid = Object.values(state.formValid).every(Boolean);
  if (!allValid) return;

  // 성공 처리
  formSuccess.hidden = false;
  contactForm.reset();

  // 3초 후 성공 메시지 숨기기
  setTimeout(() => {
    formSuccess.hidden = true;
  }, 3000);
});

/* ===================================================
   초기화
   =================================================== */
initTheme();   // 테마 복원 (localStorage)
fetchRepos();  // GitHub API 호출
