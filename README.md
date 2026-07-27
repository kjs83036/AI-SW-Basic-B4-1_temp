# 🚀 웹 기초 완성: 순수 Vanilla Web 포트폴리오 (SPA)

> **순수 HTML5 / CSS3 / JavaScript (ES6+)로 구축한 반응형 단일 페이지 애플리케이션(SPA) 포트폴리오**  
> 외부 프레임워크 및 라이브러리(React, Vue, jQuery, Bootstrap, Tailwind CSS 등) 없이 '사용자 이벤트 → 상태 관리 → DOM 동적 렌더링'의 핵심 동작 원리를 직접 구현하고, GitHub REST API 4대 상태 UI 및 Formspree 실시간 이메일 전송을 제공합니다.

---

## 🔗 주요 링크 (Links)

- 🌐 **GitHub Pages 배포 사이트**: [https://kjs83036.github.io/AI-SW-Basic-B4-1/](https://kjs83036.github.io/AI-SW-Basic-B4-1/)
- 📦 **GitHub 소스코드 저장소**: [https://github.com/kjs83036/AI-SW-Basic-B4-1](https://github.com/kjs83036/AI-SW-Basic-B4-1)

---

## 📌 목차 (Table of Contents)

1. [프로젝트 개요](#1-프로젝트-개요)
2. [주요 기능 및 특징](#2-주요-기능-및-특징)
3. [기술 스택 및 제약 조건](#3-기술-스택-및-제약-조건)
4. [프로젝트 구조](#4-프로젝트-구조)
5. [상태 관리 및 동작 원리 (Architecture)](#5-상태-관리-및-동작-원리-architecture)
6. [GitHub API 4대 상태 UI & 동적 필터링](#6-github-api-4대-상태-ui--동적-필터링)
7. [주요 임계값 및 커스텀 설정 기준](#7-주요-임계값-및-커스텀-설정-기준)
8. [자동화 테스트 및 검증 (Playwright E2E)](#8-자동화-테스트-및-검증-playwright-e2e)
9. [요구사항 충족 체크리스트 (SRS Compliance)](#9-요구사항-충족-체크리스트-srs-compliance)
10. [시작하기 및 실행 방법](#10-시작하기-및-실행-방법)

---

## 1. 프로젝트 개요

본 프로젝트는 AI/SW Basic 과정을 통해 웹 기술의 3대 요소인 **HTML, CSS, JavaScript**의 기본 원리를 탄탄하게 다지기 위해 제작되었습니다. 

단순히 시각적인 레이아웃을 그리는 것에 그치지 않고, 브라우저 환경에서 **'이벤트 수신 → 상태(State) 변경 → DOM 최적화 업데이트'**로 이어지는 단방향 데이터 흐름을 체계적으로 설계했습니다. 이는 향후 React 등 현대적인 선언형 프레임워크를 이해하는 강력한 디딤돌이 됩니다.

---

## 2. 주요 기능 및 특징

### 📱 1) 반응형 레이아웃 (Responsive Layout)
- **모바일 퍼스트(Mobile-First)** 설계로 작성되었으며 `375px`(모바일), `768px`(태블릿), `1024px`(데스크톱) 브레이크포인트를 완벽하게 지원합니다.
- 모든 뷰포트에서 가로 스크롤(`scrollWidth > clientWidth`) 발생을 차단했습니다.
- CSS Grid(`auto-fit`, `minmax`) 및 Flexbox 레이아웃을 활용해 요소들의 유연한 배치를 보장합니다.

### ♿ 2) 시맨틱 마크업 & 접근성 (Semantic & Accessibility)
- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 등 W3C 표준 시맨틱 태그 6종을 철저히 구분하여 사용했습니다.
- 모든 이미지 요소에 의미 있는 `alt` 속성을 부여했습니다.
- Form 요소는 `<label for="...">` - `<input id="...">` 간 1:1 매칭을 완료했습니다.
- ARIA 속성(`aria-expanded`, `aria-hidden`, `aria-labelledby`, `role="list"`)을 적용하여 스크린 리더 및 보조 기술 사용자의 접근성을 향상시켰습니다.

### 🎨 3) 다크 모드 & 테마 영속화 (Dark Mode & LocalStorage)
- CSS 변수(`:root` 및 `[data-theme="dark"]`)를 통한 테마 관리 시스템을 구축했습니다.
- 사용자 지정 테마 설정은 `localStorage`에 즉시 반영되어 페이지 새로고침 및 재방문 시에도 설정이 유지됩니다.
- 초기 진입 시 `localStorage` 설정값이 없으면 `window.matchMedia('(prefers-color-scheme: dark)')`를 조사하여 시스템 기본 테마를 자동 적용합니다.

### ⚡ 4) 인터랙티브 UI & 애니메이션 (Interactive UI)
- **모바일 햄버거 메뉴**: 모바일 뷰포트에서 버튼 클릭 시 `classList.toggle('active')` 및 `aria-expanded` 상태 전환.
- **부드러운 스크롤 (Smooth Scroll)**: HTML root level의 `scroll-behavior: smooth` 및 네비게이션 앵커 내비게이션.
- **헤더 스타일 변경**: Y축 스크롤 `60px` 이상 시 `.nav.scrolled` 클래스를 추가하여 배경 고정 효과 부여.
- **스크롤 탑 버튼**: Y축 스크롤 `300px` 이상 시 `#scrollTopBtn.show` 버튼 표시, 클릭 시 상단 이동.
- **스크롤 등장 애니메이션**: `IntersectionObserver` (threshold: 0.2)를 이용해 요소를 화면 진입 시 자연스럽게 등장(`.reveal.active`).
- **Hero 타이핑 효과**: Pure CSS `@keyframes typing` 지연 애니메이션 적용.

### 🌐 5) GitHub API 4대 상태 UI & 언어 필터링
- `fetch` + `async/await` 기반으로 GitHub REST API (`https://api.github.com/users/kjs83036/repos?sort=updated`) 연동.
- **로딩/성공/에러/빈 상태**의 배타적(Exclusive) UI 렌더링.
- **보너스 기능 (언어별 동적 필터링)**: 불러온 프로젝트의 언어 정보를 중복 없이 추출(`Set`)하여 필터 버튼을 자동 생성하고, `Array.prototype.filter()`를 활용한 실시간 카드 분류 기능 구현.

### ✉️ 6) Contact Form 유효성 검사 & Formspree 이메일 발송
- 필수 필드 입력 검증 (이름, 이메일, 메시지).
- 이메일 정규표현식(`EMAIL_REGEX`)을 통한 실시간 및 제출 시 형식 검증.
- `Formspree` API (`https://formspree.io/f/mbdndpee`) 연동으로 실제 문의 메일 수신 처리, 제출 완료 시 성공 안내 메시지 표시 및 폼 초기화.

---

## 3. 기술 스택 및 제약 조건

### 🛠️ 사용 기술 (Tech Stack)
- **Markup**: HTML5 (Semantic Elements)
- **Styling**: Vanilla CSS3 (CSS Variables, Flexbox, Grid, Media Queries, Transitions & Animations)
- **Scripting**: Vanilla JavaScript ES6+ (Strict Mode `'use strict'`, Fetch API, Intersection Observer, Async/Await)
- **Icons & Fonts**: Font Awesome 6.x, Google Fonts (Inter / Noto Sans KR)
- **Hosting**: GitHub Pages
- **Testing**: Python Pytest + Playwright (E2E Test Automation)

### 🚫 엄격 준수 제약 조건 (Strict Constraints)
- **외부 프레임워크/라이브러리 금지**: React, Vue, jQuery, Bootstrap, Tailwind CSS 등 일절 미사용.
- **ES6+ 코드 스타일**: `var` 사용 완전 금지 (`const`, `let`만 사용).
- **인라인 코드 금지**: HTML 인라인 이벤트(`onclick="..."`) 및 인라인 스타일(`style="..."`) 금지.
- **비동기 스크립트 로딩**: JavaScript 연결 시 `<script src="..." defer>` 속성 필수 적용.

---

## 4. 프로젝트 구조

```
output_basic_web_1/
├── index.html                    # 메인 시맨틱 HTML 문서
├── css/
│   └── style.css                 # CSS 디자인 시스템 (변수, 다크모드, 반응형 스타일)
├── js/
│   └── main.js                   # 상태 관리, DOM 캐싱, API & 이벤트 제어 스크립트
├── images/                       # 프로필 및 기술 스택 로고 이미지
│   ├── Python-logo-notext.svg.webp
│   ├── HTML5_logo_and_wordmark.svg.webp
│   ├── CSS3_logo_and_wordmark.svg.webp
│   └── JavaScript-logo.png
└── tests/
    └── test_srs_requirements.py # Pytest + Playwright E2E 검증 테스트 스위트 (TC-01 ~ TC-14)
```

---

## 5. 상태 관리 및 동작 원리 (Architecture)

본 포트폴리오는 **단일 상태 객체(State Object)**를 중심으로 상태와 UI가 동기화되는 아키텍처를 가집니다.

```javascript
// main.js 상태 정의
const state = {
  theme: 'light',           // 'light' | 'dark'
  allProjects: [],          // GitHub API 원본 데이터
  selectedLanguage: 'All',  // 현재 필터링된 언어
};
```

### 🔄 단방향 데이터 흐름 (Data Flow Cycle)
1. **Event**: 사용자 이벤트 발생 (예: 다크모드 클릭, 필터 버튼 클릭, API 요청)
2. **Update State**: 이벤트 핸들러가 `state` 객체의 값을 업데이트
3. **Render UI**: 변경된 상태에 따라 해당 렌더링 함수(`applyTheme()`, `renderProjectsList()`)가 DOM을 재구성

---

## 6. GitHub API 4대 상태 UI & 동적 필터링

GitHub REST API 연동 시 발생할 수 있는 모든 네트워크 상태 상황을 고려하여 4가지 배타적 UI 상태를 제공합니다.

| UI 상태 | 조건 / 계기 | 화면 표현 및 동작 |
| :--- | :--- | :--- |
| **1. 로딩 (Loading)** | 데이터 요청 시작 시 | CSS 로딩 스피너 및 "GitHub 프로젝트를 불러오는 중입니다..." 문구 표시 (테스트용 5초 최소 시간 보장) |
| **2. 성공 (Success)** | 정상 응답 (`response.ok`) | 레포지토리 정보(이름, 언어, 설명, Star 수, 링크)가 담긴 카드 Grid 렌더링 + 언어 필터 버튼 자동 생성 |
| **3. 에러 (Error)** | HTTP 403 (Rate Limit), 네트워크 장애 | "API 호출 한도를 초과했습니다" 또는 네트워크 에러 안내 문구 노출 및 **`다시 시도(#retry-btn)`** 버튼 제공 |
| **4. 빈 상태 (Empty)** | 레포지토리가 0개인 경우 (`repos.length === 0`) | "표시할 프로젝트가 없습니다." 명확한 안내 문구 표시 |

---

## 7. 주요 임계값 및 커스텀 설정 기준

SRS 문서 규정에 명시된 커스텀 임계값(Threshold & Custom Values) 기준입니다.

| 구분 | 기준값 | 적용 위치 & 목적 |
| :--- | :--- | :--- |
| **네비게이션 배경 전환** | `scrollY >= 60px` | 스크롤 60px 이상 시 헤더 블러 & 배경 고정 (`.nav.scrolled`) |
| **스크롤 탑 버튼 노출** | `scrollY >= 300px` | 스크롤 300px 이상 내려갈 시 맨 위로 가기 버튼 노출 (`#scrollTopBtn.show`) |
| **스크롤 등장 애니메이션** | `threshold: 0.2`, `rootMargin: '-50px 0px'` | `IntersectionObserver`로 섹션 20% 이상 노출 시 자연스러운 등장 (`.reveal.active`) |
| **로딩 스피너 보장 시간** | `5000ms (5초)` | UI 로딩 상태 검증 및 비동기 처리 체감을 위해 `Promise.all` 지연 테스트 적용 |

---

## 8. 자동화 테스트 및 검증 (Playwright E2E)

`tests/test_srs_requirements.py`에 작성된 14개 E2E 테스트 케이스(TC-01 ~ TC-14)를 통해 모든 SRS 명세 및 요구사항을 100% 검증했습니다.

| 테스트 ID | 테스트 명칭 및 시나리오 | 검증 결과 |
| :--- | :--- | :---: |
| **TC-01** | `test_tc01_responsive_viewports` (375px, 768px, 1024px 가로 스크롤 없음) | **PASSED** |
| **TC-02** | `test_tc02_mobile_hamburger_toggle` (375px 햄버거 메뉴 토글 및 ARIA 속성) | **PASSED** |
| **TC-03** | `test_tc03_navigation_anchor_scroll` (smooth scroll 및 순간이동 방지 검증) | **PASSED** |
| **TC-04** | `test_tc04_scroll_top_button` (300px 스크롤 탑 버튼 노출 및 최상단 이동) | **PASSED** |
| **TC-05** | `test_tc05_navigation_scrolled_class` (60px 스크롤 시 nav.scrolled 클래스) | **PASSED** |
| **TC-06** | `test_tc06_dark_mode_persistence` (다크모드 전환 및 localStorage 영속성) | **PASSED** |
| **TC-07** | `test_tc07_github_api_success` (GitHub API 호출 성공 및 레포지토리 카드 렌더링) | **PASSED** |
| **TC-08** | `test_tc08_github_api_error_403` (403 Rate Limit 발생 시 에러 UI 및 재시도 버튼) | **PASSED** |
| **TC-09** | `test_tc09_github_api_retry_click` (에러 후 재시도 버튼 클릭 시 정상 복구) | **PASSED** |
| **TC-10** | `test_tc10_github_api_empty_repos` (레포지토리 0개일 때 빈 상태 문구 노출) | **PASSED** |
| **TC-11** | `test_tc11_form_empty_validation` (Contact Form 필수값 미입력 시 제출 차단) | **PASSED** |
| **TC-12** | `test_tc12_form_invalid_email_validation` (잘못된 이메일 입력 시 에러 표시) | **PASSED** |
| **TC-13** | `test_tc13_form_valid_submission` (유효 데이터 입력 제출 시 성공 메시지 및 폼 리셋) | **PASSED** |
| **TC-14** | `test_tc14_intersection_observer_animation` (스크롤 진입 시 .reveal.active 클래스) | **PASSED** |

---

## 9. 요구사항 충족 체크리스트 (SRS Compliance)

- [x] **프로젝트 구조 분해**: `index.html`, `css/`, `js/`, `images/` 역할 완전 분리
- [x] **시맨틱 태그 사용**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 6종 완전 활용
- [x] **CSS 변수 & 다크 모드**: `:root` 변수 및 `[data-theme="dark"]` 연동
- [x] **Flexbox & Grid**: Nav(Flexbox), Projects(Grid `auto-fit`, `minmax`)
- [x] **ES6+ 문법**: `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`
- [x] **DOM & 이벤트 연결**: `addEventListener` 사용, HTML 인라인 이벤트 완전 배제
- [x] **비동기 API 처리**: `fetch` + `async/await` + `try/catch` + `response.ok` 에러 처리
- [x] **배포 보장**: GitHub Pages 배포 완료

---

## 10. 시작하기 및 실행 방법

### 💻 로컬 개발 환경 실행
별도의 빌드 도구(Webpack, Vite 등) 없이 라이브 서버 또는 Python 기본 HTTP 서버로 실행할 수 있습니다.

```bash
# 1. 저장소 클론
git clone https://github.com/kjs83036/AI-SW-Basic-B4-1.git
cd AI-SW-Basic-B4-1/output_basic_web_1

# 2. 로컬 웹 서버 실행 (Python 예시)
python3 -m http.server 9999

# 3. 브라우저 접속
# http://localhost:9999 접속
```

### 🧪 자동화 테스트 실행 (Pytest + Playwright)
```bash
# 1. 테스트 의존성 설치
pip install pytest playwright
playwright install chromium

# 2. 테스트 스위트 실행
pytest tests/test_srs_requirements.py -v
```

---
## 11 스크린 샷

- [mobile](images/mobile.png)
- [desktop](images/desktop.png)
- [white](images/white.png)
