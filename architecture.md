# 구조도

## 파일 구조

```
output_웹기초완성나만의포트폴리오구축/
├── index.html          ← HTML 골격 (시맨틱 마크업)
├── css/
│   └── style.css       ← 스타일 (변수·레이아웃·반응형)
├── js/
│   └── main.js         ← 인터랙션·API·폼 로직 전체
└── images/
    └── placeholder.svg ← 프로필 이미지
```

---

## HTML 섹션 구조

```mermaid
flowchart TD
    HTML["index.html"]

    HTML --> HEADER["&lt;header&gt; .header\nNAV 포함 (고정 상단)"]
    HTML --> MAIN["&lt;main&gt;"]
    HTML --> FOOTER["&lt;footer&gt; .footer\n저작권 · 소셜 링크"]
    HTML --> SCROLLTOP["#scrollTopBtn\n(스크롤 탑 버튼)"]

    HEADER --> NAV["&lt;nav&gt; .nav\n로고 | 메뉴 | 햄버거 | 다크모드 토글"]

    MAIN --> S1["&lt;section#hero&gt;\n인사말 · CTA 버튼"]
    MAIN --> S2["&lt;section#about&gt;\n프로필 이미지 · 자기소개"]
    MAIN --> S3["&lt;section#skills&gt;\n기술 카드 3개 (article)"]
    MAIN --> S4["&lt;section#projects&gt;\nGitHub API 카드 그리드"]
    MAIN --> S5["&lt;section#contact&gt;\n문의 폼"]

    S4 --> L["로딩 스피너"]
    S4 --> E["에러 메시지 + 재시도 버튼"]
    S4 --> MT["빈 상태 메시지"]
    S4 --> GRID["카드 그리드 #projectsGrid"]
```

---

## JavaScript 이벤트 → 상태 → 렌더링 흐름 (PDF §9)

```mermaid
flowchart TD
    subgraph 상태1["상태 흐름 1: 다크 모드"]
        EV1["click: #themeToggleBtn"] --> ST1["state.isDark 토글\nlocalStorage 저장"]
        ST1 --> R1["applyTheme()\ndata-theme 속성 변경\n아이콘 classList 교체"]
    end

    subgraph 상태2["상태 흐름 2: API 로딩"]
        EV2["DOMContentLoaded\n또는 재시도 click"] --> ST2["state.apiStatus\n= 'loading'|'success'|'error'|'empty'"]
        ST2 --> R2["renderProjectsState()\n해당 UI 섹션만 hidden 해제"]
        R2 --> CARDS["repoToCardHTML()\nmap으로 카드 HTML 생성\nIntersectionObserver 등록"]
    end

    subgraph 상태3["상태 흐름 3: 폼 유효성"]
        EV3["input 이벤트\n또는 submit"] --> ST3["state.formValid\n{name·email·message}"]
        ST3 --> R3["validateField()\n에러메시지 textContent\ninput.classList 'error' 토글"]
    end
```

---

## 스크롤 이벤트 흐름

```mermaid
flowchart LR
    SCROLL["window scroll 이벤트"] --> H1["scrollY > 60?\n→ header.classList.toggle('scrolled')"]
    SCROLL --> H2["scrollY > 300?\n→ scrollTopBtn.hidden 토글"]
    IO["IntersectionObserver\nthreshold: 0.2"] --> VIS["요소 가시 → .reveal 클래스에\n.visible 추가 (페이드인)"]
```

---

## CSS 레이아웃 구조

```mermaid
flowchart TD
    ROOT[":root CSS 변수\n색상·폰트·간격"]
    DARK["[data-theme=dark]\n오버라이드 변수"]
    ROOT --> DARK

    ROOT --> NAV_FLEX["nav: display:flex\n(로고 왼쪽, 메뉴 오른쪽)"]
    ROOT --> PROJ_GRID["projects__grid: display:grid\nauto-fit minmax(280px,1fr)"]
    ROOT --> MQ["@media (min-width:768px)\n@media (min-width:1024px)\n(모바일퍼스트)"]
```
