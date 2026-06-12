# 포트폴리오 웹사이트 — 김지수

## 개요

외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 구현한 반응형 포트폴리오 웹사이트.
GitHub API를 연동하여 저장소 목록을 동적으로 렌더링하고, 다크모드·반응형 레이아웃·폼 검증 등 인터랙티브 UI를 포함한다.

---

## 사용 기술

| 분류 | 기술 |
|------|------|
| 마크업 | HTML5 (시맨틱 태그) |
| 스타일 | CSS3 (Flexbox, Grid, CSS 변수, 미디어 쿼리) |
| 동작 | JavaScript ES6+ (fetch, async/await, IntersectionObserver, localStorage) |
| 아이콘 | Font Awesome 6.5 (CDN, 허용 라이브러리) |
| 폰트 | Google Fonts — Noto Sans KR, Fira Code (CDN, 허용 라이브러리) |
| API | GitHub REST API v3 |

**금지 라이브러리 미사용**: React, Vue, jQuery, Bootstrap, Tailwind CSS 사용 없음.

---

## 실행 방법

### 방법 1: VS Code Live Server (권장)

1. VS Code에서 `output_웹기초완성나만의포트폴리오구축/` 폴더 열기
2. `index.html` 우클릭 → "Open with Live Server"
3. 브라우저에서 `http://127.0.0.1:5500/` 접속

### 방법 2: Python HTTP 서버

```bash
cd output_웹기초완성나만의포트폴리오구축
python -m http.server 8080
# 브라우저: http://localhost:8080
```

> **주의**: `file://` 프로토콜로 직접 열면 GitHub API CORS 오류가 발생할 수 있다. 반드시 로컬 서버를 통해 열어야 한다.

---

## 파일 목록

```
index.html              메인 페이지 (시맨틱 마크업)
css/
  style.css             스타일시트 (변수·레이아웃·반응형·다크모드)
js/
  main.js               인터랙션·API·폼 로직 전체
images/
  placeholder.svg       프로필 이미지
architecture.md         mermaid 구조도
EXPLANATION.md          코드리뷰 수준 통합 설명
MANUAL_VERIFICATION.md  수동 검증 가이드
README.md               본 문서
```

---

## 기준값 명시 (PDF §5.c, §5.d, §5.f)

| 항목 | 기준값 | 위치 |
|------|--------|------|
| 스크롤 탑 버튼 표시 | 300px 이상 | main.js `handleScroll()` |
| 네비게이션 배경 변경 | 60px 이상 | main.js `handleScroll()` |
| IntersectionObserver 임계값 | 0.2 | main.js `revealObserver` |

---

## GitHub Pages 배포 방법

1. GitHub에서 새 저장소 생성 (예: `portfolio`)
2. `output_웹기초완성나만의포트폴리오구축/` 내 파일 전체를 저장소 루트에 업로드

```bash
git init
git add .
git commit -m "포트폴리오 최초 배포"
git remote add origin https://github.com/kjs83036/portfolio.git
git push -u origin main
```

3. GitHub 저장소 → Settings → Pages → Source: `main` 브랜치 선택 → Save
4. 배포 URL: `https://kjs83036.github.io/portfolio/`

> 배포 후 `js/main.js`의 `GITHUB_USERNAME` 상수가 `'kjs83036'`로 설정되어 있으므로 별도 수정 불필요.

---

## 스크린샷 가이드

배포 후 README에 추가해야 할 스크린샷:

| 항목 | 방법 |
|------|------|
| 데스크톱 화면 | 브라우저 1280px 너비에서 전체 스크롤 캡처 |
| 모바일 화면 | Chrome DevTools → 375px(iPhone SE) 에뮬레이션 캡처 |
| 다크모드 화면 | 다크모드 토글 후 캡처 |

---

## 결과 요약

- Hero/About/Skills/Projects/Contact/Footer 6섹션 포함
- GitHub API(`kjs83036` 계정)에서 최신 12개 저장소를 카드 형태로 렌더링
- 다크모드 설정 localStorage 저장, 새로고침 후 유지
- 모바일(375px) / 태블릿(768px) / 데스크톱(1024px+) 반응형 레이아웃
- 폼: 빈 값·이메일 형식 실시간 검증, 성공 시 완료 메시지 표시
