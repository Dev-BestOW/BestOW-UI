# 전체 점검 보고서 (2026-12-11)

> 조사·보고만 했다(코드·설정은 그대로). 기준: main `71e8dd7`. 측정값과 근거를 적고, 측정하지 않은 추측은 **가설**로 표시한다.
> 작업은 아래 "작업 목록" 의 번호로 부른다("점검 보고서 W2 진행해").

## 측정한 것

| 영역 | 방법 |
|---|---|
| 번들 | `pnpm build && pnpm size`(size-limit), export 하나씩 esbuild 번들 + brotli(`scratchpad/per-export.mjs`), Radix 패키지만 따로, 중복 버전 검사, dist/index.css minify 전후 |
| 성능 | 로컬은 부하가 높아(8코어, load 4.8~9.1) 재지 않음 → PR #58·#60·#61 의 CI 성능 보고(⏱️ 성능 측정, base 와 번갈아 5회 중앙값) |
| 기능 | `pnpm test:coverage`(react·korean-utils), 열린 이슈, 테스트 블록과 expect 수 비교(단순 검사) |
| CI | GitHub API(`gh api`) — 11/21 이후 실행 418개, 성공한 CI 12회의 job·단계별 시간, 실패 실행의 로그(`gh run view --log-failed`) |
| 문서 | 파일·절별 크기, CLAUDE.md 에 적힌 경로가 실제로 있는지(전부 있음), 숫자·버전 대조 |
| 의존성 | `pnpm outdated -r`, `pnpm audit`, Dependabot 알림, 막힌 항목의 peerDependencies·engines·Docker 태그 |

## 결과 (효과 큰 순서)

| # | 영역 | 문제 | 근거 | 기대 효과 | 노력 | changeset |
|---|---|---|---|---|---|---|
| 1 | 번들 | **react 전체 JS 78.65 / 80 kB — 여유 1.35 kB(1.7%).** TimeSlotPicker 하나로 77.62 → 78.65(+1.03). 다음 스프린트(바텀시트·List·ToggleGroup)가 들어가면 넘을 가능성이 크다(가설: 컴포넌트마다 0.5~1.5 kB) | `pnpm size`, `.size-limit.json` 첫 항목, 12/8 진행 기록 | 다음 스프린트가 한도에 막히지 않음. 이 항목은 원래 "큰 회귀만 감시" 용도 | 작음 — **사용자 결정** | 없음 |
| 2 | CI | **Firefox E2E 가 실제 인터넷에 기대고 있다.** 사이트 쪽이 파비콘을 절대 주소 `https://bestow-ui.com/icon-96.png` 로 받는데, CI Firefox 에서 가끔 `OpaqueResponseBlocking` 경고 → 콘솔 0 검사 실패. 3주 동안 실패 2회(12/1 main push, 12/4 버전 PR #54)·불안정 1회, 매번 `redirect.spec.ts`(재시도도 실패)·`korean-utils.spec.ts:156`. 테스트·코드 문제가 아님 | job 142470967095·12/4 실행 로그, `apps/site/e2e/fixtures.ts:54` | 빨간 X·재실행 제거, 바깥 네트워크와 운영 사이트 상태에 E2E 가 흔들리지 않음 | 작음(E2E 에서 `bestow-ui.com` 요청을 로컬 파일로 돌리거나 막음) | 없음 |
| 3 | 번들 | **dist/index.css 를 압축(minify)하지 않는다.** 원본 121.8 kB, brotli 11.85 kB → esbuild minify 10.83 kB(**−1.02 kB, −8.6%**), gzip 14.82 → 12.86 kB. CSS 한도 13 kB 의 여유가 1.15 → 2.17 kB 가 된다. 단, Next.js·Vite 는 빌드 때 CSS 를 다시 압축하므로 그 사용자의 실제 번들은 거의 그대로다(가설 — 확인 안 함). 효과는 한도 여유·npm 패키지 크기·CDN 으로 쓰는 경우 | 측정(scratchpad), `packages/react/tsup.config.ts` `shortenCssSourceNames`(주석 내용만 바꿔 소스맵 줄을 유지하는 구조) | CSS 한도 여유가 2배 가까이 | 중간 — 소스맵을 다시 만들어야 함, `@layer` 유지 확인 | patch |
| 4 | 의존성 | **css-what < 8.1 보안 경고 3건(moderate, GHSA-9j36-46c5-8qff 외, 12/10 공개).** `@vanilla-extract/css`(최신 1.21.3)가 `css-what ^6.1.0` 을 물어, react 를 설치한 사용자의 `npm audit` 에도 뜬다. 런타임에는 쓰지 않는다 — dist 가 import 하는 것은 `@vanilla-extract/dynamic`·`recipes/createRuntimeFn` 뿐이고 createRuntimeFn 은 import 가 없다. `@vanilla-extract/css` 는 recipes 의 peerDependency 라 react dependencies 에 있다. Dependabot 알림은 아직 없음(열린 알림 0) | `pnpm audit`, `pnpm why css-what`, `npm view` | 사용자 audit 경고는 상위(vanilla-extract)가 고쳐야 사라진다. 우리 개발 환경은 overrides 로 가능하나 6 → 8 은 major 라 빌드·CSS 결과가 같은지 확인 필요 | 중간 | 없음(개발 도구만) |
| 5 | 문서 | **ROADMAP 73 kB 중 "진행 기록" 이 48.6 kB(11월 81줄).** 갱신 규칙("끝난 항목의 상세는 HISTORY 로")대로 11월 줄을 ROADMAP-HISTORY 로 옮기면 약 24 kB | 절별 크기 측정 | 세션 시작 때 읽는 양이 1/3 로 | 작음 | 없음 |
| 6 | 문서 | **CLAUDE.md 57 kB 가 매 세션 통째로 로드된다.** 큰 절: 구조 19 kB(그중 workflows 14.1·site 5.5·storybook 3.2), 함정 13 kB, react 내부 8.3 kB. 폴더 전용 내용은 하위 폴더 CLAUDE.md(`apps/site/`·`.github/`·`apps/storybook/`)로 옮기면 그 폴더 파일을 읽을 때만 로드된다 | 절별 크기 측정 | 매 세션 고정 비용(맥락) 감소 — 줄이는 양은 옮기는 범위에 따라 다름(가설: 20 kB 안팎) | 중간 — 빠지는 규칙이 없게 대조 | 없음 |
| 7 | 의존성 | **"막혀 있음" 중 두 개가 풀렸다.** jsdom 30·31(engines `^22.22.2`) — CI Node 는 22.23.5(실행 로그). Ubuntu 26 — Playwright `v1.64.1-resolute`·`v1.65.2-resolute` 이미지가 있다. **아직 막힘:** TypeScript 7(typescript-eslint 8.75 peer `typescript <6.1.0`), ESLint 10(jsx-a11y 6.10.2 peer ESLint ≤9). 새로 나온 major: Storybook 11.0.3(지금 10.6.2), @tanstack/react-table 9, @hookform/resolvers 7. patch·minor: Radix 11개(예: dialog 1.3.1 → 1.3.4), Playwright 1.65.2, vitest 5.1, Next 16.5.1(보안 공지 없음 — audit 에 안 나옴) | `pnpm outdated -r`, `npm view`, mcr 태그 목록 | 막힌 목록 정리, 보안·버그 고침 반영 | 중간~큼(Playwright·Ubuntu 는 시각 회귀 기준 이미지가 바뀔 수 있음) | Radix 는 dependencies 라 patch |
| 8 | 성능 | **200 ms 넘는 조작 5개(CI #61):** Combobox 5,000개 열기 464 · Table 500행 모두 선택 384 · Combobox·MultiCombobox 한 글자 입력 224 · DatePicker 열기 224. 모두 "알려진 동작". **DatePicker 열기는 코드가 안 바뀌었는데 base 192(#58) → 232(#61).** 가설: #60 이 `/perf` 에 288칸을 더해 쪽이 커졌고, 모달형 오버레이는 쪽 크기에 비례한다(알려진 동작). 같은 실행 안 PR·base 차이는 ±32 ms 안. 로딩: LCP 652~712 ms, CLS 0, TBT 39~85 ms — 모두 기준 안 | PR #58·#60·#61 성능 코멘트 | ⑨ 한도(12/18)의 입력: `/perf` 쪽 구성이 바뀌면 다른 조작 값도 바뀐다 → 회차 사이 흔들림과 구분해야 함 | — | — |
| 9 | 문서 | **숫자가 어긋난 곳:** CLAUDE.md:73 "한국 키트 13쪽" → 14쪽(TimeSlotPicker), CLAUDE.md:111 "ci.yml job 9개" → ci.yml 8개(+ visual 1 = 필수 검사 9), ROADMAP:120 "CSS 전체 9.9 kB" → 11.85 kB. 끝난 계획서 `KOREAN-KIT-PLAN.md`(11/18 끝)·`SEO-GEO-PLAN.md`(11/17 끝), 합계 43 kB 는 `archive/` 로(링크·context7 excludeFiles 함께). CLAUDE.md 에 적힌 파일 경로는 모두 있다 | grep, `.github/rulesets/main.json`, `ci.yml` | 정확성 | 작음 | 없음 |
| 10 | CI | **벽시계 3.9분(성공 12회 중앙값), 재실행 0회.** 가장 긴 job 은 E2E(webkit) 216 s(테스트 134 s). job 마다 컨테이너 시작 ~25 s + setup ~17 s + build ~8 s 가 반복된다. 지금 구조로 충분하고, 더 줄인다면 webkit·firefox E2E 를 2대로 나누는 것(가설: 벽시계 −60 s 안팎) | API 단계별 시간 | 작음 | 중간 | 없음 |
| 11 | CI | **문서만 바꿔도 모든 검사가 돈다.** ROADMAP 직접 push 도 main CI 8 job + 시각 회귀 2대(각 3~4분), 성능 측정은 PR 마다 8.6분(측정 395 s). 필수 검사가 아닌 것(perf·size·main push)만 paths 로 거를 수 있다(PR 의 필수 검사를 거르면 머지가 막힘) | API | 기계 시간(공개 저장소라 비용 0) — 효과 작음 | 작음 | 없음 |
| 12 | 기능 | **커버리지는 높다.** react 줄 98.35·분기 91.43, korean-utils 줄 100·분기 99.36. 낮은 곳: `DateRangePicker/presets.ts` 분기 66.7(이슈 #31 good first issue 와 같은 곳 — 외부 기여용으로 둠), Modal·Drawer 줄 83.3. expect 없는 테스트 파일 0(단순 검사). "너무 쉽게 통과하는 테스트" 를 제대로 찾으려면 변이 테스트(Stryker 등)가 필요하다 — korean-utils 로 시범해 볼 만함(가설: 순수 함수라 빠름) | `pnpm test:coverage` | 작음~중간 | 중간 | 없음 |
| 13 | CI | **12/3 Release 실패 1회:** 버전 PR #35 와 Dependabot #50 을 16초 간격으로 머지 → 두 번째 실행이 방금 올라간 korean-utils 0.5.1 을 registry 에서 아직 못 보고 다시 올리려다 `E409 Cannot publish over previously staged version`. 배포 자체는 정상 | 실행 47011284303 로그 | 운영 메모 한 줄("배포일에 PR 을 연달아 머지하지 않는다") | 작음 | 없음 |

### 확인했지만 문제가 없던 것

- **tree-shaking:** 최상위 `forwardRef`·`createContext`·`memo` 에 PURE 가 빠진 곳 0. 최상위에서 import 한 객체 속성을 읽는 곳은 `RadixMenu.Root` 같은 namespace import 뿐이라 번들러가 정적으로 푼다("Button 하나" 1.74 / 2 kB 로 확인).
- **중복 버전:** Radix·floating-ui 가 두 벌 이상 설치된 것 0.
- **조합 크기의 원인은 Radix 자체:** Popover 23.6 kB 중 Radix Popover(popper·floating-ui 포함)가 21.5, Select 30.4 중 Radix Select 27.7. 폼 세트 29.9 kB 의 대부분은 Radix Select(NativeSelect 판은 4.09 kB). 오버레이·한국 키트 조합도 Popover·popper 가 공통 덩어리.
- **앱 기본 4.28 / 4.4 kB(여유 0.12):** ThemeProvider 1.1·Button 1.0·Stack 0.8·createTheme 0.7·vanilla-extract dynamic/private 0.9·Spinner 아이콘 0.6(minify 바이트) — 줄일 큰 덩어리 없음.
- **"알려진 동작" 중 지금 고칠 것:** 기술적으로는 Combobox 표시 개수 제한·Table 행 memo 가 가능하지만, 보류 결정(요청이 생기면)을 바꿀 새 근거가 없다.

### 번들 한도별 여유 (`pnpm size`, 12/11)

| 항목 | 크기 / 한도 | 여유 |
|---|---|---|
| react 전체 JS | 78.65 / 80 kB | 1.7% |
| 앱 기본 | 4.28 / 4.4 kB | 2.7% |
| 폼 세트 NativeSelect 판 | 4.09 / 4.3 kB | 4.9% |
| 한국 키트 | 31.31 / 33.5 kB | 6.5% |
| 오버레이 | 35.38 / 38 kB | 6.9% |
| styles.css | 11.85 / 13 kB | 8.8% |
| 폼 세트 | 29.9 / 33 kB | 9.4% |
| korean-utils 전체 | 2.46 / 2.7 kB | 8.9% |
| tokens 전체 | 1.36 / 1.5 kB | 9.3% |
| Button 하나 | 1.74 / 2 kB | 13% |

## 작업 목록 (단계 하나 = 브랜치 하나 = PR 하나)

스프린트 일정은 그대로 둔다(② 12/15 무렵 · ③ ② 다음 · 12/17 배포 · ⑨ 12/18 · 다음 스프린트 12/17~12/31). 점검 작업은 빈 날과 스프린트 사이에만 넣는다.

| 작업 | 내용 | 브랜치 | 넣을 때 | changeset |
|---|---|---|---|---|
| **W1** | react 전체 JS 한도 정하기(#1) — 사용자 결정. 올리는 폭·"큰 회귀만" 용도 유지 여부 | `ci/size-limit-total` | 지금 스프린트 빈 날(12/12~12/14) — 다음 스프린트 전에 | 없음 |
| **W2** | E2E 가 `bestow-ui.com` 에 실제로 요청하지 않게(#2) — site·playground fixtures 에서 그 주소를 로컬 파일로 돌림 + 다른 바깥 요청 점검 | `fix/e2e-offline-favicon` | 12/12~12/14 | 없음 |
| **W3** | 문서 정리(#5·#9): 11월 진행 기록 → HISTORY, 어긋난 숫자, 끝난 계획서 2개 → archive(링크·context7), 운영 메모(#13) | 브랜치 없음(내부 문서 — main 직접 push) | 12/12~12/14 | 없음 |
| **W4** | dist/index.css 압축(#3) — 소스맵 다시 만들기, `@layer` 유지, size-limit·E2E `css-layer.spec.ts` 확인 | `fix/minify-dist-css` | 12/12~12/14 에 머지되면 12/17 배포에 함께, 아니면 12/31 | patch |
| **W5** | 의존성 3차(#4·#7): Radix patch 11개, vitest 5.1, jsdom 31, css-what overrides 시도(빌드 CSS 가 같은지 diff) | `fix/deps-december` | 스프린트 사이(12/31 배포 뒤 ~ 1/6) | patch(Radix) |
| **W6** | Playwright 1.65 + Ubuntu 26(`-resolute`, 모든 workflow 함께) — 시각 회귀 기준 이미지 갱신이 따를 수 있음 | `ci/playwright-1.65-ubuntu-26` | W5 뒤 | 없음 |
| **W7** | CLAUDE.md 를 하위 폴더 CLAUDE.md 로 나누기(#6) — 옮기기 전후 규칙 목록 대조 | 브랜치 없음(내부 문서) | 스프린트 사이 | 없음 |
| W8 | 문서만 바뀐 경우 perf·size·main push 검사 건너뛰기(#11) | `ci/skip-docs-only` | 여유 있을 때 | 없음 |
| W9 | Storybook 11 평가(새 major — 바뀐 점·우리 설정 영향 조사만 먼저) | `ci/storybook-11` | 1월 이후 | 없음 |
| W10 | 변이 테스트 시범(#12, korean-utils) | `ci/mutation-test-trial` | 여유 있을 때 | 없음 |

⑨ 성능 한도(12/18, 스프린트)는 #8 을 함께 본다 — `/perf` 쪽 구성 변화(새 조작 추가)가 다른 조작 값을 바꾼다.
