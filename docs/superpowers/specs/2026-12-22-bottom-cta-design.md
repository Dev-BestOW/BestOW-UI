# BottomCTA(하단 고정 버튼) 설계

2026-12-22 · 브랜치 `feat/bottom-cta` · ROADMAP "기본 컴포넌트 후보"(날짜 없음 — 12/22 사용자 요청으로 시작) · 규모: 새 컴포넌트 1개(minor)

## 왜
모바일 가입·결제 화면은 "다음", "결제하기" 버튼이 화면 아래에 붙어 있다. 지금은 `position` CSS 를 직접 짜야 하고 safe-area·본문 가림·포커스 가림을 매번 놓친다.
TDS(BottomCTA)·SEED·Vapor 3곳이 갖췄고, 코드·Patterns 에 같은 것이 없음을 확인했다.

## 목표
- 화면 아래에 붙는 버튼 영역(버튼 1~2개 + 선택 설명 한 줄).
- 본문 마지막 내용과 키보드 포커스가 버튼에 가려지지 않는다. 아이폰 홈 표시줄을 비킨다.

## 하지 않음
- 가상 키보드 위로 따라 올리기(iOS 는 JS `visualViewport` 추적이 필요하고 기기별로 다름 — 실기기 확인 없이 넣지 않는다. 요청·확인 뒤 따로).
- 스크롤하면 숨기기, 떠 있는 둥근 버튼(FAB), 탭바(Patterns 의 앱 뼈대가 다룸).

## 접근 방식
1. **(추천) `position: sticky; bottom: 0` 컴포넌트** — 문서 흐름에 자리를 차지해 본문을 영구히 덮지 않고, JS·빈 여백 요소가 필요 없다. 서버 컴포넌트 가능.
   한계: 부모 상자 안에서만 붙는다(부모에 `overflow: hidden` 이 있으면 안 붙음). 내용이 짧을 때 맨 아래에 두려면 부모가 `min-height: 100dvh` 세로 flex 여야 한다(컴포넌트는 `margin-top: auto`).
2. `position: fixed` + 높이만큼 빈 자리 — 항상 화면 아래지만 높이를 JS 로 재야 하고, Drawer·Modal 안에서 어긋난다.
3. Patterns 문서의 CSS 예시만 — 가장 싸지만 safe-area·포커스 가림을 사용자가 다시 챙겨야 한다.

→ 1번.

## 설계
```tsx
<BottomCTA description="다음 단계에서 본인 인증을 해요">
  <Button variant="outline" color="neutral">이전</Button>
  <Button>다음</Button>
</BottomCTA>
```
- `BottomCTA` — `div`, props: `description?: ReactNode`, `children`, 나머지 HTML 속성, `ref`. hook 없음 → `shared.ts`(서버 컴포넌트에서 쓸 수 있음).
- 모양: `bg.default` 배경 + 위 `border.default` 1px, 안쪽 여백 `space[4]`, 아래는 `+ env(safe-area-inset-bottom)`. 자식은 가로 줄에서 **같은 너비**(`flex: 1`) — 버튼 하나면 전체 폭. 설명은 버튼 위 가운데, `body-sm`·`fg.muted`.
- z-index: `vars.zIndex` 중 오버레이보다 낮은 값(Table sticky 머리보다 높게).
- **포커스 가림**: `html:has([data-bottom-cta]) { scroll-padding-bottom: calc(8rem + safe-area) }`(WebKit 은 커서 위치로 스크롤해 칸 아래가 더 내려온다 — CI 에서 확인해 7rem → 8rem)(`@layer bestow` 안이라 사용자 CSS 가 이긴다). `:has` 미지원 브라우저는 그대로(가림 가능 — 문서에 적음). 설명이 길거나 글자를 키워 높이가 늘면 사용자가 값을 덮어쓴다.
- 문서: 안드로이드 Chrome 에서 키보드 위에 두려면 viewport 에 `interactive-widget=resizes-content`(iOS 는 지원 안 함). Next.js 는 `export const viewport = { interactiveWidget: 'resizes-content', viewportFit: 'cover' }` — `viewport-fit=cover` 가 있어야 safe-area 값이 들어온다.

## 접근성
- 랜드마크·역할 없음(버튼의 DOM 순서가 곧 읽는 순서 — 본문 뒤에 둔다).
- 포커스가 가려지지 않게(WCAG 2.4.11) 위 `scroll-padding-bottom`. 글꼴 2배·320px 에서 버튼 글자가 잘리지 않게 줄바꿈.
- 고대비 모드: 위 테두리가 남아 경계가 보인다.

## 함께 고칠 곳
`shared.ts` export · 스토리(버튼 1개·2개·설명·긴 화면 스크롤) · 단위 테스트 · `ssr.test.tsx` · `componentA11y.ts` · README 표 2곳 · `choosing.ts` · Patterns("모바일 단계 화면") ·
`docs/ai/bestow-ui.md`(서버 컴포넌트 목록 포함) · `context7.json` · playground 사용 예(긴 화면 새 쪽) + E2E(스크롤해도 화면 아래, 마지막 입력이 Tab 때 안 가림, 320px) · changeset minor · `pnpm size`.
`/perf` 항목은 목록 컴포넌트가 아니라 넣지 않는다.

## 확인이 필요한 것(사람)
실기기(아이폰·안드로이드)에서 홈 표시줄 여백과 키보드가 올라왔을 때 모양.
