# BestOW UI — Claude 작업 가이드

React + vanilla-extract 기반 디자인 시스템 모노레포. npm 에 `@bestow-ui/*` 로 배포하고, Storybook 을 GitHub Pages 에 배포한다.

**세션을 시작하면 [`docs/ROADMAP.md`](docs/ROADMAP.md) 맨 위 "🔁 다음 세션 시작하기"(인수인계 + 체크리스트)를 먼저 읽고**,
거기 적힌 다음 작업부터 우선순위대로 진행한다. 작업을 끝내면 ROADMAP 의 인수인계 섹션·체크박스·"진행 기록"을 갱신한다.

## 작업 규칙 (반드시 지킬 것)

- **문서는 한국어로 쓴다** (2026-10-19 결정: 한국 시장 타깃). npm README 도 한국어 + 맨 위 영어 한 줄 소개만. package.json description 은 한국어,
  keywords 는 검색용이라 영어 + `korean`·`kwcag` 등. 영어 문구 묶음 `en`(LocaleProvider)은 문서가 아니라 기능이라 유지한다.
- **답변은 항상 한국어(해요체)로 한다.** 짧은 진행 안내, 도구 결과 요약, 작업 완료 보고도 예외 없음.
  (지난 세션에서 긴 완료 보고를 영어로 써서 여러 번 지적받았다. 특히 마지막 요약을 쓸 때 주의.)
- **이 저장소의 문서(ROADMAP·HISTORY 등)에는 디자인 시스템 기록만 남긴다.** 블로그(astro-blog) 작업 기록은 그 저장소의 SPEC·ROADMAP 에 남긴다.
- **git commit / push 는 하지 않는다.** 사용자가 직접 한다. 작업이 끝나면 바뀐 파일과 확인 결과만 보고한다.
- **브랜치 흐름은 GitHub Flow**(2026-11-20 결정): ROADMAP 한 단계 = 작업 브랜치 하나(`feat/…`·`fix/…`·`docs/…`·`ci/…`) = PR 하나 → CI 통과 → **squash merge**
  (PR 제목이 main 의 커밋 제목). develop·release 브랜치는 두지 않는다 — 배포 시점은 changesets 버전 PR(격주 목요일)이 정한다.
  main ruleset(`.github/rulesets/main.json`, 적용은 `scripts/apply-repo-settings.sh`)이 PR·필수 검사를 요구하고, 관리자와 release App 만 우회한다.
  관리자 직접 push 는 ROADMAP·HISTORY 같은 내부 문서만 고칠 때만. 코드·사이트·워크플로를 바꾸는 작업은 **Claude 가 파일을 고치기 전에 로컬 브랜치를 만든다**
  (작업 트리 깨끗한지 → 최신 main → `git switch -c <종류>/<이름>`, 만든 이름을 알림). 커밋·push·PR 은 사용자 몫 — 끝나면 커밋 메시지와
  `git push -u origin HEAD && gh pr create --fill && gh pr merge --auto --squash` 를 안내한다.
  ci.yml·visual.yml·perf.yml 의 job `name` 을 바꾸면 main.json 의 필수 검사 이름도 고치고 사용자에게 스크립트 재실행을 알린다(안 하면 PR 이 영영 "검사 대기").
  나중에만: major 준비 기간에 사전 배포가 필요하면 `next`(changesets pre mode, release.yml 에 브랜치 추가), 다음 major 배포 직후 `v<이전 major>.x` 유지보수 브랜치.
- **작업을 마치면 커밋 메시지를 추천한다** — [gitmoji](https://gitmoji.dev/) + 한국어 한 줄 (기존 기록과 같은 형식,
  예: `✨ LocaleProvider(다국어 문구)와 한글 줄바꿈 기본값 추가`). 여러 영역에 걸치면 짧은 본문(글머리표)을 붙인다.
  그 한 줄을 PR 제목으로도 쓰게 안내한다(squash merge 라 PR 제목이 커밋 제목이 된다).
  자주 쓰는 것: ✨ 기능 · 🐛 버그 · ♻️ 리팩터링 · 📝 문서 · ✅ 테스트 · 💚 CI 수정 · 👷 CI 설정 · ⬆️ 의존성 · 🏷️ 타입 ·
  🗑️ deprecated · 💥 breaking · 🔧 설정 · 📸 스냅숏 · ♿️ 접근성 · 🌐 다국어 · 💄 UI 스타일 · ⚡️ 성능.
- 변경 후에는 아래 "검증" 명령을 모두 실행하고 결과를 보고한다.
- 공개 API 를 바꾸거나 컴포넌트를 추가하면 `.changeset/*.md` 를 만든다 (아래 "배포" 참고).
- **사이트(apps/site·Storybook·playground)의 쪽·메타를 바꾸거나 새 쪽을 만들면 네이버 서치어드바이저 웹마스터 가이드 기준을 지킨다**(2026-11-20 전체 검토):
  쪽마다 고유한 title(40자)·description(80자, 1~2문장, 같은 낱말 반복 금지), 절대 주소 canonical·파비콘·사이트맵, 없는 쪽은 404 상태, 링크는 `<a href>`(자바스크립트·`#` 이동 금지),
  이미지 `alt`, JSON-LD 이동 경로 이름에 "홈" 같은 일반 낱말 금지, 검색 대상이 아닌 데모 쪽은 사이트맵에 넣지 않는다. 검색 노출만을 위해 제목을 자주 바꾸지 않는다.
- 공개 API 이름을 바꿀 때는 옛 이름을 바로 지우지 않는다 — 새 이름 추가 + 옛 이름 `@deprecated` JSDoc + `warnOnce` 개발 모드 경고,
  마이그레이션 가이드(`docs/MIGRATION-<다음 major>.md`) 표에 추가 → 다음 major 에서 제거.

## 구조와 폴더별 안내

폴더 전용 규칙은 그 폴더의 `CLAUDE.md` 에 있다. Claude Code 는 그 폴더의 파일을 열 때 자동으로 불러온다(2026-12-31 새 세션에서 Read·`cat` 으로 확인).
검색만 했거나 새 파일을 만들 때처럼 아직 안 불려 왔으면 **고치기 전에 그 `CLAUDE.md` 를 먼저 읽는다.** 새 규칙·함정도 해당 폴더 파일에 적고, 여러 폴더에 걸치거나 폴더를 열기 전에 알아야 하는 것만 여기에 둔다.

| 폴더 | 무엇 | 전용 안내에 있는 것 |
|---|---|---|
| `packages/react` | `@bestow-ui/react` 테마 + 컴포넌트 | [내부 구조·컴포넌트 작성 규칙·스토리·테스트 함정](packages/react/CLAUDE.md) |
| `apps/storybook` | Storybook 10(Pages `/storybook/`), llms.txt·AI 규칙 파일 생성 | [문서 구성·Context7·시각 회귀 기준 이미지](apps/storybook/CLAUDE.md) |
| `apps/site` | 소개 사이트(Pages 루트, Next.js 정적 export) | [쪽별 데이터·OG 이미지·날짜·검색 메타·도메인·DNS](apps/site/CLAUDE.md) |
| `apps/playground` | Next.js 예제 앱(Pages `/playground/`), E2E, 성능 측정 | [E2E 함정(site 와 공통)·perf](apps/playground/CLAUDE.md) |
| `examples` | StackBlitz·`create-next-app` 예제(npm 배포본만 씀) | [예제별 규칙](examples/CLAUDE.md) |
| `.github` | CI·배포 워크플로, main ruleset | [워크플로별 동작·필수 검사·함정](.github/CLAUDE.md) |

여러 폴더를 함께 고치는 일:

- **새 컴포넌트·공개 API 변경** → `packages/react`(규칙·`ssr`·`form-contract` 테스트), `apps/storybook`(guides·`componentA11y.ts`·`docs/ai/bestow-ui.md`·`context7.json`),
  `apps/playground`(사용 예·E2E·`/perf`), 한국 키트면 `apps/site`(`components/kit.ts`) 의 안내를 모두 읽는다.
- **korean-utils 함수 변경** → `apps/site`(`korean-utils/guides.ts` 의 코드 예시를 E2E 가 계산해 비교).
- **토큰 변경** → 아래 함정의 토큰 항목 + `packages/react`(contract 이름 목록).
- **워크플로 job 이름·Playwright 버전** → `.github` + `apps/storybook`(시각 회귀 이미지 태그).

그 밖의 패키지:

- `tokens/` @bestow-ui/tokens — 원시 디자인 토큰 (palette, space, radius, font*, shadow, duration, zIndex,
  lightColors/darkColors). 의존성 없음. tsup 빌드.
- `icons/` @bestow-ui/icons — SVG → React 아이콘. svg/*.svg 가 원본, src/generated/icons.ts 는 생성물(커밋함).
  기본 세트는 Lucide(ISC) — LICENSE 유지 필수.
- `korean-utils/` @bestow-ui/korean-utils — 한국 서비스 서식·검증 순수 함수(전화·사업자·법인·주민번호·카드·계좌·금액·한국어 날짜·주소 참고항목·마스킹) + 은행 목록 `KOREAN_BANKS`(금융결제원 코드 — 합병·이름 변경 때 minor 로 갱신). 의존성 없음,
  프레임워크 무관(React 없이도 씀 — 본체로 들어오는 통로). react 가 같은 이름을 shared.ts 에서 다시 export
  (shared.test.ts 가 같은 함수인지 확인). 공개 이름 목록은 src/index.test.ts 가 고정. 0.x, 공휴일은 넣지 않는다.
- `react/` @bestow-ui/react — 테마 + 컴포넌트. tokens, icons, korean-utils, Radix primitives, vanilla-extract 에 의존.

### 아이콘 추가

`packages/icons/svg/<kebab-case>.svg`(viewBox 0 0 24 24, `<g>` 없이 평탄한 도형) 를 넣고
`pnpm --filter @bestow-ui/icons generate` → `src/generated/icons.ts` 도 커밋 대상. CI 가 생성물 불일치를 실패 처리한다.

## 명령어

pnpm 은 corepack 으로 실행한다 (`packageManager: pnpm@11.28.2`). 셸에 pnpm 이 없으면 `corepack enable`.

```bash
pnpm install
pnpm storybook                       # http://localhost:6006
pnpm build                           # packages/* (tokens → icons → react 순서)
pnpm typecheck                       # react/storybook 의 typecheck 는 의존 패키지 dist 가 필요 → build 먼저
pnpm test                            # vitest (icons, react) — jsdom 단위 테스트
pnpm test:coverage                   # 커버리지(react·korean-utils). 스토리는 포함하지 않는다. CI 는 보고만 하고 실패 기준 없음
pnpm test:stories                    # 모든 스토리를 브라우저(로컬은 시스템 Chrome)에서 라이트·다크로 렌더링 + axe. build 먼저
                                     # (vitest project storybook-light / storybook-dark — `--project storybook-dark` 로 하나만)
                                     # 다른 브라우저: STORYBOOK_BROWSERS=webkit (쉼표로 여럿, 기본 chromium). E2E 는 E2E_BROWSERS=webkit
                                     # WebKit·Firefox 는 `pnpm --filter @bestow-ui/storybook exec playwright install webkit firefox` 로 받는다
pnpm test:visual                     # 스크린샷 비교 (build-storybook 먼저). 기준 이미지는 Linux 것만 — apps/storybook/CLAUDE.md 참고
pnpm lint                            # ESLint (typescript-eslint, react-hooks, jsx-a11y, storybook)
pnpm format / pnpm format:check      # Prettier (작은따옴표, 세미콜론, trailing comma, 120자). *.md 는 제외
pnpm size                            # size-limit (.size-limit.json). build 먼저. 전체(87 kB, 큰 회귀만 — 2026-12-11 80 → 87, 조합과 같은 +10%)·Button 하나·대표 조합
                                     # (앱 기본·폼·오버레이·한국 키트 — 현재 +10% 한도). 조합 한도를 넘으면 원인을 먼저 찾고, 올릴 땐 사용자와 결정
pnpm build-storybook
pnpm playground                      # http://localhost:3000 (packages 를 build 한 뒤. dist 를 쓰므로 패키지 수정 후 다시 build)
pnpm build-playground
pnpm site / pnpm build-site          # 소개 사이트 dev(http://localhost:3002/) / 정적 export(apps/site/out)
pnpm test:perf                       # 성능 측정(상호작용·로딩, 3회 중앙값 표). build + build-playground + build-site 먼저. UI 를 바꿨으면 돌려 완료 보고에 적는다
pnpm test:e2e                        # playground(3107) + 소개 사이트(3108) E2E (build + build-playground + build-site 먼저). 로컬은 시스템 Chrome
pnpm --filter @bestow-ui/icons generate
pnpm changeset                       # 변경 내역 기록 (대화형) — 비대화형이면 .changeset/<이름>.md 를 직접 작성
```

### 검증 (변경 후 항상)

```bash
pnpm lint && pnpm format:check && pnpm build && pnpm size && pnpm typecheck && pnpm test && pnpm test:stories \
  && pnpm build-storybook && pnpm build-playground && pnpm build-site && pnpm test:e2e && rm -rf apps/storybook/storybook-static
```

### 브라우저 점검 (UI 를 바꿨을 때)

반복되는 확인(콘솔·hydration 오류, axe, portal 색, 키보드)은 `apps/playground/e2e` 에 테스트로 둔다 — 새 상호작용을 playground 에
추가하면 E2E 도 함께 추가한다. 일회성 확인만 아래처럼 scratchpad 스크립트로 한다.
시스템 Chrome 이 있으면 scratchpad 에 `playwright-core` 를 설치해(브라우저 다운로드 없음) `chromium.launch({ channel: 'chrome' })` 로
playground(`pnpm --filter @bestow-ui/playground start` 또는 `exec next dev`)를 열고 콘솔 경고·hydration 경고·portal 색을 확인한다.
애니메이션 중에 찍으면 흐리게 나오므로 열고 300~400ms 기다린 뒤 측정·스크린샷한다.
사용자가 이미 `pnpm playground`(포트 3000)를 띄워 두었을 수 있다 — Next.js 는 같은 폴더에서 dev 서버를 하나만 허용하므로
새로 띄우지 말고 그 서버를 사용한다 (사용자 프로세스를 종료하지 않는다).

## 배포

지원 범위(브라우저·React·Next.js)·버전 정책·배포 주기·이전 major 지원은 `SUPPORT.md`, 보안 신고는 `SECURITY.md` — CI 범위나 정책이 바뀌면 함께 고친다.

1. 변경과 함께 `.changeset/<이름>.md` 커밋 (형식: frontmatter 에 `"@bestow-ui/react": minor` 등).
2. main 에 머지되면 release.yml 이 "chore: version packages" PR 을 만든다.
3. 그 PR 을 머지하면 changesets 가 npm 에 배포 + git 태그 + GitHub Release.
   **버전 PR 은 정기 배포일(격주 목요일, 2026-11-19 부터 — SUPPORT.md)에만 머지한다.** 보안·심각한 버그만 예외로 바로. 작업이 끝나면 다음 배포일을 함께 알린다.
   **배포일에 다른 PR 을 버전 PR 바로 뒤에 머지하지 않는다** — 먼저 머지한 쪽의 Release 실행이 끝난 뒤에 머지한다. 2026-12-03 에 버전 PR #35 와 Dependabot #50 을
   16초 간격으로 머지하자, 두 번째 실행이 방금 올라간 korean-utils 0.5.1 을 registry 에서 아직 보지 못하고 다시 올리려다 `E409 Cannot publish over previously staged version` 으로 실패했다(배포 자체는 정상).

버전 규칙(react·tokens 1.0 이후, semver): 기존 이름·타입·CSS 변수를 바꾸거나 지움 = **major**, 새 컴포넌트/기능/prop = minor,
버그·내부 변경 = patch. 이름을 바꿀 때는 위 "작업 규칙" 의 deprecated 절차를 먼저 minor 로 배포한다. icons·korean-utils 는 아직 0.x(기능 = minor).

## 꼭 알아야 할 함정 (여러 폴더에 걸친 것 — 폴더 전용 함정은 각 폴더 CLAUDE.md)

- **pnpm 11 필수.** pnpm 10 의 `publish` 는 npm Trusted Publishing(OIDC)을 지원하지 않는다. pnpm 11 은
  `pnpm-workspace.yaml` 에서 `onlyBuiltDependencies` 대신 `allowBuilds` 를 쓰고, 기본으로 **올라온 지 24시간 미만인 패키지를
  거부(minimumReleaseAge)** 한다 → 방금 나온 버전 설치가 실패하면 이 정책 때문이다.
- **npm 인증은 토큰 없이 OIDC.** 각 패키지의 npm Trusted Publisher 설정: `Dev-BestOW` / `BestOW-UI` / `release.yml` /
  Environment 비움 / **"Direct publishing" 체크 필수** (2026-09-03 이후 생성 설정은 기본이 stage publish 만 허용 →
  `E403 OIDC permission denied for this action`). 설정은 수정 불가, 삭제 후 재생성.
- **새 패키지를 추가하면** npm 에 패키지가 없어 Trusted Publisher 를 설정할 수 없다. 첫 버전은 사용자가 로컬에서
  `npm login` 후 직접 배포하고, 그 다음 Trusted Publisher(Direct publishing 체크)를 만든다. (icons 0.1.0 이 이렇게 배포됨)
  **그 패키지를 의존하는 react 버전 PR 보다 먼저** 배포해야 한다 — 늦으면 release.yml 의 `changeset publish` 가 새 패키지를 OIDC 로 올리려다
  실패하고, react 가 npm 에 없는 버전을 의존하게 된다. 새 패키지는 changeset 없이 package.json 의 첫 버전(0.1.0)으로 직접 배포한다(korean-utils).
- `@bestow` 스코프는 다른 회사(Bestow Inc) 소유라 쓸 수 없다. 스코프는 `@bestow-ui`.
- GitHub Actions 로그는 사용자의 gh 인증으로 읽는다(`gh run view <run id> --log`, 2026-12-31 확인). 배포 실패 시 추측으로 고치지 말고 **"Create release PR or publish" 단계 로그**부터 본다.
  gh 인증이 없는 셸이면(공개 API 로는 상태와 annotation 만 보임) 사용자에게 그 로그를 붙여 달라고 요청한다.
- **토큰 값·이름을 바꾸면 Figma 라이브러리도 맞춘다** — `scripts/generate-figma-tokens.mjs` 로 JSON 을 만들어 use_figma 로 적용(`docs/FIGMA.md`). Figma Starter 요금제라 Color 는 라이트 모드만, 글꼴은 Noto Sans KR.
- npm 배포를 실행하는 명령(`changeset publish`, `pnpm publish` 실제 실행)은 Claude 가 실행하지 않는다.
- **vanilla-extract 는 `.css.ts` 를 평가할 때 Storybook 의 alias 를 거치지 않고 `packages/tokens/dist` 를 읽는다.**
  토큰 값을 바꾸면 `pnpm build` 를 해야 Storybook·스토리 테스트에 반영된다 (JS import 는 src alias).
  **그래도 단위 테스트에 옛 토큰이 보이면 `rm -rf node_modules/.vitest-cache`** — vitest 5 의 모듈 캐시(루트)가 `.css.ts` 변환 결과를
  그 파일 내용으로만 구분해, tokens dist 가 바뀐 것을 모른다(2026-10-23 info 추가 때 contract.test 가 실패). CI 는 캐시가 없어 괜찮다.
- ESLint 는 9.x 를 쓴다 — `eslint-plugin-jsx-a11y` 가 아직 ESLint 10 을 지원하지 않는다.
- 테스트가 너무 쉽게 통과하면 의심한다 — 구현을 망가뜨려도 통과한다면 테스트가 그 상황을 만들지 못한 것(DatePicker 덮어쓰기 사례).
- React 18 로 테스트할 때 react 패키지만 18 로 바꾸면 Radix·icons 가 19 를 물어 두 벌이 섞인다("Objects are not valid as a React child"). pnpm overrides 로 전체를 맞춘다(ci.yml react18).
  `pnpm-workspace.yaml` 에는 보안 경고용 `overrides:` 블록이 **맨 끝**에 있고 react18 job 이 그 아래에 줄을 덧붙인다 — 블록을 옮기거나 그 뒤에 다른 키를 두면 그 job 이 깨진다(상위 패키지가 고친 버전을 쓰면 항목을 지운다).
- 이 Mac(macOS 27)에서는 Playwright Firefox 가 "Could not find profile folder" 로 실행되지 않는다(샌드박스와 무관) — Firefox 는 CI(Linux)에서 확인한다.
