@AGENTS.md

# apps/playground — 예제 앱·E2E·성능 측정

> 루트 [`CLAUDE.md`](../../CLAUDE.md) 의 작업 규칙·검증·배포가 함께 적용된다. 여기에는 이 폴더에서만 필요한 것을 둔다.

## 구조

- `playground/` (private) — Next.js 16 App Router 예제 앱. alias 없이 패키지 dist 를 그대로 써서 실제 설치와 같은 조건으로
  SSR·서버 컴포넌트·portal 테마를 확인한다 (packages 를 먼저 build 해야 함). 헤더에 다크/브랜드 토글.
- `PLAYGROUND_BASE_PATH` 가 있을 때만 정적 export(+basePath) — Pages 배포용. 평소엔 일반 서버 모드.
- /orders 는 파일럿 화면(주문 관리 — 여러 컴포넌트를 함께 쓰는 실전 예, docs/archive/PILOT-FINDINGS.md).
- e2e/ — Playwright E2E(`pnpm test:e2e`, 포트 3107): 콘솔·hydration 오류 0(fixtures 의 자동 검사),
  mobile.spec.ts 는 `<브라우저>-mobile` 프로젝트(Pixel 7·iPhone 15, 터치·좁은 화면)에서만 — 탭 조작·리플로(가로 스크롤 없음),
  axe(라이트·다크+브랜드), portal 테마, 키보드 시나리오, 서버 컴포넌트에서 부른 함수.
- perf/ — 성능 측정(`pnpm test:perf`, README.md): /perf(큰 목록·표·달력, 메뉴 밖)의 상호작용 반응 시간(Event Timing)과
  사이트·playground 대표 쪽 LCP·CLS·TBT 를 CPU 4배 느리게 잰다. CI 는 perf.yml(PR·base 번갈아 5회 → 코멘트, base 보다 분명히 느리면 `Performance limits` 실패 — 규칙 perf/gate.mjs·README).
- **새 컴포넌트·목록을 다루는 컴포넌트는 /perf 와 measure.mjs 의 INTERACTIONS 에 넣는다**, 완료 보고에 바뀐 값을 적는다.

## E2E 함정 (site·playground 공통, 실제로 겪은 문제)

- **Safari(WebKit) 기본 동작** — Tab 이 링크를 건너뛴다(Option+Tab 이 링크까지), 버튼·라디오·체크박스를 클릭해도 포커스를 주지 않는다,
  네이티브 라디오는 끝에서 처음으로 돌지 않는다. E2E 는 이 차이에 기대지 않게 쓴다(`test.info().project.name === 'webkit'` 분기는 최소로).
- 모바일 에뮬레이션에서 페이지가 넘치면 브라우저가 화면 폭(innerWidth)을 넓혀 버린다 — 리플로 검사는 `page.viewportSize().width`(기기 폭)와 비교한다.
  playground 의 가로 줄(Stack direction="row")에는 `wrap` 을 준다(좁은 화면에서 머리글·버튼 줄이 넘쳐 다른 요소를 덮었다).
- `page.goto` 는 load 에서 끝나지만 hydration 은 그 뒤에 끝날 수 있어, 그 사이의 첫 조작이 사라진다(CI WebKit 불안정). `e2e/fixtures.ts` 의 `page` 가
  `goto` 뒤에 `html[data-hydrated]`(playground Providers 가 남김)를 기다린다 — E2E 는 `@playwright/test` 가 아니라 `./fixtures` 의 `test` 를 쓴다.
- **테마를 바꾼 직후 axe 를 돌리면 색 전환(transition 120ms) 중간색으로 대비 위반이 난다** — 배경은 바로 바뀌고 글자만 전환된다.
  site·playground `e2e/fixtures.ts` 의 `axeViolations` 가 끝나는 애니메이션(`getAnimations()`, 무한 반복 제외)을 기다린 뒤 잰다(2026-11-11, CI WebKit 다크 토글 실패).
- **E2E 는 인터넷에 요청하지 않는다**(2026-12-11) — site·playground `e2e/fixtures.ts` 의 `page` 가 바깥 주소로 가는 요청을 지켜보다(`page.on('request')`) 있으면 실패시킨다.
  사이트 파비콘(운영 절대 주소 `https://bestow-ui.com/icon-96.png`)은 브라우저가 따로 받아 예외 — Firefox 는 불러오기를 끄고 Chromium 은 `--host-resolver-rules` 로 그 주소를 못 찾게 했다(site `playwright.config.ts`, 그 실패 콘솔 메시지만 뺌).
  운영 파비콘을 실제로 받다가 CI Firefox 가 OpaqueResponseBlocking 경고로 두 번 실패했다. **`page.route` 로 막지 않는다** — route 를 켜면 브라우저 HTTP 캐시가 꺼져 쪽을 30여 개 여는 테스트가 병렬 실행에서 30초를 넘겼다(7번 중 5번).
  바깥 스크립트·이미지를 쓰는 화면을 만들면 공급자(가짜)로 주입한다.
- E2E 실패 원인은 CI 에서 `github` reporter 의 annotation 으로 남는다 — `curl https://api.github.com/repos/Dev-BestOW/BestOW-UI/check-runs/<job id>/annotations` 로 읽는다.
