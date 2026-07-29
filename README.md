# 🚀 웹 기초 완성: 순수 Vanilla Web 포트폴리오 (SPA)

> **순수 HTML5 / CSS3 / JavaScript (ES6+ Native Modules)로 구축한 반응형 단일 페이지 애플리케이션(SPA) 포트폴리오**  
> 외부 프레임워크 및 라이브러리(React, Vue, jQuery, Bootstrap, Tailwind CSS 등) 없이 '사용자 이벤트 → 상태 관리 → DOM 최적화 동적 렌더링'의 핵심 동작 원리를 직접 구현했습니다.  
> 모듈화 아키텍처, 듀얼 테마(라이트/다크) 시스템, GitHub REST API 1회 최적화 로드 및 4대 상태 UI, Formspree 실시간 이메일 발송 기능을 제공하며 SRS 명세를 100% 충족합니다.

---

## 🔗 주요 링크 (Links)

- 🌐 **GitHub Pages 배포 사이트**: [https://kjs83036.github.io/AI-SW-Basic-B4-1/](https://kjs83036.github.io/AI-SW-Basic-B4-1/)
- 📦 **GitHub 소스코드 저장소**: [https://github.com/kjs83036/AI-SW-Basic-B4-1](https://github.com/kjs83036/AI-SW-Basic-B4-1)

---

## 📌 목차 (Table of Contents)

1. [프로젝트 개요](#1-프로젝트-개요)
2. [주요 기능 및 특징](#2-주요-기능-및-특징)
3. [기술 스택 및 제약 조건](#3-기술-스택-및-제약-조건)
4. [모듈화 프로젝트 구조](#4-모듈화-프로젝트-구조)
5. [상태 관리 및 동작 원리 (Architecture)](#5-상태-관리-및-동작-원리-architecture)
6. [GitHub API 4대 상태 UI & 동적 언어 필터링](#6-github-api-4대-상태-ui--동적-언어-필터링)
7. [주요 임계값 및 커스텀 설정 기준](#7-주요-임계값-및-커스텀-설정-기준)
8. [요구사항 충족 및 검증 (SRS Compliance & E2E Test)](#8-요구사항-충족-및-검증-srs-compliance--e2e-test)
9. [시작하기 및 실행 방법](#9-시작하기-및-실행-방법)

---

## 1. 프로젝트 개요

본 프로젝트는 AI/SW Basic 과정을 통해 웹 기술의 3대 요소인 **HTML, CSS, JavaScript**의 기본 원리를 탄탄하게 다지기 위해 제작되었습니다. 

단순히 시각적인 레이아웃을 그리는 것에 그치지 않고, 브라우저 환경에서 **'이벤트 수신 → 상태(State) 변경 → DOM 최적화 업데이트'**로 이어지는 단방향 데이터 흐름을 체계적으로 설계했습니다. 코드의 유지보수성과 확장성을 보장하기 위해 **CSS 모듈화(Python 빌드 스크립트 번들링)** 및 **JavaScript ES6 Native Modules (`import / export`)** 아키텍처를 전면 도입했습니다.

---

## 2. 주요 기능 및 특징

### 📱 1) 완벽한 반응형 레이아웃 (Responsive Layout)
- **모바일 퍼스트(Mobile-First)** 설계 및 `min-width: 320px` 최저 너비 제한으로 극단적인 소형 화면에서도 레이아웃 붕괴를 완벽하게 방지합니다.
- `320px`(소형 모바일), `375px`(모바일), `768px`(태블릿), `1024px`(데스크톱) 브레이크포인트를 지원합니다.
- Hero 영역 서체에 `clamp(1.4rem, 5.5vw, 2.8rem)` fluid typography를 적용하여 모바일 화면에서 문구 잘림을 차단했습니다.
- 프로젝트 카드의 최대 너비를 `360px`로 제약하여 컬럼 수에 관계없이 황금 비율 크기를 유지합니다.

### ♿ 2) 시맨틱 마크업 & 접근성 (Semantic & Accessibility)
- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 등 W3C 표준 시맨틱 태그 6종을 철저히 구분하여 사용했습니다.
- 모든 이미지 요소에 의미 있는 `alt` 속성을 부여했습니다 (프로필 이미지 `inno_aca.webp` 잘림 방지 `object-fit: contain` 적용).
- Form 요소는 `<label for="...">` - `<input id="...">` 간 1:1 대응 관계를 유지했습니다.
- ARIA 속성(`aria-expanded`, `aria-hidden`, `aria-labelledby`, `role="list"`)을 적용했습니다.

### 🎨 3) 듀얼 테마 & 영속화 (Dark / Light Mode)
- CSS 변수(`:root`, `:root[data-theme="dark"]`, `:root[data-theme="light"]`) 기반의 디자인 시스템을 구축했습니다.
- Font Awesome 동적 Moon/Sun 아이콘 버튼을 통해 테마를 전환할 수 있습니다.
- 사용자 설정 테마는 `localStorage`에 저장되어 새로고침 및 재방문 시에도 영속 유지되며, `try-catch` 안전 처리를 적용했습니다.
- 초기 진입 시 `window.matchMedia('(prefers-color-scheme: dark)')`를 조사하여 시스템 기본 테마를 자동 적용합니다.

### ⚡ 4) 인터랙티브 UI & 애니메이션 (Interactive UI)
- **모바일 햄버거 메뉴 & 딤 오버레이**: 클릭 시 `classList.toggle('active')` 및 `aria-expanded` 전환, 모바일 딤 오버레이(`dim-overlay`) 처리 및 배경 클릭 시 메뉴 닫기 기능 지원.
- **부드러운 스크롤 (Smooth Scroll)**: HTML root level의 `scroll-behavior: smooth` 적용.
- **스크롤 성능 최적화**: `requestAnimationFrame`을 활용한 Throttle 기법으로 스크롤 이벤트 성능 최적화.
- **헤더 스타일 변경**: Y축 스크롤 `60px` 이상 시 `.nav.scrolled` 클래스를 추가하여 배경 고정 및 색상 전환.
- **스크롤 탑 버튼**: Y축 스크롤 `300px` 이상 시 `#scrollTopBtn.show` 버튼 표시, 클릭 시 상단 이동.
- **스크롤 등장 애니메이션**: `IntersectionObserver` (threshold: 0.2)를 이용해 섹션 화면 진입 시 자연스럽게 등장(`.reveal.active`).

### 🌐 5) GitHub API 1회 최적화 로드 & 동적 언어 필터링
- 사용자가 **"프로젝트 로드하기" 버튼(`#init-load-btn`)**을 클릭하면 `fetch` + `async/await` 기반으로 GitHub REST API 1회 호출 최적화 연동.
- 메인 API 응답의 대표 언어(Primary Language)를 추출하여 뱃지로 표시하고, 추가 `/languages` 요청을 없애 Rate Limit(403) 위험을 100% 제거했습니다.
- **동적 언어 필터링**: 레포지토리의 언어 정보를 기반으로 동적 필터 버튼을 생성하고 카드를 정밀 필터링합니다.

### ✉️ 6) Contact Form 유효성 검사 & Formspree 이메일 발송
- 필수 필드 입력 검증 (이름, 이메일, 메시지) 및 실시간 피드백 UX.
- 이메일 정규표현식(`EMAIL_REGEX`) 검증 및 전송 중 버튼 비활성화(`disabled`) 중복 전송 방지 처리.
- `Formspree` API 연동으로 실제 문의 메일 수신 처리, 제출 완료 시 성공 안내 메시지 표시 및 폼 초기화.

---

## 3. 기술 스택 및 제약 조건

### 🛠️ 사용 기술 (Tech Stack)
- **Markup**: HTML5 (Semantic Elements)
- **Styling**: Vanilla CSS3 (CSS Variables, Python Build Script Modules, Flexbox, Grid, Fluid Typography)
- **Scripting**: Vanilla JavaScript ES6+ (Native Modules `import/export`, Strict Mode `'use strict'`, Fetch API, Async/Await)
- **Icons & Fonts**: Font Awesome 6.x, Google Fonts (Inter)
- **Hosting**: GitHub Pages
- **Testing**: Python Pytest + Playwright (E2E Test Automation)

### 🚫 엄격 준수 제약 조건 (Strict Constraints)
- **외부 프레임워크/라이브러리 금지**: React, Vue, jQuery, Bootstrap, Tailwind CSS 등 일절 미사용.
- **ES6+ 코드 스타일**: `var` 사용 완전 금지 (`const`, `let` 전용 사용).
- **인라인 코드 금지**: HTML 인라인 이벤트(`onclick="..."`) 및 인라인 스타일(`style="..."`) 금지.
- **스크립트 로딩 명세 (SRS FR-1.3)**: `<script type="module" src="js/main.js" defer></script>` 비동기 지연 로딩 준수.

---

## 4. 모듈화 프로젝트 구조

코드의 재사용성과 가독성을 극대화하기 위해 스타일과 스크립트를 모듈 단위로 완전히 분리했습니다.

```
output_basic_web_1/
├── index.html                    # 시맨틱 HTML5 구조 문서
├── css/                          # CSS 모듈화 구조
│   ├── base/
│   │   ├── variables.css          # :root 디자인 토큰 & 듀얼 테마 변수
│   │   └── reset.css              # 전역 초기화 및 min-width: 320px 제약
│   ├── layout/
│   │   ├── header.css             # 네비게이션 헤더 & 햄버거 메뉴
│   │   ├── sections.css           # 공통 섹션 레이아웃 & IntersectionObserver 클래스
│   │   └── footer.css             # 푸터 레이아웃 & 깃허브 브랜드 링크
│   ├── components/
│   │   ├── hero.css               # Hero 섹션 & 타이핑 애니메이션
│   │   ├── about.css              # About 섹션 & 프로필 이미지
│   │   ├── skills.css             # Skills 기술스택 카드
│   │   ├── projects.css           # Projects 그리드, 레포 카드, 언어 뱃지, 필터
│   │   ├── contact.css            # Contact 폼 & 실시간/제출 검증 메시지
│   │   └── buttons.css            # 탑 버튼, 테마 토글 버튼 & 모바일 미디어 쿼리
│   └── style.min.css              # 메인 엔트리 포인트 (빌드 스크립트 번들링)
├── js/                           # ES6 Native Modules 구조
│   ├── config/
│   │   └── constants.js           # GITHUB_API_URL, EMAIL_REGEX 전역 상수
│   ├── state/
│   │   └── state.js               # 단일 상태 객체 (theme, projects, selectedLanguage)
│   ├── modules/
│   │   ├── theme.js               # 다크/라이트 테마 제어 모듈
│   │   ├── navigation.js          # 햄버거 메뉴, 헤더 스크롤 배경, 탑 버튼 모듈
│   │   ├── animation.js           # IntersectionObserver (.reveal) 모듈
│   │   ├── form.js                # Contact Form 실시간/제출 유효성 검증 모듈
│   │   └── github.js              # GitHub REST API 1회 최적화 로드 & 동적 언어 필터 모듈
│   └── main.js                    # 메인 엔트리 포인트 (DOMContentLoaded 초기화)
├── images/                       # 이미지 자산
│   ├── inno_aca.webp              # 프로필 이미지
│   ├── python.webp / html.webp / css.webp / javascript.png # 기술 스택 로고
├── scripts/                      # 빌드 스크립트
│   └── build_css.py               # CSS 모듈 파일들을 style.min.css로 번들링
├── documents/
│   ├── srs.md                     # 소프트웨어 요구사항 명세서 (SRS v1.0)
│   └── cs_theory.md               # CS 이론 및 학습 정리 문서
└── tests/
    └── test_srs_requirements.py # Pytest + Playwright E2E 검증 테스트 스위트 (TC-01 ~ TC-14)
```

---

## 5. 상태 관리 및 동작 원리 (Architecture)

본 포트폴리오는 **단일 상태 객체(State Object)**를 중심으로 상태와 UI가 동기화되는 아키텍처를 가집니다.

```javascript
// js/state/state.js
export const state = {
  theme: 'light',           // 'light' | 'dark'
  allProjects: [],          // GitHub API 원본 및 언어 보강 데이터
  selectedLanguage: 'All',  // 현재 필터링된 선택 언어
};
```

### 🔄 단방향 데이터 흐름 (Data Flow Cycle)
1. **Event**: 사용자 이벤트 발생 (예: 다크모드 클릭, 필터 버튼 클릭, API 요청)
2. **Update State**: 이벤트 핸들러가 `state` 객체의 값을 업데이트
3. **Render UI**: 변경된 상태에 따라 해당 렌더링 모듈(`applyTheme()`, `renderProjectsList()`)이 DOM을 최적화 재구성

---

## 6. GitHub API 4대 상태 UI & 동적 언어 필터링

GitHub REST API 연동 시 발생할 수 있는 모든 네트워크 상태 상황을 고려하여 4가지 배타적 UI 상태를 제공합니다.

| UI 상태 | 조건 / 계기 | 화면 표현 및 동작 |
| :--- | :--- | :--- |
| **1. 로딩 (Loading)** | 데이터 요청 시작 시 | CSS 로딩 스피너 및 "GitHub 프로젝트를 불러오는 중입니다..." 문구 표시 (테스트용 2초 최소 시간 보장) |
| **2. 성공 (Success)** | 정상 응답 (`response.ok`) | 레포지토리 정보 + **대표 언어 뱃지** + Star 수 + 링크 카드 Grid 렌더링 & 언어 필터 버튼 자동 생성 |
| **3. 에러 (Error)** | HTTP 403 (Rate Limit), 네트워크 장애 | "API 호출 한도를 초과했습니다" 또는 네트워크 에러 안내 문구 노출 및 **정중앙 정렬된 `다시 시도(#retry-btn)`** 버튼 제공 |
| **4. 빈 상태 (Empty)** | 레포지토리가 0개인 경우 (`repos.length === 0`) | "표시할 프로젝트가 없습니다." 명확한 안내 문구 표시 |

---

## 7. 주요 임계값 및 커스텀 설정 기준

SRS 문서 규정에 명시된 커스텀 임계값(Threshold & Custom Values) 기준입니다.

| 구분 | 기준값 | 적용 위치 & 목적 |
| :--- | :--- | :--- |
| **최저 뷰포트 너비** | `min-width: 320px` | 모바일 퍼스트 최저 해상도 보장 및 레이아웃 파손 방지 |
| **프로젝트 카드 최대 너비** | `max-width: 360px` | 컬럼 수(1~3개)에 상관없는 카드 황금 비율 너비 유지 |
| **프로젝트 설명 글줄 제한** | `line-clamp: 3` | 카드 세로 높이를 균일하게 유지 (`min-height: 240px`) |
| **네비게이션 배경 전환** | `scrollY >= 60px` | 스크롤 60px 이상 시 헤더 블러 & 배경 고정 (`.nav.scrolled`) |
| **스크롤 탑 버튼 노출** | `scrollY >= 300px` | 스크롤 300px 이상 내려갈 시 맨 위로 가기 버튼 노출 (`#scrollTopBtn.show`) |
| **스크롤 등장 애니메이션** | `threshold: 0.2`, `rootMargin: '-50px 0px'` | `IntersectionObserver`로 섹션 20% 이상 노출 시 등장 (`.reveal.active`) |

---

## 8. 요구사항 충족 및 검증 (SRS Compliance & E2E Test)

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

## 9. 시작하기 및 실행 방법

### 💻 로컬 개발 환경 실행 (ES Modules 사용)
ES6 Native Modules(`import/export`)를 사용하므로 브라우저 보안 정책(CORS) 준수를 위해 로컬 웹 서버로 실행해야 합니다.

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

## 📷 스크린샷 (제출물 요구사항)

| 데스크톱 화면 | 모바일 화면 | 다크모드 화면 |
|:---:|:---:|:---:|
| ![데스크톱 화면](images/desktop.png) | ![모바일 화면](images/mobile.png) | ![다크모드 화면](images/darkmode.png) |
