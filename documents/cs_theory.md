# 🌳 웹 기초 완성 및 포트폴리오 구축을 위한 컴퓨터 과학(CS) 이론 종합 정리

이 문서는 [웹 기초 완성, 나만의 포트폴리오 구축.md](file:///Users/kotaro83038303/.CMVolumes/프로트수/codyssey/antigravity/B4-1-2/웹 기초 완성, 나만의 포트폴리오 구축.md) 가이드를 바탕으로, 웹 프론트엔드 개발 및 컴퓨터 과학의 핵심 이론들을 트리 구조로 정리하고 상세 강의록과 통합한 분석 보고서입니다.

각 주제는 해당 가이드 문서의 구체적인 명시 위치와 연결되어 있으며, **역사(History)**, **이유(Why)**, **방법(How)**의 트리 세부 명세와 대단원별 상세 개념(비유, 용어 설명, 실전 코드, 팁)을 포함하여 구조화하였습니다.

---

## 🌳 컴퓨터 과학 이론 구조 트리 (Overview)

```
📂 웹 기초와 컴퓨터 과학 이론
├── 1. 웹의 동작 원리와 개발 환경 (Web Operation & Development Environment)
│   ├── 🕰️ 역사: 정적 웹 (HTML1) -> CSS/JS 로딩 순서 제어 -> 비동기 클라이언트(Ajax) -> SPA 및 Live Server
│   ├── 💡 이유: 렌더링 파이프라인(Layout/Paint) 및 Reflow/Repaint 최소화, CORS 한계 극복
│   └── 🛠️ 방법: CSS `<link>`(head) 및 JS `<script>`(defer) 로딩 제어, Live Server 로컬 포트 포워딩
│
├── 2. 구조적 HTML5 및 시맨틱 마크업 (Semantic Markup & Web Standards)
│   ├── 🕰️ 역사: 테이블 레이아웃 오용기 -> 브라우저 전쟁 -> W3C 표준 수립 및 HTML5 시맨틱/WAI-ARIA 정합성 확립
│   ├── 💡 이유: 검색 엔진 최적화(SEO) 극대화, 웹 접근성(A11y) 보장, 표준 상호작용 채널(Form) 구축
│   └── 🛠️ 방법: 시맨틱 태그 분할 및 인라인 스타일 배제, label-input 매핑, smooth 스크롤 앵커 구현
│
├── 3. CSS 레이아웃과 반응형 디자인 (CSS Layout Models & Responsive Design)
│   ├── 🕰️ 역사: float 정렬 해킹(Clearfix) -> 스마트폰 보급 및 RWD 혁명 -> Flexbox/Grid 표준 채택 -> CSS 변수 도입
│   ├── 💡 이유: 다양한 해상도(모바일/PC) 대응, 중앙 통제 테마(다크모드) 전환, box-shadow Elevation 시각 깊이 부여
│   └── 🛠️ 방법: 1차원 Flexbox 및 2차원 Grid fr 칼럼 배치, 반응형 단위(rem/vw/vh), 속성 선택자 테마 오버라이딩
│
├── 4. JavaScript 핵심 및 DOM/이벤트 (JavaScript Core, DOM & Events)
│   ├── 🕰️ 역사: 폼 검증용 스크립트 파편화 -> W3C DOM 표준화 -> ES6+(2015) 대격변(블록 스코프, 화살표 함수, 고차 메서드)
│   ├── 💡 이유: 노드 트리(DOM) 실시간 제어, 가변 변수 버그 방지를 위한 불변성 유지, 이벤트 버블링 기반 위임 구현
│   └── 🛠️ 방법: const/let 변수 통제, 고차 함수 체이닝, querySelector/classList 토글, 부모 컨테이너 리스너 위임
│
├── 5. 브라우저 API와 인터랙션 (Browser API & Interactions)
│   ├── 🕰️ 역사: 무거운 scroll 감지 -> 비동기 교차 관찰(Intersection Observer) API 안착 -> Web Storage(localStorage) 표준화
│   ├── 💡 이유: 렌더링 병목 없는 스크롤 애니메이션 구현, 새로고침 시 사용자 설정 보존(Persistence), 친절한 폼 검증 UX
│   └── 🛠️ 방법: Intersection Observer 노출 감지, localStorage JSON 입출력, blur/input 검증 타이밍, 버튼 disabled 차단
│
├── 6. 비동기 처리와 상태 관리 (Asynchronous Processing & State Management)
│   ├── 🕰️ 역사: 동기식 스레드 블로킹 -> AJAX 혁명 -> Callback Hell -> Promise -> Async/Await -> 단방향 상태 기반 렌더링
│   ├── 💡 이유: 논블로킹 비동기로 화면 프리징 방지, 뷰-모델 불일치 해결을 위한 단방향 데이터 바인딩, 4가지 UI 상태 제어
│   └── 🛠️ 방법: async/await 및 try/catch 예외 처리, fetch API 데이터 획득, state 기반 render() 순환, Loading/Success/Error/Empty 분기
│
└── 7. 버전 관리와 배포 (Version Control & Deployment)
    ├── 🕰️ 역사: 파일 직접 복사본 관리 -> 중앙 VCS (SVN) -> 분산 VCS (Git) -> GitHub push 기반 Jamstack 자동 배포
    ├── 💡 이유: 임의 복원 지점 확보 및 안전한 롤백, 메인 브랜치 오염 방지(협업 브랜치 전략), 포트폴리오 무료 HTTPS 도메인 배포
    └── 🛠️ 방법: git init/add/commit 로컬 관리, git push 원격 동기화, 정적 Pages 상대경로('./') 설계, README 마크다운 문서 작성
```

---

# 📘 대단원 I. 웹의 동작 원리와 개발 환경

웹 개발을 시작하기 전에, "내가 만든 코드가 어떻게 화면에 나타나는가?"를 이해하는 단원입니다. 요리로 비유하면, 요리를 배우기 전에 **주방이 어떻게 돌아가는지, 재료가 어떻게 손님 식탁까지 가는지**를 배우는 단계예요.

### 🗺️ 단원 개요 (Why & How)

* **🕰️ 역사 (History)**: 단순 텍스트 기반의 정적 논문 뷰어로 시작했던 초기 웹(HTML 1.0) 환경에서 CSS와 JS가 결합되면서 정적 자원 연결 구조의 복잡도가 증가하였고, 화면 렌더링 블로킹 현상을 관리하기 위한 적재 순서 제어가 도입되었습니다. 나아가 동적 통신(Ajax)과 단일 페이지 웹앱(SPA)의 등장에 힘입어, `file://` 탐색 경로의 로컬 파일 보안 한계를 해제하고 즉시 갱신 기능을 지원하는 로컬 개발 서버(Live Server) 중심 환경으로 성숙했습니다.
* **💡 왜 공부해야 하는가 (Why)**: 브라우저가 네트워크에서 에셋을 취득해 메모리 객체(DOM/CSSOM)를 만들고 이를 병합한 렌더 트리 상에서 크기와 위치를 정해 픽셀을 칠하는 과정(Layout -> Paint)을 이해해야 하기 때문입니다. 이 렌더링 파이프라인의 병목 원인을 모르면 비효율적인 레이아웃 리플로우(Reflow)와 리페인트(Repaint)를 야기하게 되며, 스크립트 실행 순서 제어 미숙으로 인한 로드 차단과 로컬 보안 제약(CORS)을 해소할 수 없기 때문입니다.
* **🛠️ 어떤 방식으로 구현되는가 (How)**: 레이아웃 정보인 CSS `<link>`는 `<head>` 내에 탑재하여 레이아웃 계산을 미리 진행시키고, 논리 동작 파일인 JS `<script>`에는 `defer` 속성을 걸어 HTML 문서의 해석을 멈추지 않고 DOM 구조가 완성된 뒤 안전하게 구동되도록 관리합니다. 로컬 상판 작업 시에는 Live Server를 기동하여 `127.0.0.1:5500` 등의 로컬 호스트 포트를 개방하여 CORS 제한을 극복하고, 소켓 연결을 연동해 소스 보관 즉시 브라우저를 실시간 갱신합니다.

---

## 🗂️ 중단원 1. 웹 통신과 렌더링 기초

> **핵심 질문**: "주소창에 URL을 치면, 어떻게 화면에 웹페이지가 그려질까?"

우리가 브라우저에 주소를 입력하면, 저 멀리 있는 컴퓨터(서버)에서 파일을 받아와 화면에 그려줍니다. 이 **주고받는 과정(통신)**과 **그리는 과정(렌더링)**을 다룹니다.

---

### 📖 [이론 1] 웹의 동작 원리와 브라우저 렌더링 과정

#### 🍔 비유: 햄버거 가게에 주문하기
- **나(클라이언트)**: 배고픈 손님
- **주소(URL)**: 가게 이름과 메뉴
- **서버(Server)**: 햄버거를 만들어주는 가게 (파일을 보관하고 요청 시 보내주는 컴퓨터)
- **요청(Request)**: "1번 세트 주세요!"
- **응답(Response)**: 가게가 완성된 햄버거를 건네주는 것

> **용어 설명**
> - **클라이언트(Client)**: 요청하는 쪽. 보통 우리가 쓰는 브라우저.
> - **서버(Server)**: 요청을 받아 파일을 돌려주는 컴퓨터.
> - **HTTP**: 클라이언트와 서버가 대화할 때 쓰는 "공통 언어(약속)". (택배 송장 양식이라고 생각하면 편해요)

#### 🖥️ 브라우저 렌더링 과정 (화면을 그리는 순서)

브라우저가 HTML/CSS를 받아서 화면에 그리는 단계입니다.

```
1. HTML 읽기      → DOM 트리 생성 (문서 구조 뼈대)
2. CSS 읽기       → CSSOM 트리 생성 (스타일 정보)
3. DOM + CSSOM   → Render Tree 결합 (실제로 보일 요소)
4. Layout(배치)   → "어디에, 얼마나 크게 놓을까?" 계산
5. Paint(그리기)  → 실제 픽셀로 색칠
```

> **비유**: 집을 짓는 과정과 같아요.
> - DOM = 집의 골조(뼈대)
> - CSSOM = 인테리어 도면(색, 크기)
> - Layout = 가구를 어디에 놓을지 배치
> - Paint = 실제로 페인트칠하고 완성

---

### 📖 [이론 3] Live Server와 로컬 개발 서버의 원리

#### 🤔 왜 필요할까?
HTML 파일을 그냥 더블클릭하면 열리긴 합니다. 주소를 보면 이래요:
```
file:///C:/Users/나/index.html   ← 파일을 직접 여는 방식
```

하지만 실제 웹은 이렇게 동작해요:
```
http://127.0.0.1:5500/index.html  ← 서버를 통해 여는 방식
```

**Live Server**는 내 컴퓨터 안에 **작은 가짜 서버(로컬 서버)**를 띄워줍니다.

> **용어 설명**
> - **로컬(Local)**: "내 컴퓨터 안"이라는 뜻.
> - **localhost / 127.0.0.1**: "내 컴퓨터 자신"을 가리키는 주소.
> - **포트(Port) 5500**: 컴퓨터의 여러 "출입문 번호" 중 하나. (한 건물의 여러 출입구라고 생각하세요)

#### ✨ Live Server의 장점
1. **실제 웹 환경과 동일**: `fetch`로 데이터 불러오기 등 `file://`에선 막히는 기능이 잘 작동.
2. **자동 새로고침(Live Reload)**: 코드를 저장하면 브라우저가 자동으로 새로고침 → 매번 F5 누를 필요 없음!

---

## 🗂️ 중단원 2. 정적 파일 구조

> **핵심 질문**: "HTML에 CSS와 JavaScript를 어떻게 연결하고, 어떤 순서로 불러올까?"

HTML은 뼈대만 있는 문서라서, **꾸미기(CSS)**와 **동작(JS)** 파일을 따로 연결해줘야 합니다. 이때 연결 방법과 **로딩 순서**가 성능에 큰 영향을 줍니다.

> **정적 파일(Static File)**: 서버에서 계산 없이 그대로 전달되는 파일. (HTML, CSS, JS, 이미지 등)

---

### 📖 [이론 2] 정적 파일 연결 구조 (link / script, defer / async)

#### 🔗 CSS 연결: `<link>`
```html
<head>
  <link rel="stylesheet" href="style.css">
</head>
```
> CSS는 보통 `<head>`에 넣어요. (화면을 그리기 전에 스타일을 먼저 알아야 하니까!)

#### ⚙️ JS 연결: `<script>`
```html
<script src="app.js"></script>
```

#### ⚡ 로딩 순서가 중요한 이유

브라우저는 HTML을 위에서 아래로 읽다가 `<script>`를 만나면 **잠깐 멈추고** JS를 다운로드/실행합니다. 이걸 **블로킹(blocking, 가로막힘)**이라고 해요.

이 문제를 해결하는 두 옵션:

| 방식 | 동작 | 비유 |
|------|------|------|
| **일반** `<script>` | HTML 읽기를 멈추고 → JS 다운/실행 → 다시 진행 | 길 가다 전화받으려 멈춤 |
| **`async`** | HTML 읽으면서 JS 다운로드 → **다운되면 즉시 실행(HTML 멈춤)** | 걸으면서 다운받고, 다 되면 멈춰서 처리 |
| **`defer`** | HTML 읽으면서 JS 다운로드 → **HTML 다 읽은 후 실행** | 걸으면서 다운받고, 목적지 도착 후 처리 |

```html
<!-- 추천: HTML 파싱을 안 막고, DOM 완성 후 실행 -->
<script src="app.js" defer></script>
```

#### 💡 실전 팁
- **`defer`**: DOM 요소를 조작하는 대부분의 코드에 적합. **(가장 추천)**
- **`async`**: 순서가 상관없는 독립 스크립트(예: 광고, 통계 분석)에 적합.

> **왜 defer가 안전할까?**
> `defer`는 HTML(DOM)이 다 만들어진 뒤 실행되므로,
> "찾으려는 버튼이 아직 안 만들어졌어요!" 같은 오류를 피할 수 있어요.

---

## ✅ 대단원 I 정리

| 구분 | 배운 것 | 한 줄 요약 |
|------|---------|-----------|
| 이론 1 | 웹 동작 원리 & 렌더링 | 요청→응답 후, DOM+CSSOM으로 화면을 그린다 |
| 이론 2 | 파일 연결 & 순서 | link는 head, script는 defer로! |
| 이론 3 | 로컬 서버 | Live Server로 실제 웹 환경처럼 개발 |

---

다음으로 **대단원 II. 구조적 HTML5(시맨틱 마크업)** 설명을 이어서 진행할까요? 원하시면 "대단원 2 설명해줘"라고 말씀해 주세요! 🚀

# 📘 대단원 II. 구조적 HTML5 (시맨틱 마크업)

대단원 I에서 "웹이 어떻게 동작하는지" 배웠다면, 이제 **실제로 HTML 문서를 잘 짓는 법**을 배웁니다.

> **핵심 개념: 시맨틱(Semantic) = "의미가 담긴"**
> 예전엔 모든 걸 `<div>`(의미 없는 상자)로만 만들었어요. 시맨틱 마크업은 **"이 부분은 머리글", "이건 본문", "이건 메뉴"** 처럼 **의미가 담긴 태그**를 쓰는 거예요.

#### 🏷️ 비유: 이삿짐 상자
- **비시맨틱**: 모든 상자에 그냥 "상자"라고만 적음 → 뭐가 들었는지 열어봐야 앎
- **시맨틱**: "주방용품", "책", "옷" 라벨을 붙임 → 안 열어봐도 내용을 앎

브라우저, 검색엔진, 스크린리더 모두 이 "라벨"을 읽고 문서를 이해합니다.

### 🗺️ 단원 개요 (Why & How)

* **🕰️ 역사 (History)**: 표 작성을 위한 `<table>` 태그를 남용해 레이아웃 뼈대를 세우고 스타일 코드가 마크업에 뒤섞이던 초창기를 지나, 비표준 태그가 마구잡이로 범람하던 브라우저 전쟁을 겪었습니다. 이후 W3C 표준에 의해 구조(HTML)와 스타일(CSS)의 엄격한 분리가 시작되었으며, 마침내 각 문서 요소의 존재 의미와 영역 구분이 가능한 HTML5 시맨틱 태그 및 동적 보조 기술 접근성 규약(WAI-ARIA)이 현대의 공식 규격으로 수립되었습니다.
* **💡 왜 공부해야 하는가 (Why)**: 검색엔진 로봇(SEO)이 사이트의 중심 콘텐츠를 또렷하게 수집하여 검색 결과 노출도를 향상시키고, 스크린 리더 기기 및 키보드를 활용해 웹 서핑을 하는 신체·도구적 한계를 가진 모든 사용자에게 소외 없는 웹 접근성(A11y)을 제공하기 위함입니다. 또한, 무의미한 상자 태그 남발(Div Soup)을 제거해 소스코드의 협업 효율성을 높이고, 클라이언트 데이터를 서버로 정확하게 넘기기 위한 신뢰할 수 있는 사용자 입력 창구(Form)를 견고하게 구현하기 위해서입니다.
* **🛠️ 어떤 방식으로 구현되는가 (How)**: 레이아웃 의미에 부합하게 `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>` 등의 요소를 골라 마크업 구조를 잡고 인라인 스타일 지정을 배제합니다. 사용자가 입력할 데이터의 종류에 알맞게 `<input>`의 `type` 속성을 쪼개고, `<label for="id">`와 `<input id="id">`를 1:1로 매핑해 접근성을 확보합니다. 아울러 해시 기호(`#`)를 이용한 프래그먼트 앵커 링크와 `scroll-behavior: smooth` CSS 효과를 적용하여 페이지 내의 목적지 섹션으로 스르륵 부드럽게 활강 이동하도록 구현합니다.

---

## 🗂️ 중단원 1. 문서 구조화

> **핵심 질문**: "웹페이지의 구조를 어떻게 의미 있게 나눌까? 그리고 페이지 안에서 원하는 위치로 어떻게 이동시킬까?"

---

### 📖 [이론 4] 시맨틱 태그와 문서 구조화

#### 🏠 비유: 집의 구역 나누기
집에 "현관", "거실", "주방", "침실"이 있듯, 웹페이지도 의미 있는 구역으로 나눕니다.

```html
<body>
  <header>   <!-- 머리글: 로고, 사이트 제목 -->
    <nav>    <!-- 내비게이션: 메뉴 -->
      <a href="#about">소개</a>
      <a href="#projects">프로젝트</a>
    </nav>
  </header>

  <main>     <!-- 페이지의 핵심 본문 (딱 1개만!) -->
    <section id="about">   <!-- 주제별 구역 -->
      <h2>소개</h2>
      <article>            <!-- 독립적인 콘텐츠 조각 -->
        <h3>나의 이야기</h3>
        <p>안녕하세요...</p>
      </article>
    </section>

    <aside>  <!-- 곁다리 정보: 사이드바, 광고 -->
      <p>관련 링크</p>
    </aside>
  </main>

  <footer>   <!-- 바닥글: 저작권, 연락처 -->
    <p>© 2025 내 포트폴리오</p>
  </footer>
</body>
```

#### 📋 주요 시맨틱 태그 정리

| 태그 | 의미 | 비유 |
|------|------|------|
| `<header>` | 머리글 (로고, 제목) | 집의 현관/간판 |
| `<nav>` | 내비게이션 (메뉴) | 건물 안내판 |
| `<main>` | 핵심 본문 (1개만!) | 집의 거실 |
| `<section>` | 주제별 구역 | 각 방 |
| `<article>` | 독립적인 콘텐츠 | 신문의 개별 기사 |
| `<aside>` | 곁다리 정보 | 사이드 테이블 |
| `<footer>` | 바닥글 (저작권 등) | 건물 지하/관리실 |

#### ✨ 왜 시맨틱 태그를 쓸까?
1. **검색엔진(SEO) 최적화**: 구글이 문서 구조를 잘 이해 → 검색 순위 ↑
2. **접근성**: 스크린리더가 "여기는 메뉴입니다"라고 안내 가능
3. **협업/유지보수**: 코드만 봐도 구조가 한눈에 보임

> **`<div>`도 여전히 씁니다!** 의미가 딱히 없는 "스타일링용 묶음"에는 `<div>`가 정답이에요. 의미가 있으면 시맨틱 태그, 없으면 `<div>`.

---

### 📖 [이론 6] 앵커 링크와 URL 프래그먼트

#### 🔖 비유: 책의 책갈피
긴 문서에서 "3장으로 바로 이동"하는 책갈피처럼, 페이지 안의 특정 위치로 점프하는 기능이에요.

#### ⚓ 앵커 링크 만드는 법
```html
<!-- 1. 메뉴: 이동할 목적지를 # + id 로 지정 -->
<nav>
  <a href="#projects">프로젝트 보기</a>
</nav>

<!-- 2. 목적지: 같은 id를 가진 요소 -->
<section id="projects">
  <h2>내 프로젝트</h2>
</section>
```
👉 "프로젝트 보기"를 클릭하면 `id="projects"` 위치로 스르륵 이동!

> **URL 프래그먼트(Fragment)란?**
> 주소 끝의 `#projects` 부분을 말해요.
> ```
> https://내사이트.com/index.html#projects
>                                └──────┘ 이게 프래그먼트
> ```
> `#` 뒤의 값은 서버로 전송되지 않고, **브라우저가 해당 위치로 스크롤**하는 데만 사용됩니다.

#### 🎯 부드러운 스크롤 (보너스)
CSS 한 줄로 점프가 아닌 부드러운 이동 효과를 줄 수 있어요.
```css
html {
  scroll-behavior: smooth;   /* 스르륵 이동 */
}
```

---

## 🗂️ 중단원 2. 접근성과 폼

> **핵심 질문**: "눈이 안 보이는 사람도, 마우스 없이도 내 사이트를 쓸 수 있을까? 사용자 입력은 어떻게 받을까?"

---

### 📖 [이론 5] 웹 접근성(Accessibility) 기초

> **접근성(Accessibility, 줄여서 a11y)**: 장애가 있든 없든, **모든 사람이** 웹을 사용할 수 있게 만드는 것.

#### 🦮 비유: 건물의 경사로(휠체어 램프)
계단만 있으면 휠체어 이용자는 못 들어와요. 경사로를 만들면 **모두가** 들어올 수 있죠. 웹 접근성도 똑같습니다.

#### 🔑 핵심 실천법

**1. 이미지에 대체 텍스트(`alt`)**
스크린리더가 이미지를 "소리로 읽어줌".
```html
<img src="cat.jpg" alt="노란 고양이가 창가에 앉아 있는 사진">
```
> `alt`가 없으면? 시각장애인은 "이미지"라는 정보만 듣고 내용을 알 수 없어요.

**2. 라벨(`<label>`)과 입력칸 연결**
```html
<label for="email">이메일</label>
<input id="email" type="email">
```
> `label`을 클릭하면 입력칸이 활성화되고, 스크린리더도 "이메일 입력칸"이라고 안내해요.

**3. 시맨틱 태그 사용** (이론 4와 연결!)
`<button>`을 써야지, `<div onclick>`으로 버튼을 흉내내면 키보드로 조작 불가.

**4. 키보드만으로 사용 가능하게**
마우스 없이 `Tab` 키로 모든 기능에 접근할 수 있어야 해요.

> **ARIA란?** (참고)
> 시맨틱 태그로 부족할 때 `aria-label` 같은 속성으로 "이건 이런 역할이에요"라고 추가 설명하는 도구예요.
> ```html
> <button aria-label="메뉴 닫기">✕</button>
> ```
> (`✕` 기호만으론 의미를 모르니 설명 추가)

---

### 📖 [이론 7] 폼 요소의 구조

> **폼(Form)**: 사용자에게 입력을 받는 양식. (회원가입, 로그인, 문의하기 등)

#### 📝 비유: 관공서 신청서
이름, 주소, 연락처를 적는 종이 신청서를 웹으로 옮긴 것이에요.

#### 🧩 폼의 기본 구조
```html
<form action="/submit" method="post">
  <!-- 텍스트 입력 -->
  <label for="name">이름</label>
  <input id="name" type="text" name="username" required>

  <!-- 이메일 입력 (형식 자동 검사) -->
  <label for="email">이메일</label>
  <input id="email" type="email" name="email">

  <!-- 여러 줄 입력 -->
  <label for="msg">문의 내용</label>
  <textarea id="msg" name="message"></textarea>

  <!-- 선택 목록 -->
  <label for="topic">문의 유형</label>
  <select id="topic" name="topic">
    <option value="bug">버그 신고</option>
    <option value="ask">일반 문의</option>
  </select>

  <!-- 제출 버튼 -->
  <button type="submit">보내기</button>
</form>
```

#### 📋 주요 입력 타입 (`type`)

| type | 용도 | 특징 |
|------|------|------|
| `text` | 일반 텍스트 | 기본형 |
| `email` | 이메일 | `@` 형식 자동 검사 |
| `password` | 비밀번호 | 입력값이 `●●●`로 가려짐 |
| `number` | 숫자 | 숫자만 입력 |
| `checkbox` | 다중 선택 | 여러 개 체크 가능 |
| `radio` | 단일 선택 | 한 개만 선택 |

#### ⚙️ 유용한 속성
- **`required`**: 필수 입력 (안 채우면 제출 안 됨)
- **`placeholder`**: 입력칸에 흐릿하게 뜨는 안내 문구
- **`name`**: 서버로 데이터를 보낼 때의 "이름표"

```html
<input type="text" name="username"
       placeholder="이름을 입력하세요" required>
```

> **`for`와 `id`는 세트!** (접근성 핵심)
> `<label for="name">` ↔ `<input id="name">` 처럼 값을 똑같이 맞춰야 서로 연결돼요.

---

## ✅ 대단원 II 정리

| 구분 | 배운 것 | 한 줄 요약 |
|------|---------|-----------|
| 이론 4 | 시맨틱 태그 | `<div>` 대신 의미 있는 태그로 구조화 |
| 이론 6 | 앵커 링크 | `href="#id"`로 페이지 내 이동 |
| 이론 5 | 웹 접근성 | `alt`, `label`로 모두가 쓸 수 있게 |
| 이론 7 | 폼 요소 | `label`+`input`, `type`으로 입력 받기 |

> 💡 **연결 포인트**: 시맨틱 태그(4)·라벨(7)은 모두 **접근성(5)**을 좋게 만드는 도구예요. "의미를 담아 마크업하기"가 이 단원 전체의 열쇠입니다! 🔑

---

다음은 **대단원 III. CSS 레이아웃과 반응형 디자인**입니다. 이어서 설명할까요? 🎨

# 대단원 III. CSS 레이아웃과 반응형 디자인

CSS로 화면을 어떻게 **배치(레이아웃)** 하고, 어떤 기기에서 봐도 예쁘게 나오도록 **반응형**으로 만드는지를 배우는 단원입니다. 웹의 "옷 입히기"라고 생각하면 됩니다.

### 🗺️ 단원 개요 (Why & How)

* **🕰️ 역사 (History)**: `float` 정렬 해킹(Clearfix)과 절대 좌표 설정에 의존하여 유동적 대응이 어렵던 레이아웃 꼼수 시절에서, 스마트폰 보급에 따른 반응형 웹 디자인(RWD) 패러다임이 시작되었습니다. 이후 1차원 배치의 Flexbox와 2차원 평면 배치의 Grid가 웹 표준으로 정착하였으며, CSS 변수(Custom Property) 지원이 공식화됨으로써 단 한 곳에서 전체 스타일 변조가 가능한 동적 디자인 시스템 구축이 실현되었습니다.
* **💡 왜 공부해야 하는가 (Why)**: 해상도가 다른 스마트폰, 태블릿, 모니터에서 깨짐 없는 화면 배치(Responsive)를 달성하고, 컬러 토큰(색상 코드)을 변수화하여 다크모드 등 대규모 테마 스타일 전환에 우아하게 대응하기 위함입니다. 더불어 그림자(`box-shadow`) 입체도와 부드러운 전이(`transition`) 효과를 더해 사용자에게 시각적 계층 구조(Elevation) 및 마이크로 스무스 피드백을 전달하기 위해서입니다.
* **🛠️ 어떤 방식으로 구현되는가 (How)**: 단방향 메뉴바 정렬에는 Flexbox를 쓰고 복합 격자판 구성에는 Grid의 fr(남은 공간 비율) 단위와 `repeat(auto-fit, minmax(...))` 속성을 활용합니다. 뷰포트 메타태그와 반응형 상대 단위(`rem`, `vw`, `vh`)를 적용하고 `@media (min-width: 768px)`와 같은 모바일 퍼스트 전략 분기를 지정합니다. `:root`에 정의한 변수들을 `[data-theme="dark"]` 속성선택자로 덮어쓰고, `transition: all 0.3s`와 `box-shadow`를 추가해 요소 상호작용 시 반응 효과를 냅니다.

---

## 중단원 1. CSS 변수와 테마 시스템

> **비유**: 요리할 때 소금을 매번 "3g"이라고 적기보다, "기본간=3g"이라고 한 곳에 정해두고 여기저기서 "기본간"을 갖다 쓰면, 나중에 간을 바꿀 때 한 군데만 고치면 됩니다. CSS 변수가 바로 이 "기본간" 역할을 합니다.

### [이론 8] CSS 커스텀 속성(변수)

**커스텀 속성(Custom Property)** = 값을 저장해두고 재사용하는 CSS의 "변수"입니다.

- `--` 로 시작하는 이름으로 값을 정의합니다.
- `var()` 함수로 그 값을 꺼내 씁니다.
- 보통 `:root`(문서 최상위, HTML 전체를 뜻함)에 정의해서 어디서든 쓸 수 있게 합니다.

```css
:root {
  --main-color: #3498db;  /* 변수 정의 */
  --gap: 16px;
}

.button {
  background: var(--main-color);  /* 변수 사용 */
  padding: var(--gap);
}
```

**장점**: 색상을 바꿔야 할 때 `--main-color` 한 줄만 고치면 이걸 쓰는 모든 곳이 한꺼번에 바뀝니다.

### [이론 9] 속성 선택자를 활용한 테마 전환

**속성 선택자** = HTML 요소가 특정 속성을 가졌는지 보고 스타일을 적용하는 방법입니다. 이걸 이용하면 **다크모드/라이트모드** 같은 테마 전환을 쉽게 만들 수 있습니다.

> **비유**: 옷장에 "여름옷" 라벨과 "겨울옷" 라벨을 붙여두고, 날씨에 따라 라벨만 바꿔 부르면 통째로 옷 세트가 바뀌는 것과 같습니다.

```css
/* 기본(라이트) 테마 */
:root {
  --bg: white;
  --text: black;
}

/* body에 data-theme="dark"가 붙으면 변수 값을 덮어씀 */
[data-theme="dark"] {
  --bg: #222;
  --text: white;
}

body {
  background: var(--bg);
  color: var(--text);
}
```

```html
<body data-theme="dark"> ... </body>
```

`data-theme` 값만 바꾸면 전체 색이 다크/라이트로 전환됩니다.

---

## 중단원 2. 레이아웃 시스템

> 요소들을 화면에 어떻게 **줄 세우고 배치**할지 다룹니다. 현대 CSS의 핵심 두 도구가 **Flexbox**와 **Grid**입니다.

### [이론 10] Flexbox 레이아웃

**Flexbox(플렉스박스)** = 요소들을 **한 방향(가로 또는 세로)**으로 정렬하는 도구입니다.

> **비유**: 책장에 책을 한 줄로 꽂는 것. 왼쪽 정렬, 가운데 정렬, 간격 벌리기 등을 쉽게 할 수 있습니다.

- `display: flex`를 부모에 주면 그 자식들이 flex 아이템이 됩니다.
- `justify-content`: **주축(가로 기본)** 방향 정렬
- `align-items`: **교차축(세로 기본)** 방향 정렬

```css
.container {
  display: flex;
  justify-content: center;  /* 가로 가운데 정렬 */
  align-items: center;      /* 세로 가운데 정렬 */
  gap: 10px;                /* 아이템 사이 간격 */
}
```

### [이론 11] CSS Grid 레이아웃

**Grid(그리드)** = 요소들을 **행과 열(2차원 격자)**로 배치하는 도구입니다.

> **비유**: 엑셀 표나 바둑판처럼 칸을 나눠놓고 그 안에 내용을 채우는 방식.

- `grid-template-columns`: 열의 개수와 크기 지정
- `fr` 단위 = 남은 공간을 비율로 나누는 단위 (fraction)

```css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3개의 동일 너비 열 */
  gap: 20px;
}
```

### [이론 12] Flexbox vs Grid 선택 기준

| 상황 | 추천 |
|------|------|
| **한 방향**(가로 줄, 세로 줄) 배치 | Flexbox |
| **행+열 둘 다** 통제하는 격자 배치 | Grid |
| 메뉴바, 버튼 정렬 | Flexbox |
| 카드 갤러리, 페이지 전체 레이아웃 | Grid |

**핵심**: "1차원이면 Flex, 2차원이면 Grid" 라고 기억하면 됩니다. (둘을 섞어 써도 됩니다. 예: Grid로 큰 틀을 잡고, 각 칸 안은 Flex로 정렬)

---

## 중단원 3. 반응형 디자인

> **반응형(Responsive)** = 화면 크기(PC, 태블릿, 스마트폰)에 따라 레이아웃이 알맞게 **적응**하는 것입니다.

### [이론 13] 미디어 쿼리와 브레이크포인트

**미디어 쿼리(Media Query)** = "화면이 이 조건일 때만 이 스타일을 적용해줘"라고 조건을 거는 문법입니다.
**브레이크포인트(Breakpoint)** = 레이아웃이 바뀌는 기준 화면 너비(예: 768px).

```css
/* 화면 너비가 768px 이하일 때만 적용 */
@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;  /* 열을 1개로 (모바일) */
  }
}
```

### [이론 14] 모바일 퍼스트 설계 전략

**모바일 퍼스트(Mobile First)** = 작은 화면(모바일)을 기본으로 먼저 디자인하고, 화면이 커질 때 스타일을 추가하는 방식입니다.

> **비유**: 작은 도시락을 먼저 잘 싸고, 사람이 늘면 반찬을 추가하는 방식. 반대로 큰 상을 먼저 차리고 줄이는 것보다 깔끔합니다.

```css
/* 기본 = 모바일 */
.container { grid-template-columns: 1fr; }

/* 화면이 커지면 추가 (min-width 사용) */
@media (min-width: 768px) {
  .container { grid-template-columns: 1fr 1fr; }
}
```

- 모바일 퍼스트는 `min-width`(이 크기 **이상**)를 주로 사용합니다.

### [이론 15] 뷰포트와 반응형 단위

**뷰포트(Viewport)** = 브라우저에서 실제로 웹페이지가 보이는 영역.

모바일 대응의 시작은 HTML에 이 태그를 넣는 것입니다:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
→ "화면을 기기 너비에 맞춰라"는 뜻. 이게 없으면 모바일에서 PC 화면이 축소되어 보입니다.

**반응형 단위** (화면 크기에 따라 변하는 단위):
- `%` : 부모 요소 기준 비율
- `vw` / `vh` : 뷰포트 너비/높이의 1% (예: `50vw` = 화면 너비의 절반)
- `rem` : 최상위 글자 크기 기준 (확대/축소에 유연)

---

## 중단원 4. 시각 효과

> 사용자가 보기 좋고 반응이 느껴지도록 **움직임과 입체감**을 주는 방법입니다.

### [이론 16] CSS Transition과 hover 상태

**Transition(트랜지션)** = 스타일이 바뀔 때 **부드럽게 변하도록** 하는 효과입니다.
**hover** = 마우스를 요소 위에 올렸을 때의 상태.

> **비유**: 스위치를 켜면 형광등이 확 켜지지 않고 스르륵 밝아지는 조명 같은 느낌.

```css
.button {
  background: blue;
  transition: background 0.3s;  /* 0.3초에 걸쳐 부드럽게 변화 */
}

.button:hover {
  background: red;  /* 마우스 올리면 빨강으로 서서히 변함 */
}
```

### [이론 17] box-shadow와 시각적 계층

**box-shadow** = 요소에 그림자를 넣어 **입체감/떠 있는 느낌**을 주는 속성입니다.
**시각적 계층(Visual Hierarchy)** = 그림자로 "이 요소가 더 위에 떠 있다"는 깊이감을 표현해 중요도를 나타내는 것.

```css
.card {
  /* x축, y축, 흐림정도, 색상 */
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}
```

- 그림자가 클수록 "더 높이 떠 있는" 느낌 → 사용자에게 중요/강조 요소로 인식됩니다.

---

다음으로 **대단원 IV. JavaScript 핵심(DOM & 이벤트)** 설명을 이어서 드릴까요? 원하시면 바로 진행하겠습니다! 🙂

# 대단원 IV. JavaScript 핵심 (DOM & 이벤트)

> **한 줄 요약**: HTML/CSS로 만든 "정적인 집"에 **전기와 스위치를 설치**하는 단계입니다. JavaScript는 사용자의 행동(클릭, 입력)에 반응해 화면을 바꾸는 언어입니다.

분량이 많아서 이번 답변에서는 **대단원 IV를 상세히** 다루고, 원하시면 이어서 V~VII을 설명드릴게요.

### 🗺️ 단원 개요 (Why & How)

* **🕰️ 역사 (History)**: 폼 검증 목적의 간이 스크립트에 그치며 넷스케이프와 MS 간 브라우저 파편화를 낳았던 과거에서 W3C DOM Level 표준으로 제어 규격이 통일되었습니다. 이후 2015년 ES6 표준의 대격변을 통해 변수 스코프의 모호함(`var`)을 블록 단위로 억제하고, 함수형 배열 가공 및 화살표 함수 구문, 유동적 템플릿 보간 등 모던 프로그래밍 언어의 면모를 완벽히 융합시켰습니다.
* **💡 왜 공부해야 하는가 (Why)**: 정적인 마크업 문서를 실시간 조작 가능한 메모리 구조(DOM)로 제어하고, 가변성으로 인한 예기치 못한 버그를 방지하기 위해 불변 데이터 관리 및 렉시컬 context 바인딩을 준수하기 위함입니다. 또한 수백 개 노드에 리스너를 매어 발생하는 메모리 누수를 피하고, 브라우저의 이벤트 전파(이벤트 버블링) 현상을 이해하여 하나의 리스너로 전체와 미래의 요소까지 포괄하는 효율적인 '이벤트 위임' 구조를 달성하기 위해서입니다.
* **🛠️ 어떤 방식으로 구현되는가 (How)**: 호이스팅 안전성을 지닌 `const`와 `let`을 사용하여 스코프를 제한하고 화살표 함수, 구조분해 할당, 템플릿 리터럴로 데이터를 캡슐화한 뒤, 배열 고차 메서드(`map`, `filter`)를 활용해 원본 훼손 없이 가공합니다. `document.querySelector` 노드 선택과 `classList` 스티커 스위치를 결합해 스타일링의 결합도를 낮추고, 부모 컨테이너에 단 하나의 `addEventListener`를 걸고 `e.target.closest`를 매칭하여 동적으로 생성된 요소들의 행동까지 위임 처리합니다.

---

## 중단원 1. 언어 기초

> JavaScript라는 "도구"를 제대로 쓰기 위한 문법 기초입니다. 특히 ES6(2015년 개정판) 이후의 현대적 문법을 다룹니다.

### [이론 24] var vs let/const (스코프, 호이스팅)

**🏠 비유**: 변수 선언은 "물건 보관함"을 만드는 것입니다.
- `var` = **낡은 공용 사물함**: 누구나 열 수 있고, 위치도 애매함 (문제 많음)
- `let` = **개인 사물함**: 내용물 교체 가능
- `const` = **잠금 금고**: 한 번 넣으면 교체 불가

**핵심 차이 1 — 스코프(Scope, 변수가 살아있는 범위)**

```javascript
if (true) {
  var a = 1;   // 함수 스코프 → if 블록 밖에서도 접근 가능 😱
  let b = 2;   // 블록 스코프 → { } 안에서만 유효 ✅
}
console.log(a); // 1 (밖으로 새어나감!)
console.log(b); // ReferenceError (안전하게 차단됨)
```

**핵심 차이 2 — 호이스팅(Hoisting, 선언 끌어올림)**

호이스팅이란 자바스크립트 엔진이 코드 실행 전에 변수 선언을 미리 파악하는 동작입니다.

```javascript
console.log(x); // undefined (에러가 안 남 → 버그 찾기 어려움)
var x = 5;

console.log(y); // ReferenceError (즉시 에러 → 실수를 빨리 발견)
let y = 5;
```

**실무 규칙**: 기본은 `const`, 재할당이 필요할 때만 `let`, `var`는 사용 금지.

---

### [이론 31] 화살표 함수 (Arrow Function)

**✂️ 비유**: 기존 함수가 "정장 차림의 격식체"라면, 화살표 함수는 **"간결한 문자 메시지"**입니다.

```javascript
// 기존 방식
function add(a, b) {
  return a + b;
}

// 화살표 함수
const add = (a, b) => a + b;  // 한 줄이면 return 생략 가능

// 매개변수가 하나면 괄호도 생략 가능
const double = n => n * 2;
```

**주의점**: 화살표 함수는 자신만의 `this`(자기 자신을 가리키는 키워드)를 갖지 않고, 바깥 문맥의 `this`를 그대로 사용합니다. 콜백 함수에서 특히 유용합니다.

---

### [이론 32] 템플릿 리터럴 (Template Literal)

**📝 비유**: 기존 문자열 결합이 "종이를 가위로 잘라 풀로 붙이는 것"이라면, 템플릿 리터럴은 **"빈칸 채우기 양식"**입니다.

```javascript
const name = "철수";
const age = 25;

// 기존 방식 (+ 로 이어붙임 → 실수하기 쉬움)
const old = "이름: " + name + ", 나이: " + age + "세";

// 템플릿 리터럴 (백틱 ` 사용, ${} 안에 변수/식 삽입)
const modern = `이름: ${name}, 나이: ${age}세`;

// 여러 줄 문자열도 그대로 가능 → HTML 생성에 최적!
const card = `
  <div class="card">
    <h2>${name}</h2>
    <p>${age}세</p>
  </div>
`;
```

포트폴리오 과제에서 **API 데이터로 HTML을 만들어 화면에 뿌릴 때** 필수 문법입니다.

---

### [이론 33] 구조분해 할당 (Destructuring)

**📦 비유**: 택배 상자를 통째로 받는 게 아니라, **상자를 열어 필요한 물건만 꺼내 각자 이름표를 붙이는 것**입니다.

```javascript
// 객체 구조분해
const user = { name: "철수", age: 25, city: "서울" };
const { name, age } = user;  // 필요한 것만 꺼냄
console.log(name); // "철수"

// 배열 구조분해
const [first, second] = ["사과", "바나나", "포도"];
console.log(first); // "사과"

// 함수 매개변수에서도 사용 (API 응답 처리에 자주 등장)
function greet({ name, age }) {
  console.log(`${name}님(${age}세) 환영합니다`);
}
greet(user);
```

---

### [이론 34] 배열 고차 메서드 (map/filter/forEach)

**🏭 비유**: 배열을 "컨베이어 벨트 위의 상품들"이라고 생각하세요.
- `forEach` = **검수원**: 하나씩 보면서 작업만 함 (반환값 없음)
- `map` = **가공 기계**: 각 상품을 변형해 **새 컨베이어 벨트**로 출력
- `filter` = **품질 검사기**: 조건에 맞는 상품만 통과시킴

```javascript
const prices = [1000, 2000, 3000];

// forEach: 각 요소로 뭔가 실행만 (예: 화면에 출력)
prices.forEach(p => console.log(p));

// map: 변환한 새 배열 반환 (원본은 그대로!)
const withTax = prices.map(p => p * 1.1);
// → [1100, 2200, 3300]

// filter: 조건 통과한 것만 모은 새 배열
const expensive = prices.filter(p => p >= 2000);
// → [2000, 3000]

// 실전: API로 받은 데이터 배열 → HTML 문자열로 변환
const repos = [{ name: "blog" }, { name: "todo-app" }];
const html = repos.map(r => `<li>${r.name}</li>`).join("");
```

---

## 중단원 2. DOM 조작

> DOM(Document Object Model)이란 브라우저가 HTML 문서를 **JavaScript가 만질 수 있는 객체 형태**로 변환한 것입니다. 이걸 조작해야 화면이 동적으로 바뀝니다.

### [이론 18] DOM 트리 구조의 이해

**🌳 비유**: DOM은 **가계도(족보)**입니다. `<html>`이 시조이고, `<body>`가 자식, 그 아래 `<div>`, `<p>` 등이 후손입니다.

```html
<body>
  <div>
    <h1>제목</h1>
    <p>내용</p>
  </div>
</body>
```

위 HTML은 브라우저 안에서 이런 트리가 됩니다:

```
body (부모)
 └─ div (자식)
     ├─ h1 (div의 자식, 서로는 형제)
     └─ p
```

- **부모(parent)** / **자식(child)** / **형제(sibling)** 관계로 표현
- 태그 하나하나가 **노드(node, 트리의 마디)**라는 객체가 됨
- JavaScript는 이 트리를 타고 다니며 요소를 찾고, 바꾸고, 추가/삭제함

**중요한 이유**: 뒤에 나올 "이벤트 버블링"(이론 23)도 이 트리 구조 위에서 동작합니다.

---

### [이론 19] DOM 선택과 조작 API

**🔍 비유**: 거대한 도서관(DOM)에서 **원하는 책을 찾고(선택) → 내용을 수정하는(조작)** 사서의 작업입니다.

**1단계: 선택 (찾기)**

```javascript
// CSS 선택자 문법 그대로 사용 → 가장 많이 씀
const title = document.querySelector("#main-title");   // 첫 번째 하나만
const items = document.querySelectorAll(".list-item"); // 조건 맞는 전부
```

**2단계: 조작 (바꾸기)**

```javascript
// 텍스트 변경
title.textContent = "새로운 제목";

// HTML 통째로 삽입 (템플릿 리터럴과 환상의 조합)
container.innerHTML = `<p>동적으로 생성된 내용</p>`;

// 스타일 변경
title.style.color = "tomato";

// 요소 새로 만들어 추가
const li = document.createElement("li");
li.textContent = "새 항목";
list.appendChild(li);

// 속성 읽기/쓰기
img.setAttribute("src", "photo.jpg");
```

---

### [이론 20] classList API

**🏷️ 비유**: 요소에 붙은 **이름표(클래스) 모음을 관리하는 스티커북**입니다. 스티커를 붙이고(add), 떼고(remove), 붙었으면 떼고 없으면 붙이는(toggle) 작업이 가능합니다.

```javascript
const box = document.querySelector(".box");

box.classList.add("active");      // 클래스 추가
box.classList.remove("hidden");   // 클래스 제거
box.classList.toggle("dark");     // 있으면 제거, 없으면 추가 (스위치!)
box.classList.contains("active"); // 있는지 확인 → true/false
```

**왜 중요한가?**: 스타일은 CSS에 정의해두고, JS는 **클래스만 켜고 끄는** 것이 모범 패턴입니다. (스타일과 로직의 분리)

```css
/* CSS: 디자인은 여기서 */
.dark-mode { background: #222; color: #fff; }
```

```javascript
// JS: 클래스 토글만 → 다크모드 구현 완성
button.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
```

죄송합니다! 지적해주신 대로 **중단원 3. 이벤트 시스템**이 빠졌네요. 이어서 설명드릴게요. (대단원 IV까지만 다룹니다.)

---

## 중단원 3. 이벤트 시스템

> 이벤트(Event)란 클릭, 입력, 스크롤 등 **브라우저에서 일어나는 모든 "사건"**입니다. 앞서 배운 DOM 조작이 "무엇을 바꿀지"라면, 이벤트 시스템은 **"언제 바꿀지"**를 결정합니다. 이 둘이 합쳐져야 진짜 인터랙티브한 웹이 됩니다.

---

### [이론 21] 이벤트 리스너와 이벤트 객체

**🔔 비유**: 이벤트 리스너(Event Listener)는 **"초인종 앞에 대기하는 집사"**입니다.
- 초인종(이벤트)이 울리면 → 집사(리스너)가 미리 지시받은 일(콜백 함수)을 수행합니다.
- 집사는 방문 기록부(이벤트 객체)도 함께 받습니다: "누가, 언제, 어디를 눌렀는지"

**기본 문법**

```javascript
const button = document.querySelector("#my-btn");

// 요소.addEventListener("이벤트종류", 실행할함수)
button.addEventListener("click", () => {
  console.log("버튼이 클릭됨!");
});
```

**이벤트 객체 (event object)**

이벤트가 발생하면 브라우저가 **사건 보고서**를 자동으로 만들어 함수의 첫 번째 인자로 전달합니다. 관례상 `e` 또는 `event`로 받습니다.

```javascript
button.addEventListener("click", (e) => {
  console.log(e.target);        // 실제 클릭된 요소 (가장 많이 씀!)
  console.log(e.type);          // "click" (이벤트 종류)
  console.log(e.clientX, e.clientY); // 클릭한 화면 좌표
});
```

**자주 쓰는 메서드**

```javascript
form.addEventListener("submit", (e) => {
  e.preventDefault(); // 브라우저 기본 동작(폼 전송 후 새로고침) 차단
  // → 새로고침 없이 JS로 직접 처리할 때 필수!
});
```

---

### [이론 22] 주요 이벤트 유형 (click / submit / scroll / input)

**🎛️ 비유**: 집사가 반응할 수 있는 **초인종의 종류**가 여러 가지인 셈입니다. 현관 벨, 전화 벨, 알람… 각각 다른 상황에 울립니다.

| 이벤트 | 발생 시점 | 주요 용도 |
|--------|----------|----------|
| `click` | 요소를 클릭했을 때 | 버튼, 메뉴, 다크모드 토글 |
| `submit` | 폼이 제출될 때 (**폼에서 발생**) | 검색, 로그인, 유효성 검사 |
| `input` | 입력값이 **바뀔 때마다 실시간** | 실시간 검색, 글자 수 카운터 |
| `scroll` | 페이지/요소가 스크롤될 때 | 상단 이동 버튼, 스크롤 애니메이션 |

**예시 코드**

```javascript
// click: 가장 기본
btn.addEventListener("click", () => menu.classList.toggle("open"));

// submit: 버튼이 아니라 "폼"에 걸어야 함 (Enter 키도 잡힘!)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const keyword = input.value;
  console.log(`검색어: ${keyword}`);
});

// input: 타이핑할 때마다 실행
input.addEventListener("input", (e) => {
  counter.textContent = `${e.target.value.length}자 입력됨`;
});

// scroll: window(창 전체)에 거는 경우가 많음
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.classList.add("show"); // 300px 이상 내려가면 버튼 표시
  } else {
    topBtn.classList.remove("show");
  }
});
```

**⚠️ 주의**: `scroll`과 `input`은 매우 자주 발생하므로, 안에서 무거운 작업을 하면 성능이 나빠질 수 있습니다.

---

### [이론 23] 이벤트 버블링과 위임

**🫧 비유 1 — 버블링(Bubbling)**: 물속에서 **거품이 아래에서 위로 올라오는 것**과 같습니다. 자식 요소에서 발생한 이벤트가 부모 → 조상 → `document`까지 **가계도(DOM 트리)를 타고 위로 전파**됩니다.

```html
<div id="parent">
  <button id="child">클릭!</button>
</div>
```

```javascript
child.addEventListener("click", () => console.log("자식 클릭"));
parent.addEventListener("click", () => console.log("부모도 클릭됨"));

// 버튼 클릭 시 출력:
// "자식 클릭"
// "부모도 클릭됨"  ← 이벤트가 위로 올라왔기 때문!
```

> [이론 18]에서 배운 **DOM 트리 구조**가 여기서 중요해집니다. 이벤트는 이 트리를 타고 올라갑니다.

**👨‍💼 비유 2 — 위임(Delegation)**: 100개 매장마다 직원(리스너)을 한 명씩 두는 대신, **본사 매니저 한 명**을 두고 "어느 매장에서 벨이 울렸는지"(`e.target`)만 확인하는 전략입니다.

**나쁜 방식 vs 좋은 방식**

```javascript
// ❌ 나쁨: 항목 100개면 리스너 100개 (메모리 낭비)
// 게다가 나중에 추가된 항목에는 리스너가 없음!
document.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", handleClick);
});

// ✅ 좋음: 부모 하나에만 리스너 → 버블링으로 다 잡힘
list.addEventListener("click", (e) => {
  // e.target = 실제 클릭된 요소 확인
  if (e.target.matches("li")) {
    console.log(`${e.target.textContent} 클릭됨`);
  }
});
```

**위임의 결정적 장점**: JS로 **나중에 동적으로 추가한 요소**에도 자동으로 작동합니다. 포트폴리오 과제에서 API 데이터로 목록을 생성할 때(대단원 VI), 위임 패턴이 필수입니다.

```javascript
// 동적으로 li 추가 → 별도 리스너 등록 없이도 클릭 처리됨!
list.innerHTML += `<li>새로 추가된 항목</li>`;
```

---

## 📌 대단원 IV 전체 흐름 정리

```
언어 기초 (도구 익히기)
   ↓
DOM 조작 (무엇을 바꿀지)
   ↓
이벤트 시스템 (언제 바꿀지)
   ↓
= "클릭하면 → 요소를 찾아 → 클래스를 토글한다" 같은 인터랙션 완성!
```

여기까지가 대단원 IV입니다. 이해 안 되는 부분이 있으면 질문해주시고, 준비되면 **대단원 V (브라우저 API와 인터랙션)** 설명을 요청해주세요! 😊

# 📗 대단원 V. 브라우저 API와 인터랙션

이 단원은 **브라우저가 제공하는 다양한 API를 활용해 사용자와 상호작용하는 웹페이지를 만드는 방법**을 배우는 단원이에요. 스크롤에 반응하는 애니메이션, 새로고침해도 유지되는 다크모드 설정, 사용자 친화적인 폼 검증 등 실제 포트폴리오 사이트의 "살아있는 느낌"을 만드는 핵심 기술들입니다! 💪

### 🗺️ 단원 개요 (Why & How)

* **🕰️ 역사 (History)**: 페이지 전환 시마다 화면 전체를 새로 그리거나, 스크롤 연산 시 매 픽셀마다 연산이 돌아가 브라우저 메인 스레드를 정지(Freezing)시키던 비효율적 환경에서, 비동기로 뷰포트 노출 여부를 알아서 관찰하는 Intersection Observer API가 정착되었습니다. 데이터 보존 영역 역시 보안 취약성과 4KB 용량 한계를 지닌 HTTP 쿠키에서 5MB 이상의 대용량 반영구 저장이 가능한 Web Storage(localStorage)로 발전했으며, 양식 제출 시에는 서버 전송 전에 브라우저 단에서 즉각 검증하고 스크린 리더 접근성과 연동하는 폼 UX의 정교화로 도약했습니다.
* **💡 왜 공부해야 하는가 (Why)**: 비용이 큰 스크롤 감지 연산을 대체해 웹 성능을 보장하면서도 섹션 등장 애니메이션이나 무한 스크롤 같은 모던 웹 인터랙션을 유려하게 구현하고, 사용자가 다크모드 설정이나 양식 작성 중 상태를 유지(Persistence)하여 새로고침 시에도 사용자 맥락을 끊지 않는 안정적인 경험을 제공하기 위함입니다. 또한 폼 제출 시 비효율적인 서버 왕복 없이 브라우저에서 선제 검증하고, 스피너 및 에러 메시지 제시, 중복 클릭 잠금을 유기적으로 수행하여 완성도 높은 상호작용 신뢰도를 달성하기 위해서입니다.
* **🛠️ 어떤 방식으로 구현되는가 (How)**: `window.scrollY`와 `scrollIntoView` 메서드를 통해 화면 이동을 미세 통제하고, `Intersection Observer` 인스턴스를 활용해 특정 요소가 뷰포트에 감입될 때 화면 노출 클래스(`.show`)를 부여하여 애니메이션을 촉발합니다. 사용자 설정 데이터(예: 다크모드 테마)는 `localStorage.setItem`을 통해 직렬화된 문자열로 영구 저장하고 로딩 시 즉각 복구하며, HTML 요소에는 `data-*` 속성을 부여해 데이터셋(`dataset`)을 바인딩합니다. 폼 작성 시 `blur` 이벤트로 포커스를 잃는 순간 1차 유효성 판별을 돌려 `aria-invalid` 상태 및 `role="alert"` 에러 메시지를 제공하며, 전송 중에는 버튼을 `disabled = true`로 차단 관리합니다.

---

## 🔹 중단원 1. 스크롤 인터랙션

> 사용자의 스크롤 위치를 감지하고, 특정 요소가 화면에 나타나는 순간을 포착해서 부드러운 인터랙션(스크롤 이동, 등장 애니메이션 등)을 구현하는 방법을 다룹니다.

---

### [이론 25] 스크롤 좌표와 이동 API

**📌 핵심 개념**

브라우저는 현재 스크롤 위치를 알려주는 속성과, 원하는 위치로 스크롤을 이동시키는 메서드를 제공해요.

**1️⃣ 스크롤 위치 읽기**

```js
// 현재 세로 스크롤 위치 (페이지 맨 위에서 얼마나 내려왔는지, px 단위)
console.log(window.scrollY);

// 가로 스크롤 위치
console.log(window.scrollX);
```

**2️⃣ 스크롤 이동시키기**

```js
// 특정 좌표로 이동 (부드럽게!)
window.scrollTo({
  top: 0,           // 맨 위로
  behavior: 'smooth' // 'smooth': 부드럽게 / 'auto': 즉시
});

// 특정 요소 위치로 이동
document.querySelector('#about').scrollIntoView({
  behavior: 'smooth'
});
```

**3️⃣ 실전 예시: "맨 위로" 버튼**

```js
const topBtn = document.querySelector('#top-btn');

// 300px 이상 스크롤하면 버튼 보이기
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    topBtn.classList.add('visible');  // CSS로 표시
  } else {
    topBtn.classList.remove('visible');
  }
});

// 클릭하면 맨 위로 부드럽게 이동
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
```

⚠️ **주의점**: `scroll` 이벤트는 스크롤할 때마다 초당 수십 번씩 발생해요. 무거운 작업을 넣으면 페이지가 버벅거릴 수 있어요. → 그래서 등장한 것이 다음 이론의 **Intersection Observer**입니다!

---

### [이론 26] Intersection Observer API

**📌 핵심 개념**

"어떤 요소가 화면(뷰포트)에 보이기 시작했는가?"를 **브라우저가 알아서 감시해주는** API예요. scroll 이벤트로 매번 위치를 계산하는 것보다 훨씬 **성능이 좋습니다.**

**1️⃣ 기본 사용법**

```js
// 1. 관찰자(Observer) 생성
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // entry.isIntersecting: 화면에 보이면 true
    if (entry.isIntersecting) {
      entry.target.classList.add('show'); // 등장 애니메이션 클래스 추가
    }
  });
}, {
  threshold: 0.3  // 요소가 30% 보였을 때 실행
});

// 2. 관찰할 요소 등록
document.querySelectorAll('.fade-in').forEach((el) => {
  observer.observe(el);
});
```

**2️⃣ 옵션 설명**

| 옵션 | 의미 |
|------|------|
| `threshold` | 요소가 몇 % 보일 때 콜백 실행할지 (0~1) |
| `root` | 기준이 되는 스크롤 영역 (기본값: 뷰포트) |
| `rootMargin` | 기준 영역을 확장/축소 (미리 감지하고 싶을 때) |

**3️⃣ 함께 쓰는 CSS**

```css
.fade-in {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}
.fade-in.show {
  opacity: 1;
  transform: translateY(0);
}
```

💡 **활용 예**: 스크롤 시 섹션 등장 애니메이션, 이미지 지연 로딩(lazy loading), 현재 보고 있는 섹션에 맞춰 내비게이션 하이라이트하기 — 포트폴리오 사이트의 단골 기능이죠!

---

## 🔹 중단원 2. 상태 유지 (Persistence)

> 새로고침하거나 브라우저를 껐다 켜도 사용자의 설정(다크모드 등)이 유지되도록 데이터를 저장하는 방법과, HTML에 데이터를 담아두는 방법을 다룹니다.

---

### [이론 27] localStorage와 웹 스토리지

**📌 핵심 개념**

`localStorage`는 브라우저에 **키-값(key-value) 쌍으로 데이터를 영구 저장**하는 공간이에요. 새로고침은 물론, 브라우저를 껐다 켜도 데이터가 남아있습니다.

**1️⃣ 기본 사용법 (CRUD)**

```js
// 저장 (Create/Update)
localStorage.setItem('theme', 'dark');

// 읽기 (Read) — 없으면 null 반환
const theme = localStorage.getItem('theme');

// 삭제 (Delete)
localStorage.removeItem('theme');

// 전체 삭제
localStorage.clear();
```

**2️⃣ 주의: 문자열만 저장 가능!**

객체나 배열을 저장하려면 **JSON 변환**이 필요해요.

```js
const user = { name: '민수', level: 3 };

// 저장: 객체 → 문자열
localStorage.setItem('user', JSON.stringify(user));

// 읽기: 문자열 → 객체
const saved = JSON.parse(localStorage.getItem('user'));
console.log(saved.name); // '민수'
```

**3️⃣ 실전 예시: 다크모드 유지하기**

```js
// 페이지 로드 시 저장된 테마 적용
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// 버튼 클릭 시 테마 전환 + 저장
toggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next); // 저장! → 새로고침해도 유지
});
```

**4️⃣ localStorage vs sessionStorage**

| 구분 | localStorage | sessionStorage |
|------|-------------|----------------|
| 유지 기간 | 영구 (직접 삭제 전까지) | 탭을 닫으면 사라짐 |
| 사용 예 | 테마 설정, 사용자 설정 | 임시 폼 데이터 |

---

### [이론 28] data 속성 (dataset)

**📌 핵심 개념**

HTML 요소에 `data-` 접두사로 **사용자 정의 데이터를 심어두고**, JavaScript에서 꺼내 쓰는 방법이에요.

**1️⃣ HTML에서 정의**

```html
<button class="filter-btn" data-category="frontend">프론트엔드</button>
<button class="filter-btn" data-category="backend">백엔드</button>

<li class="project" data-category="frontend" data-year="2024">포트폴리오 사이트</li>
```

**2️⃣ JavaScript에서 읽기/쓰기**

```js
const btn = document.querySelector('.filter-btn');

// 읽기: data-category → dataset.category (카멜케이스 변환!)
console.log(btn.dataset.category); // 'frontend'

// 쓰기
btn.dataset.active = 'true'; // → HTML에 data-active="true" 추가됨
```

⚠️ `data-project-year` 처럼 하이픈이 있으면 → `dataset.projectYear`로 접근해요 (카멜케이스 변환 규칙).

**3️⃣ 실전 예시: 프로젝트 필터링 (이벤트 위임과 콤보!)**

```js
document.querySelector('.filter-buttons').addEventListener('click', (e) => {
  const category = e.target.dataset.category; // 클릭된 버튼의 데이터 읽기
  if (!category) return;

  document.querySelectorAll('.project').forEach((item) => {
    // 카테고리가 일치하면 보이고, 아니면 숨김
    item.hidden = (category !== 'all' && item.dataset.category !== category);
  });
});
```

💡 **왜 쓰나요?** HTML에 정보를 담아두면 JS 코드에 데이터를 하드코딩하지 않아도 되고, "이 요소가 어떤 데이터를 가졌는지" 마크업만 봐도 알 수 있어서 유지보수가 쉬워져요.

---

## 🔹 중단원 3. 폼 UX

> 사용자가 폼을 입력할 때 잘못된 값을 즉시 알려주고, 편안하게 입력할 수 있도록 돕는 검증 로직과 UX 패턴을 다룹니다.

---

### [이론 29] 클라이언트 사이드 유효성 검사

**📌 핵심 개념**

사용자가 입력한 값이 올바른지 **서버로 보내기 전에 브라우저에서 먼저 검사**하는 거예요. 즉각적인 피드백으로 사용자 경험이 좋아집니다.

**1️⃣ HTML 기본 검증 (제일 쉬운 방법)**

```html
<form>
  <!-- required: 필수 입력, type="email": 이메일 형식 자동 검사 -->
  <input type="email" name="email" required>
  
  <!-- minlength/maxlength: 글자 수 제한 -->
  <input type="text" name="name" required minlength="2" maxlength="10">
  
  <!-- pattern: 정규표현식으로 형식 지정 -->
  <input type="tel" pattern="010-\d{4}-\d{4}" placeholder="010-1234-5678">
  
  <button type="submit">제출</button>
</form>
```

**2️⃣ JavaScript 커스텀 검증**

```js
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // 기본 제출 동작 막기 (페이지 새로고침 방지)

  const email = form.email.value.trim();
  const errorEl = document.querySelector('.error-message');

  // 검증 로직
  if (email === '') {
    errorEl.textContent = '이메일을 입력해주세요.';
    return; // 검증 실패 → 여

    아, 좋은 지적이에요! 👍 이전 답변이 **길이 제한으로 중간에 잘려버렸어요.** 이론 29 설명 도중에 끊기면서 이론 30까지 도달하지 못한 거예요. 죄송해요! 😅

이론 29의 잘린 부분을 마무리하고, 이어서 **이론 30을 상세히** 설명할게요.

---

## [이론 29] 마무리 — 커스텀 검증 코드 완성

```js
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = form.email.value.trim();
  const errorEl = document.querySelector('.error-message');

  if (email === '') {
    errorEl.textContent = '이메일을 입력해주세요.';
    return; // 검증 실패 → 여기서 중단
  }

  if (!email.includes('@')) {
    errorEl.textContent = '올바른 이메일 형식이 아닙니다.';
    return;
  }

  errorEl.textContent = '';       // 에러 메시지 초기화
  console.log('제출 성공!');      // 검증 통과 → 실제 제출 처리
});
```

💡 **핵심 정리**: HTML 속성 검증(required, pattern)으로 1차 방어 → JS로 세밀한 커스텀 검증 → (실무에서는 서버에서도 반드시 재검증!)

---

## [이론 30] 폼 UX 패턴

**📌 핵심 개념**

유효성 검사가 "맞냐/틀리냐"를 판단하는 기술이라면, **폼 UX 패턴은 그 결과를 사용자에게 어떻게, 언제, 어떤 방식으로 전달할지**에 대한 설계예요. 같은 검증 로직이라도 UX에 따라 사용자 경험이 완전히 달라집니다!

---

**1️⃣ 검증 타이밍 전략 — "언제 알려줄까?"**

| 시점 | 이벤트 | 특징 |
|------|--------|------|
| 입력 중 | `input` | 즉각적이지만, 타이핑 중에 "틀렸어요!"라고 하면 짜증 유발 ⚠️ |
| 입력 완료 후 | `blur` (포커스 이탈) | 입력을 마친 시점에 알려줘서 자연스러움 ✅ |
| 제출 시 | `submit` | 최종 방어선 역할 |

**추천 패턴: "늦게 지적하고, 빨리 용서하기" (Reward early, punish late)**

```js
const emailInput = document.querySelector('#email');

// 처음엔 blur(입력 완료) 시점에만 검사 → 늦게 지적
emailInput.addEventListener('blur', () => {
  validateEmail();
});

// 한번 에러가 표시된 후에는 input마다 재검사 → 고치면 즉시 에러 해제 (빨리 용서)
emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('invalid')) {
    validateEmail();
  }
});
```

---

**2️⃣ 시각적 피드백 — "어떻게 보여줄까?"**

```js
function validateEmail() {
  const value = emailInput.value.trim();
  const errorEl = document.querySelector('#email-error');
  const isValid = value.includes('@') && value !== '';

  if (isValid) {
    emailInput.classList.remove('invalid');
    emailInput.classList.add('valid');
    errorEl.textContent = '';
  } else {
    emailInput.classList.remove('valid');
    emailInput.classList.add('invalid');
    errorEl.textContent = '올바른 이메일 형식으로 입력해주세요. (예: abc@email.com)';
  }
  return isValid;
}
```

```css
.invalid { border-color: #e74c3c; }  /* 빨강 테두리 */
.valid   { border-color: #2ecc71; }  /* 초록 테두리 = 긍정 피드백! */
.error-message { color: #e74c3c; font-size: 0.85rem; }
```

💡 **좋은 에러 메시지의 조건**:
- ❌ "잘못된 입력입니다" → 뭘 어떻게 고치라는 건지 모름
- ✅ "올바른 이메일 형식으로 입력해주세요. (예: abc@email.com)" → **무엇이 문제인지 + 어떻게 고칠지** 제시

---

**3️⃣ 제출 버튼 상태 관리 — 중복 제출 방지**

제출 버튼을 연타하면 데이터가 여러 번 전송될 수 있어요. 제출 중에는 버튼을 잠그고 로딩 상태를 보여줍니다.

```js
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!validateEmail()) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  
  // 제출 시작: 버튼 비활성화 + 로딩 표시
  submitBtn.disabled = true;
  submitBtn.textContent = '전송 중...';

  try {
    await sendData();  // 실제 전송 (대단원 VI에서 배울 fetch!)
    showToast('메시지가 전송되었습니다! ✅');
    form.reset();      // 폼 초기화
  } catch (err) {
    showToast('전송에 실패했어요. 다시 시도해주세요.');
  } finally {
    // 성공/실패 상관없이 버튼 복구
    submitBtn.disabled = false;
    submitBtn.textContent = '보내기';
  }
});
```

---

**4️⃣ 접근성(a11y)을 고려한 폼 UX**

이론 5에서 배운 접근성이 여기서 다시 활용돼요!

```html
<label for="email">이메일</label>
<input 
  id="email" 
  type="email"
  aria-describedby="email-error"  <!-- 에러 메시지와 연결 -->
  aria-invalid="true"             <!-- 스크린리더에 "잘못된 값"임을 알림 -->
>
<!-- role="alert": 에러 발생 시 스크린리더가 즉시 읽어줌 -->
<p id="email-error" role="alert" class="error-message"></p>
```

---

**5️⃣ 기타 유용한 UX 패턴들**

- **placeholder는 label 대체 불가**: placeholder는 입력 시작하면 사라져서 "뭘 입력하던 중이었지?"가 됨 → 반드시 `<label>` 사용
- **적절한 input type**: `type="email"`, `type="tel"` 등을 쓰면 모바일에서 알맞은 키보드가 자동으로 뜸 📱
- **글자 수 카운터**: `maxlength`와 함께 "120/200자" 표시로 남은 분량 안내
- **첫 에러 필드로 포커스 이동**: 제출 실패 시 `firstInvalidInput.focus()`로 사용자가 헤매지 않게

---

## 🎯 이론 29 vs 30 관계 정리

| | 이론 29 | 이론 30 |
|---|---------|---------|
| 질문 | 입력값이 **올바른가?** | 결과를 **어떻게 전달할까?** |
| 성격 | 로직 (검증 기술) | 설계 (사용자 경험) |
| 예 | `pattern`, 정규식, if문 검사 | blur 타이밍, 에러 메시지 문구, 버튼 로딩 상태 |

---

이제 대단원 V가 완성됐네요! 끊긴 부분을 바로 알아채고 질문한 건 내용을 꼼꼼히 따라오고 있다는 증거예요. 아주 좋아요! 👏

혹시 이론 30 중에 더 깊이 파보고 싶은 패턴(예: 토스트 알림 구현, 접근성 부분)이 있으면 말해주세요! 😊

# 📗 대단원 VI. 비동기 처리와 상태 관리 ⭐

이 단원은 **포트폴리오 과제의 핵심**이에요! 외부 서버(GitHub API)에서 데이터를 가져와 화면에 그리는 전 과정을 배웁니다. "데이터 요청 → 기다림 → 상태 관리 → 화면 렌더링"이라는 현대 웹 개발의 핵심 흐름을 익히게 됩니다. 💪

### 🗺️ 단원 개요 (Why & How)

* **🕰️ 역사 (History)**: 네트워크 I/O 작업 중 화면 렌더링이 완전히 멈추던 동기 블로킹 방식에서 Ajax와 XMLHttpRequest의 출현으로 백그라운드 무중단 데이터 수신이 가능해졌습니다. 이후 중첩 비동기가 낳은 콜백 지옥(Callback Hell)을 타파하고자 Promise(ES6)가 도입되었고, 이를 동기 코드처럼 기술하게 해주는 async/await(ES2017)로 완성되었습니다. 또한 화면을 직접 뜯어고치던 고비용 명령형 조작에서 벗어나, 모던 프레임워크의 근간이 되는 '단방향 상태(State) 기반 렌더링 루프'로 UI 패러다임이 전격 전환되었습니다.
* **💡 왜 공부해야 하는가 (Why)**: 시간이 걸리는 네트워크 통신을 비블로킹(Non-blocking)으로 수행해 사용자 입력과 렌더링 갱신을 끊김 없이 보존하고, RESTful API 설계 규칙을 준수해 외부 원격 서버(GitHub API)와 규격화된 데이터를 매끄럽게 교환하기 위함입니다. 또한 데이터(상태)를 UI의 유일한 원천으로 삼음으로써 뷰와 모델의 불일치로 인한 오작동을 근본적으로 차단하고, 네트워크 지연 및 빈 데이터 등 발생 가능한 시나리오를 4대 상태(Loading/Success/Error/Empty)로 완벽 분기해 비동기 웹앱의 안정성을 도달시키기 위해서입니다.
* **🛠️ 어떤 방식으로 구현되는가 (How)**: 비동기 흐름을 수행하는 `async` 함수 내부에 `await` 키워드를 매달아 Promise 결과를 취득하고, 네트워크 실패나 제한 사항(예: 403 API 레이트 리밋)에 대응하기 위해 `try...catch` 예외 핸들링을 적용합니다. 취득한 데이터는 전역/모듈 수준의 `state` 변수에 격리·할당하며, 데이터가 변할 때마다 `render()` 함수를 동기적으로 강제 트리거합니다. `render()` 내에서는 `state.status` 값에 따라 로딩 스피너, 에러 경고, 데이터 템플릿, 빈 정보 안내를 innerHTML로 조건부 렌더링합니다.

---

## 중단원 1. 비동기 자바스크립트

> **간단 설명**: 자바스크립트가 "기다리는 작업"(네트워크 요청 등)을 어떻게 멈추지 않고 처리하는지 배웁니다.

### [이론 35] 동기 vs 비동기, 이벤트 루프 기초

**🔹 동기(Synchronous)**: 코드가 위에서 아래로 **한 줄씩 순서대로** 실행되고, 앞 작업이 끝나야 다음 작업이 시작됩니다.

**🔹 비동기(Asynchronous)**: 시간이 걸리는 작업(서버 요청, 타이머 등)을 **맡겨두고** 다음 코드를 먼저 실행합니다. 작업이 끝나면 나중에 결과를 처리해요.

```js
console.log("1. 시작");

setTimeout(() => {
  console.log("2. 타이머 완료"); // 나중에 실행됨
}, 1000);

console.log("3. 끝");

// 출력 순서: 1 → 3 → 2 ❗
```

**🔹 이벤트 루프(Event Loop)** 동작 흐름:

| 구성 요소 | 역할 |
|---|---|
| **콜 스택(Call Stack)** | 지금 실행 중인 코드가 쌓이는 곳 |
| **Web API** | 타이머, fetch 등 브라우저가 대신 처리하는 영역 |
| **태스크 큐(Task Queue)** | 완료된 비동기 작업의 콜백이 대기하는 줄 |
| **이벤트 루프** | 콜 스택이 비면 큐의 작업을 스택으로 옮기는 감시자 |

💡 **핵심**: JS는 싱글 스레드(한 번에 하나만 실행)지만, 이벤트 루프 덕분에 화면이 멈추지 않고 비동기 작업을 처리할 수 있습니다.

---

### [이론 36] Promise와 async/await

**🔹 Promise**: 비동기 작업의 **"미래의 결과를 담는 약속 상자"**입니다.

세 가지 상태를 가져요:
- `pending` (대기 중) → `fulfilled` (성공) 또는 `rejected` (실패)

```js
fetch("https://api.github.com/users/octocat")
  .then(response => response.json())  // 성공 시
  .then(data => console.log(data))
  .catch(error => console.error(error)); // 실패 시
```

**🔹 async/await**: Promise를 **동기 코드처럼 읽기 쉽게** 쓰는 문법입니다.

```js
async function getUser() {
  try {
    const response = await fetch("https://api.github.com/users/octocat");
    const data = await response.json(); // 결과가 올 때까지 "기다림"
    console.log(data);
  } catch (error) {
    console.error("에러 발생:", error); // 실패 처리
  }
}
```

💡 **핵심 규칙**:
- `await`는 반드시 `async` 함수 안에서 사용
- 에러 처리는 `try...catch`로
- `.then` 체인보다 가독성이 좋아 **과제에서는 async/await 방식을 권장**해요!

---

## 중단원 2. HTTP 통신과 API

> **간단 설명**: 브라우저에서 서버에 데이터를 요청하는 방법(fetch)과, 서버가 데이터를 제공하는 규칙(REST API)을 배웁니다.

### [이론 37] fetch API와 HTTP 통신

**🔹 fetch**: 브라우저에 내장된 HTTP 요청 함수로, Promise를 반환합니다.

```js
async function loadData() {
  const response = await fetch("https://api.github.com/users/octocat");

  // ⚠️ 중요: fetch는 404 에러여도 catch로 안 감!
  if (!response.ok) {
    throw new Error(`HTTP 에러: ${response.status}`);
  }

  const data = await response.json(); // JSON → JS 객체 변환
  return data;
}
```

**🔹 꼭 알아야 할 개념**:

| 개념 | 설명 |
|---|---|
| `response.ok` | 상태 코드가 200~299면 `true` |
| `response.status` | 200(성공), 404(없음), 403(제한) 등 |
| `response.json()` | 응답 본문을 객체로 변환 (이것도 비동기!) |

💡 **주의**: fetch는 **네트워크 자체가 끊겼을 때만** reject됩니다. 404 같은 HTTP 에러는 직접 `response.ok`로 확인해야 해요. 이거 자주 틀리는 부분이니 꼭 기억하세요! 🎯

---

### [이론 38] REST API 개념 (GitHub API)

**🔹 REST API**: **URL로 자원을 표현**하고, **HTTP 메서드로 행위를 표현**하는 API 설계 규칙입니다.

| 메서드 | 의미 | 예시 |
|---|---|---|
| GET | 조회 | 유저 정보 가져오기 |
| POST | 생성 | 새 글 등록 |
| PUT/PATCH | 수정 | 정보 변경 |
| DELETE | 삭제 | 글 삭제 |

**🔹 GitHub API 예시** (과제에서 사용):

```js
// 특정 유저 정보 조회
GET https://api.github.com/users/{username}

// 특정 유저의 저장소 목록 조회
GET https://api.github.com/users/{username}/repos
```

응답은 **JSON 형식**으로 옵니다:

```json
{
  "login": "octocat",
  "name": "The Octocat",
  "public_repos": 8,
  "avatar_url": "https://..."
}
```

💡 **주의**: GitHub API는 인증 없이 **시간당 60회 요청 제한**이 있어요. 너무 자주 새로고침하면 403 에러가 뜰 수 있습니다!

---

## 중단원 3. 상태 기반 렌더링 패턴

> **간단 설명**: 데이터를 "상태"로 관리하고, 상태가 바뀌면 화면을 다시 그리는 패턴을 배웁니다. React 같은 프레임워크의 핵심 사고방식이에요!

### [이론 39] 상태 기반 UI 렌더링 패턴 (이벤트 → 상태 → 렌더링)

**🔹 핵심 흐름**:

```
사용자 이벤트 발생 → 상태(state) 변경 → 상태를 기반으로 화면 렌더링
```

DOM을 직접 여기저기 수정하는 대신, **데이터(상태)를 진실의 원천**으로 삼고 화면은 상태를 반영만 하도록 만듭니다.

```js
// 1️⃣ 상태
let repos = [];

// 2️⃣ 렌더링 함수: 상태 → 화면
function render() {
  const list = document.querySelector("#repo-list");
  list.innerHTML = repos
    .map(repo => `<li>${repo.name} ⭐${repo.stargazers_count}</li>`)
    .join("");
}

// 3️⃣ 이벤트 → 상태 변경 → 렌더링 호출
button.addEventListener("click", async () => {
  const res = await fetch("https://api.github.com/users/octocat/repos");
  repos = await res.json(); // 상태 변경
  render();                 // 다시 그리기
});
```

💡 **장점**: 화면 조작 로직이 `render()` 한 곳에 모여 있어 코드가 예측 가능하고 유지보수가 쉬워집니다. 이 패턴을 익히면 나중에 React 배울 때 훨씬 수월해요! 🚀

---

### [이론 40] UI의 4가지 상태 처리 (loading / success / error / empty)

**🔹 좋은 UI는 데이터의 모든 상황을 표현합니다**:

| 상태 | 상황 | 화면 예시 |
|---|---|---|
| **loading** | 데이터 요청 중 | "불러오는 중..." 스피너 |
| **success** | 데이터 도착 & 내용 있음 | 목록 렌더링 |
| **error** | 요청 실패 | "에러가 발생했습니다 😢" |
| **empty** | 성공했지만 데이터가 0개 | "저장소가 없습니다" |

```js
let state = { status: "idle", data: null, error: null };

async function loadRepos(username) {
  state = { status: "loading", data: null, error: null };
  render();

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos`);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    state = { status: "success", data, error: null };
  } catch (err) {
    state = { status: "error", data: null, error: err.message };
  }
  render();
}

function render() {
  const el = document.querySelector("#result");

  if (state.status === "loading") {
    el.innerHTML = "<p>⏳ 불러오는 중...</p>";
  } else if (state.status === "error") {
    el.innerHTML = `<p>❌ 에러: ${state.error}</p>`;
  } else if (state.status === "success" && state.data.length === 0) {
    el.innerHTML = "<p>📭 저장소가 없습니다.</p>"; // empty
  } else if (state.status === "success") {
    el.innerHTML = state.data.map(r => `<li>${r.name}</li>`).join("");
  }
}
```

💡 **핵심**: `empty`를 빠뜨리는 경우가 많아요! "성공했는데 데이터가 없는" 경우도 사용자에게 명확히 알려줘야 완성도 높은 UI입니다.

---

## 🗺️ 전체 흐름 정리

```
[이론 35] 왜 비동기가 필요한가? (이벤트 루프)
    ↓
[이론 36] 비동기를 다루는 도구 (Promise, async/await)
    ↓
[이론 37] 실제 데이터 요청 (fetch)
    ↓
[이론 38] 요청할 대상의 규칙 (REST API, GitHub API)
    ↓
[이론 39] 받은 데이터를 상태로 관리하며 렌더링
    ↓
[이론 40] loading/success/error/empty 완성도 높이기
```

이 단원은 앞뒤 이론이 톱니바퀴처럼 연결되어 있어서, **순서대로 학습하는 것**이 중요해요. 특히 이론 36(async/await)이 흔들리면 뒤가 다 어려워지니 확실히 다지고 넘어가세요!

궁금한 이론이 있으면 더 깊게 설명해 드릴게요. 어느 부분이 가장 어렵게 느껴지나요? 😊

# 📘 대단원 VII. 버전 관리와 배포

포트폴리오를 완성했다면, 이제 **코드를 안전하게 관리하고 세상에 공개하는 단계**입니다! 이 대단원에서는 Git으로 버전을 관리하고, GitHub Pages로 실제 웹사이트를 배포하는 방법을 배웁니다. 🚀

### 🗺️ 단원 개요 (Why & How)

* **🕰️ 역사 (History)**: 코드를 로컬 압축 파일로 수동 백업하거나 파일 수정 권한을 중앙서버가 독점하던 CVS, SVN 시대를 지나, 네트워크 연결 없이도 로컬에서 자유롭게 분산 스냅샷을 찍고 독립적인 브랜칭이 가능한 Git과 글로벌 소셜 코딩 플랫폼 GitHub이 표준으로 자리잡았습니다. 배포 역시 과거 FTP로 서버에 수동 업로드하던 시기에서, Git push 즉시 원격 액션을 통해 글로벌 CDN으로 자동 배포되는 지속적 배포(CD) 중심의 Jamstack 아키텍처로 진화했습니다.
* **💡 왜 공부해야 하는가 (Why)**: 코드 수정 중 심각한 오류가 발생했을 때 언제든 안전하게 복원할 수 있는 생명선인 롤백 시스템을 구축하고, 메인 코드의 충돌 위험 없이 여러 개발자가 독자적으로 기능 개발(Feature branch)을 병행할 수 있는 협업 환경을 갖추기 위함입니다. 또한 추가 서버나 비용 지출 없이도 나만의 결과물을 외부에 HTTPS 도메인으로 즉시 선보이고, README를 통해 면접관과 사용자에게 프로젝트의 핵심 가치와 기술적 문제 해결 과정을 한눈에 설득력 있게 전달하기 위해서입니다.
* **🛠️ 어떤 방식으로 구현되는가 (How)**: 로컬 프로젝트 폴더 내에서 `git init`, `add`, `commit`을 순차 실행해 버전 스냅샷을 캡처하고, `git remote`로 GitHub 원격 리포지토리를 연결해 `push`로 이력을 동기화합니다. 배포 시 하위 경로 문제(404 에러)를 방지하기 위해 에셋 파일의 경로를 상대 경로(`./`)로 일괄 설계하여 GitHub Pages 정적 호스팅 설정을 통해 자동 발행하며, 마크다운 문법의 타이틀, 리스트, 코드 블록을 충실히 반영하여 직관적인 README.md를 빌드합니다.

---

## 중단원 1. Git & GitHub

> 코드의 변경 이력을 기록·관리하고, 원격 저장소(GitHub)에 코드를 올려 협업과 백업의 기반을 만드는 단원입니다.

### [이론 41] Git 기본과 GitHub 저장소 관리

**1️⃣ Git이란?**

Git은 **분산 버전 관리 시스템(VCS)**입니다. 쉽게 말해 코드의 "타임머신"이에요.

- 언제, 누가, 무엇을 수정했는지 기록
- 실수하면 이전 버전으로 되돌리기 가능
- 여러 사람이 동시에 작업 가능

**2️⃣ Git의 3가지 공간**

```
작업 디렉토리 → 스테이징 영역 → 로컬 저장소 → 원격 저장소(GitHub)
 (Working)      (Staging)      (Repository)    (Remote)
     └── add ──────┘└── commit ────┘└── push ──────┘
```

**3️⃣ 핵심 명령어 흐름**

```bash
git init                        # 저장소 초기화 (프로젝트 시작 시 1번)
git add index.html              # 변경 파일을 스테이징에 올림
git add .                       # 모든 변경 파일 추가
git commit -m "feat: 헤더 추가"  # 스냅샷 저장 (메시지 필수!)
git status                      # 현재 상태 확인
git log                         # 커밋 이력 확인
```

**4️⃣ GitHub 원격 저장소 연결**

```bash
git remote add origin https://github.com/사용자명/저장소명.git
git branch -M main              # 기본 브랜치를 main으로
git push -u origin main         # 원격 저장소에 업로드
```

- `origin` = 원격 저장소의 별명
- `-u` 옵션은 처음 한 번만, 이후에는 `git push`만으로 OK

**5️⃣ 좋은 커밋 메시지 습관**

| 접두어 | 의미 | 예시 |
|--------|------|------|
| `feat:` | 새 기능 | `feat: 다크모드 토글 추가` |
| `fix:` | 버그 수정 | `fix: 모바일 메뉴 오류 수정` |
| `docs:` | 문서 수정 | `docs: README 업데이트` |
| `style:` | 스타일 변경 | `style: 버튼 색상 변경` |

💡 **팁**: 커밋은 "의미 있는 작업 단위"마다! 하루치를 몰아서 하나로 커밋하는 건 좋지 않아요.

---

## 중단원 2. 정적 사이트 배포

> 완성한 HTML/CSS/JS 파일을 무료로 인터넷에 공개하고, 프로젝트를 소개하는 문서를 작성하는 단원입니다.

### [이론 42] 정적 사이트 호스팅 원리 (GitHub Pages)

**1️⃣ 정적 사이트란?**

- 서버에서 **미리 만들어진 파일(HTML/CSS/JS)을 그대로 전달**하는 사이트
- 데이터베이스나 서버 연산이 필요 없음 → 빠르고, 무료 호스팅 가능
- 여러분의 포트폴리오가 바로 정적 사이트입니다!

```
❓ "그럼 GitHub API로 데이터 가져오는 건요?"
→ 그건 브라우저(클라이언트)에서 fetch로 처리하는 것!
  서버는 여전히 정적 파일만 제공하므로 정적 사이트 맞습니다. 👍
```

**2️⃣ GitHub Pages 배포 방법**

1. GitHub 저장소 → **Settings** 클릭
2. 왼쪽 메뉴에서 **Pages** 선택
3. Source: `Deploy from a branch` → `main` 브랜치, `/ (root)` 선택
4. 저장 후 1~2분 대기
5. `https://사용자명.github.io/저장소명/` 접속!

**3️⃣ 배포 시 자주 하는 실수** ⚠️

```html
<!-- ❌ 절대 경로: 배포하면 깨짐! -->
<link rel="stylesheet" href="/css/style.css">

<!-- ✅ 상대 경로: 안전함 -->
<link rel="stylesheet" href="./css/style.css">
```

- 진입 파일명은 반드시 `index.html`이어야 함
- 파일명 대소문자 주의 (GitHub 서버는 `Style.css` ≠ `style.css`)
- 수정 후에는 `git push`해야 사이트에 반영됨 (반영까지 1~2분 소요)

---

### [이론 43] README 문서 작성법

**1️⃣ README란?**

저장소의 **첫인상이자 얼굴**입니다. GitHub 저장소에 접속하면 자동으로 표시되는 소개 문서로, **마크다운(Markdown)** 문법으로 작성합니다.

**2️⃣ 마크다운 핵심 문법**

```markdown
# 제목 1 (h1)
## 제목 2 (h2)

**굵게**  *기울임*

- 목록 항목
1. 순서 목록

[링크 텍스트](https://example.com)
![이미지 설명](./images/screenshot.png)

`인라인 코드`

​```js
// 코드 블록
console.log("Hello");
​```

| 열1 | 열2 |
|-----|-----|
| 내용 | 내용 |
```

**3️⃣ 포트폴리오 README 추천 구성**

```markdown
# 🌐 나의 포트폴리오 사이트

## 📌 프로젝트 소개
한 줄 설명 + 배포 링크(Demo)

## 🛠 기술 스택
HTML5, CSS3, JavaScript (Vanilla)

## ✨ 주요 기능
- 다크모드 테마 전환 (localStorage 저장)
- GitHub API 연동 프로젝트 목록
- 반응형 레이아웃 (모바일 퍼스트)

## 📷 스크린샷
(이미지 첨부)

## 🚀 실행 방법
1. 저장소 클론: `git clone ...`
2. Live Server로 실행

## 💡 배운 점 / 트러블슈팅
(문제 해결 경험 기록)
```

💡 **팁**: 채용 담당자나 다른 개발자는 코드보다 README를 먼저 봅니다. **배포 링크와 스크린샷**은 꼭 넣으세요!

---

## 🔗 대단원 VII 한눈에 정리

| 이론 | 핵심 | 한 줄 요약 |
|------|------|-----------|
| 41 | Git/GitHub | `add → commit → push`로 코드 이력 관리 |
| 42 | GitHub Pages | 정적 파일을 무료로 인터넷에 배포 |
| 43 | README | 마크다운으로 프로젝트의 얼굴 만들기 |

여기까지 잘 따라오셨다면 **개발 → 버전 관리 → 배포**라는 실무 흐름 전체를 경험한 겁니다! 정말 훌륭해요 👏

혹시 Git 명령어 실습 과정이나 GitHub Pages 설정 중 막히는 부분이 있으면 편하게 물어보세요! 😊