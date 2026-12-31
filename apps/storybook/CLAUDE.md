# apps/storybook — 문서 사이트·스토리 테스트·시각 회귀

> 루트 [`CLAUDE.md`](../../CLAUDE.md) 의 작업 규칙·검증·배포가 함께 적용된다. 여기에는 이 폴더에서만 필요한 것을 둔다.

스토리를 쓰는 규칙과 함정(`play`·태그·자동 문서 타입)은 [`packages/react/CLAUDE.md`](../../packages/react/CLAUDE.md) 에 있다.

## 구조

- `storybook/` (private) — Storybook 10. packages/*/src 의 스토리 + apps/storybook/stories(Introduction.mdx, guides/ — 언제 무엇을 쓰나(데이터 choosing.ts)·화면 패턴(Patterns.mdx), Design Tokens,
  Theme Builder, Icons, accessibility/ — KWCAG 2.2 대응 문서(데이터 kwcag.ts + Kwcag.mdx),
  컴포넌트별 키보드·스크린리더 문서(데이터 componentA11y.ts + ComponentA11y.mdx)).
- 사이드바: Introduction → Foundations → Accessibility → Guides → Layout → Components → Korean Kit.
- 새 컴포넌트·API 가 생기면 guides 의 선택 기준·패턴 코드도 맞춘다(MDX 의 링크는 index.json 으로 검사, axe 는 직접).
- guides/TanStackTable — TanStack Table(@tanstack/react-table, storybook devDependency 만)과 Table 을 잇는 예시 스토리 + 문서. Table·Pagination·Checkbox API 가 바뀌면 함께 고친다(play 테스트가 잡는다).
- vite alias 로 dist 가 아닌 각 패키지 src 를 바로 본다.
- Pages 의 /storybook/ 에 배포한다(루트는 apps/site). 문서·README 의 Storybook 링크는 `https://bestow-ui.com/storybook/?path=…`.
- 검색·링크 미리보기: 페이지 제목은 main.ts 의 `title`, 설명·OG 태그는 .storybook/manager-head.html(스토리 단독 화면 iframe.html 은 preview-head.html 의 `noindex, indexifembedded` — 구글이 중복 쪽으로 잡았다, assemble-pages.sh 가 확인), 이미지는 apps/site/public/og.png
  (`node scripts/generate-og.mjs home` — 히어로 이미지·소개 문구가 바뀌면 다시 만든다). 주소는 배포 주소를 직접 적었다(Pages 경로가 바뀌면 함께 고친다).
- public/llms.txt(직접 작성)·llms-full.txt(build 때 scripts/generate-llms.mjs 가 README·props 정의·choosing·componentA11y 로 생성,
  커밋 안 함)를 Pages 루트에도 복사해 배포(scripts/assemble-pages.sh) — AI 코딩 도구용. 컴포넌트 props 의 JSDoc 이 곧 그 문서다.
- 사용자가 프로젝트에 넣는 규칙 파일은 `docs/ai/bestow-ui.md`(직접 작성) → 같은 스크립트가 `ai/bestow-ui.md`·Cursor 용 `.mdc` 로 내보내 Pages `/ai/` 에 배포.
  규칙에 적은 컴포넌트·함수 이름이 dist export 에 없으면 빌드 실패 — **공개 이름을 바꾸거나 컴포넌트를 더하면 이 파일도 고친다**.
- Context7(AI 도구 문서 검색, /dev-bestow/bestow-ui)은 루트 `context7.json` 을 읽는다 — 내부 문서 제외 목록(기본값 + ROADMAP·CLAUDE.md 등, 적으면 기본값을 대체하므로
  기본값도 함께 적음)과 rules(위 규칙 파일의 요약, 한 줄 255자·하나라도 거절되면 전부 빠짐). 새 내부 문서를 만들거나 규칙 파일·공개 이름을 바꾸면 함께 고친다.
- `apps/storybook/.storybook/vitest.setup.ts` — 스토리 테스트마다 iframe 창에 포커스(`window.focus()`) — CI Firefox 에서 포커스에 기대는 play 가 가끔 실패했다.

## 함정 (실제로 겪은 문제)

- 스토리 테스트 첫 실행(캐시 없음, CI)에서 Vite 가 늦게 발견한 의존성을 최적화하며 페이지를 다시 불러오면 테스트 파일이 통째로 실패한다
  ("Failed to fetch dynamically imported module"). `.storybook/main.ts` 의 `optimizeDeps.include` 에 추가한다.
  react 패키지의 의존성은 루트에서 못 찾으므로 `'@bestow-ui/react > 패키지'` 형식으로 쓴다.
- 시각 회귀 기준 이미지(`apps/storybook/visual/__screenshots__/linux`)는 **Linux Docker 이미지에서만** 만든다(글꼴·렌더링 차이).
  `playwright`/`@playwright/test` 버전과 visual.yml·ci.yml(stories·e2e)의 `mcr.microsoft.com/playwright:vX.Y.Z` 태그를 항상 같이 올린다.
  macOS 에서 돌리면 `__screenshots__/darwin` 에 따로 저장된다(커밋 안 함).
- MDX 문서 페이지는 스토리 axe 테스트 대상이 아니다 — 문서에 컴포넌트를 그리면 axe 를 직접 돌려 확인한다.
  Storybook 문서의 기본 표 스타일이 Table 컴포넌트를 덮으므로 `<Unstyled>` 로 감싼다. MDX 는 GFM 표를 지원하지 않는다.
