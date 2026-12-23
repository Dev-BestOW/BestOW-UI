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

## 구조

```
packages/
  tokens/   @bestow-ui/tokens  원시 디자인 토큰 (palette, space, radius, font*, shadow, duration, zIndex,
                               lightColors/darkColors). 의존성 없음. tsup 빌드.
  icons/    @bestow-ui/icons   SVG → React 아이콘. svg/*.svg 가 원본, src/generated/icons.ts 는 생성물(커밋함).
                               기본 세트는 Lucide(ISC) — LICENSE 유지 필수.
  korean-utils/ @bestow-ui/korean-utils  한국 서비스 서식·검증 순수 함수(전화·사업자·법인·주민번호·카드·계좌·금액·한국어 날짜·주소 참고항목·마스킹) + 은행 목록 `KOREAN_BANKS`(금융결제원 코드 — 합병·이름 변경 때 minor 로 갱신). 의존성 없음,
                               프레임워크 무관(React 없이도 씀 — 본체로 들어오는 통로). react 가 같은 이름을 shared.ts 에서 다시 export
                               (shared.test.ts 가 같은 함수인지 확인). 공개 이름 목록은 src/index.test.ts 가 고정. 0.x, 공휴일은 넣지 않는다.
  react/    @bestow-ui/react   테마 + 컴포넌트. tokens, icons, korean-utils, Radix primitives, vanilla-extract 에 의존.
apps/
  storybook/ (private)         Storybook 10. packages/*/src 의 스토리 + apps/storybook/stories(Introduction.mdx, guides/ — 언제 무엇을 쓰나(데이터 choosing.ts)·화면 패턴(Patterns.mdx), Design Tokens,
                               Theme Builder, Icons, accessibility/ — KWCAG 2.2 대응 문서(데이터 kwcag.ts + Kwcag.mdx),
                               컴포넌트별 키보드·스크린리더 문서(데이터 componentA11y.ts + ComponentA11y.mdx)).
                               사이드바: Introduction → Foundations → Accessibility → Guides → Layout → Components → Korean Kit.
                               새 컴포넌트·API 가 생기면 guides 의 선택 기준·패턴 코드도 맞춘다(MDX 의 링크는 index.json 으로 검사, axe 는 직접).
                               guides/TanStackTable — TanStack Table(@tanstack/react-table, storybook devDependency 만)과 Table 을 잇는 예시 스토리 + 문서. Table·Pagination·Checkbox API 가 바뀌면 함께 고친다(play 테스트가 잡는다).
                               vite alias 로 dist 가 아닌 각 패키지 src 를 바로 본다.
                               Pages 의 /storybook/ 에 배포한다(루트는 apps/site). 문서·README 의 Storybook 링크는 `https://bestow-ui.com/storybook/?path=…`.
                               검색·링크 미리보기: 페이지 제목은 main.ts 의 `title`, 설명·OG 태그는 .storybook/manager-head.html(스토리 단독 화면 iframe.html 은 preview-head.html 의 `noindex, indexifembedded` — 구글이 중복 쪽으로 잡았다, assemble-pages.sh 가 확인), 이미지는 apps/site/public/og.png
                               (`node scripts/generate-og.mjs home` — 히어로 이미지·소개 문구가 바뀌면 다시 만든다). 주소는 배포 주소를 직접 적었다(Pages 경로가 바뀌면 함께 고친다).
                               public/llms.txt(직접 작성)·llms-full.txt(build 때 scripts/generate-llms.mjs 가 README·props 정의·choosing·componentA11y 로 생성,
                               커밋 안 함)를 Pages 루트에도 복사해 배포(scripts/assemble-pages.sh) — AI 코딩 도구용. 컴포넌트 props 의 JSDoc 이 곧 그 문서다.
                               사용자가 프로젝트에 넣는 규칙 파일은 `docs/ai/bestow-ui.md`(직접 작성) → 같은 스크립트가 `ai/bestow-ui.md`·Cursor 용 `.mdc` 로 내보내 Pages `/ai/` 에 배포.
                               규칙에 적은 컴포넌트·함수 이름이 dist export 에 없으면 빌드 실패 — **공개 이름을 바꾸거나 컴포넌트를 더하면 이 파일도 고친다**.
                               Context7(AI 도구 문서 검색, /dev-bestow/bestow-ui)은 루트 `context7.json` 을 읽는다 — 내부 문서 제외 목록(기본값 + ROADMAP·CLAUDE.md 등, 적으면 기본값을 대체하므로
                               기본값도 함께 적음)과 rules(위 규칙 파일의 요약, 한 줄 255자·하나라도 거절되면 전부 빠짐). 새 내부 문서를 만들거나 규칙 파일·공개 이름을 바꾸면 함께 고친다.
  site/ (private)              Pages 루트의 소개 사이트(Next.js 16 정적 export, basePath 기본 '' — SITE_BASE_PATH, 배포는 configure-pages 의 base_path). 패키지 dist 를 쓴다.
                               첫 화면 데모(KitDemo — 한국 키트 입력 + 대표색 바꾸기), 링크 미리보기 메타(layout.tsx metadata)·public/og.png·app/sitemap.ts(guides·kitPages 로 생성).
                               문서 쪽은 쪽마다 다른 OG 이미지 `public/og/<경로>.png`(seo.ts `ogImagePath`, 네이버: 되풀이되는 이미지는 대표 이미지로 안 쓰일 수 있음) — 빌드된 쪽의 h1·이동 경로를
                               scripts/og-page.html 로 찍어 커밋한다. **문서 쪽 제목을 바꾸거나 쪽을 더하면 `pnpm build-site && node scripts/generate-og.mjs pages`**(찍은 제목은 og-manifest.json — landing E2E 가 h1 과 비교해 잡는다).
                               파비콘은 PNG(icon-96.png)·favicon.ico — public/icon.svg 에서 `node scripts/generate-favicons.mjs`(구글 형식 목록에 SVG 없음).
                               /korean-utils/ — korean-utils 함수 문서(데이터 korean-utils/guides.ts, 직접 입력 Try.tsx, 쪽 메타 seo.ts). 코드 예시의 `호출; // 결과`
                               줄은 E2E 가 실제로 계산해 비교한다 — 함수 동작을 바꾸면 guides 도 고친다. 참고 표(Tables.tsx — 주민번호 뒷자리 첫 숫자·은행 코드)는 함수·KOREAN_BANKS 로 만들고, 은행 표 기준 달 `bankCodesCheckedAt` 은 bank.ts 주석과 같아야 한다(단위 테스트). 새 함수가 생기면 guides 에 쪽을 더한다.
                               /components/ — 한국 키트 14쪽 정적 문서(글은 components/kit.ts, props·키보드·스크린리더·선택 기준은 빌드 때 source.ts 가 react 소스·componentA11y·choosing 에서 읽음 —
                               못 찾으면 빌드 실패, 데모 Demo.tsx 는 오늘 고정·가짜 주소 공급자). **새 한국 키트 컴포넌트는 kit.ts 에도 넣고**, 동작·문구를 바꾸면 kit.ts 글도 고친다.
                               /changelog/ — 변경 기록(app/changelog: 빌드 때 packages/*/CHANGELOG.md 를 읽고 배포 날짜는 git 태그 `@bestow-ui/<패키지>@<버전>` 의 커밋 날짜 —
                               태그 없는 첫 버전은 CHANGELOG 에 그 제목이 들어간 커밋). 얕은 git 기록이면 빌드가 멈추므로 사이트를 빌드하는 job(ci.yml e2e·storybook.yml)은
                               `fetch-depth: 0`. 커밋 해시·"Updated dependencies" 는 빼고, 마크다운은 Markdown.tsx 가 쓰는 문법만 그린다 — changeset 에 새 문법(표·이미지)을 쓰면 여기도 고친다.
                               "만든 과정" 블로그 글 링크(jiwon-seok.com — 키트·함수 문서·변경 기록 쪽 아래): 데이터 app/blog.ts(쪽 경로 → 글, 제목은 블로그 프론트매터 title 그대로), 절은 BlogPosts.tsx.
                               글을 더하거나 빼면 그 쪽 `modified`(변경 기록은 `linkedAt`)를 그날로(blog.test.ts), E2E blog.spec.ts 가 글 주소 200 을 실제로 요청해 확인(chromium 만).
                               /design-system/ — 디자인 시스템 소개 글(데이터 design-system/data.ts, 고치면 `designSystemDates.modified` 를 그날로). 개념은 어느 디자인 시스템에나 맞게, BestOW UI 이야기는 마지막 절에만.
                               /compare/ — 다른 라이브러리 비교(데이터 compare/data.ts, 칸마다 공식 문서 근거·확인한 날짜 — 루트 README 비교 표와 함께 고친다).
                               JSON-LD(structured-data.tsx): 첫 화면 WebSite(구글 사이트 이름)·SoftwareSourceCode, 문서 쪽 TechArticle + BreadcrumbList(화면 Breadcrumb 과 같은 Crumb[]). 날짜는 데이터 파일의 상수
                               (kitDates·guideDates·checkedAt) — 같은 값을 머리의 `DocDates`(게시·마지막 수정, 구글: 보이는 날짜 = 구조화 데이터, E2E `expectVisibleDates`)도 쓴다. **글을 고치면 modified 를 그날로**(함수·한국 키트 문서는 한 쪽만 고치면 guides.ts·kit.ts 그 항목의 `modified` — 고치지 않은 쪽 날짜는 올리지 않는다. 키트 쪽은 소스에서 읽는 props·접근성 절이 바뀌어도 고친 것). GEO 점검은 docs/GEO-CHECK.md(한 달에 한 번).
                               검색 메타는 제목 40자·설명 80자 이내(네이버 권장, seo.ts `pageTitle` 이 " — BestOW UI" 를 들어갈 때만 붙임, kit.ts `metaDescription`) — landing E2E 가 모든 쪽을 검사.
                               **옛 Storybook 주소 넘겨주기**: 2026-11 까지 루트가 Storybook 이라 README·npm·블로그에 `dev-bestow.github.io/BestOW-UI/?path=…` 가 남아 있다(GitHub 가 bestow-ui.com 같은 경로로 301) —
                               layout.tsx 의 beforeInteractive 스크립트가 `?path=`·`?id=`·`?viewMode=` 를 /storybook/ 으로, public/iframe.html 이 옛 스토리 단독 주소를 넘긴다.
                               e2e/ — Playwright(`pnpm --filter @bestow-ui/site test:e2e`, 포트 3108): e2e/serve.mjs 가 out 을 Pages 와 같은 경로·gzip 으로 띄우고(성능 측정도 이 서버 — 압축을 빼면 LCP 가 부푼다)
                               /storybook/ 에는 가짜 Storybook(e2e/fixtures)을 둔다 — 넘겨주기·axe(라이트·다크)·데모·320px 리플로.
                               문서 링크는 `links.ts` 의 storybookHref 로(Storybook 은 Next.js 앱 밖이라 일반 링크).
  playground/ (private)        Next.js 16 App Router 예제 앱. alias 없이 패키지 dist 를 그대로 써서 실제 설치와 같은 조건으로
                               SSR·서버 컴포넌트·portal 테마를 확인한다 (packages 를 먼저 build 해야 함). 헤더에 다크/브랜드 토글.
                               `PLAYGROUND_BASE_PATH` 가 있을 때만 정적 export(+basePath) — Pages 배포용. 평소엔 일반 서버 모드.
                               /orders 는 파일럿 화면(주문 관리 — 여러 컴포넌트를 함께 쓰는 실전 예, docs/archive/PILOT-FINDINGS.md).
                               e2e/ — Playwright E2E(`pnpm test:e2e`, 포트 3107): 콘솔·hydration 오류 0(fixtures 의 자동 검사),
                               mobile.spec.ts 는 `<브라우저>-mobile` 프로젝트(Pixel 7·iPhone 15, 터치·좁은 화면)에서만 — 탭 조작·리플로(가로 스크롤 없음),
                               axe(라이트·다크+브랜드), portal 테마, 키보드 시나리오, 서버 컴포넌트에서 부른 함수.
                               perf/ — 성능 측정(`pnpm test:perf`, README.md): /perf(큰 목록·표·달력, 메뉴 밖)의 상호작용 반응 시간(Event Timing)과
                               사이트·playground 대표 쪽 LCP·CLS·TBT 를 CPU 4배 느리게 잰다. CI 는 perf.yml(PR·base 번갈아 5회 → 코멘트, base 보다 분명히 느리면 `Performance limits` 실패 — 규칙 perf/gate.mjs·README).
                               **새 컴포넌트·목록을 다루는 컴포넌트는 /perf 와 measure.mjs 의 INTERACTIONS 에 넣는다**, 완료 보고에 바뀐 값을 적는다.
examples/
  next-starter/                `create-next-app --example` 로 받는 Next.js 템플릿(26번): 3단계 가입·로그인·내 정보, react-hook-form + zod.
                               lib/schemas.ts 를 클라이언트·서버 액션이 함께 씀, 저장소·세션·인증번호는 예제용(⚠️ 주석). npm 배포본만. CI 밖 — 바꾸면 build + 브라우저로 흐름 확인.
  shadcn-starter/              StackBlitz 예제(Vite + Tailwind v4 + shadcn/ui Button·Card 를 줄여 옮김) 위에 한국 키트 입력만 얹음. vite-starter 와 같은 규칙(npm 배포본만).
                               src/bestow-theme.ts 가 shadcn 변수 → ThemeProvider overrides. 설명은 Storybook Guides/ShadcnKoreanKit.mdx(25번).
  vite-starter/                StackBlitz 로 바로 여는 예제(Vite + React). 워크스페이스 밖 — npm 에 배포된 @bestow-ui/react 를 설치한다
                               (아직 배포 안 된 API 를 쓰면 안 됨). README 의 "StackBlitz 에서 바로 써 보기" 링크가 여기를 연다.
.github/
  actions/setup/               pnpm + Node(.nvmrc=22) + pnpm install 공통 composite action
  rulesets/main.json           main ruleset 정의(PR 필수·squash 만·필수 검사 10개·삭제/force push 금지, 우회: 관리자·release App). GitHub 에는
                               `scripts/apply-repo-settings.sh <App ID>` 로 적용(병합 설정 — squash 만·PR 제목·브랜치 자동 삭제·auto-merge — 도 함께). 사용자가 실행한다
  pull_request_template.md     PR 제목 = 커밋 제목 안내 + 기여자 확인 + 메인테이너 확인(changeset·시각 회귀·접근성 문서·공개 이름·사이트 문서·검색 메타)
  workflows/ci.yml             PR·main, job 8개가 나란히(visual.yml 마지막 job·perf.yml 의 Performance limits 와 합쳐 필수 검사 10개. 2026-11-20 — 한 줄로 돌던 7분 → 약 4분): check(아이콘 생성물 확인 → lint → format:check → build → size → typecheck → test)
                               + stories(matrix chromium·webkit·firefox — test:stories 브라우저 렌더링 + axe 라이트·다크, chromium 은 build-storybook 도)
                               + e2e(matrix 같은 3개 — build-playground → build-site → test:e2e) + react18(pnpm overrides 로 React 18 만 쓰게 한 뒤 react 패키지 typecheck·test).
                               stories·e2e 는 Playwright Docker 이미지(`--user 1001`, 브라우저 설치 없음). 시각 회귀는 Chromium 만(visual.yml).
                               **job 이름 = main ruleset 필수 검사** — 바꾸면 .github/rulesets/main.json + 스크립트 재실행
  workflows/visual.yml         PR·main: Playwright Docker 이미지에서 모든 스토리 라이트·다크 스크린샷 비교. 봇 커밋은 App 토큰(release.yml 과 같은 App)으로 push.
                               기계 2대로 나눔(`Screenshots (1/2)`·`(2/2)`, `--shard`) — 새로 찍은 이미지는 shard 마다 artifact, 마지막 job `Storybook screenshots`(필수 검사)가
                               모아 한 번에 커밋(update 는 폴더를 비우고 모음 — 지운 스토리 정리). shard 가 하나라도 실패하면 커밋 안 함.
                               **artifact 로 올릴 폴더 이름을 점(.)으로 시작하지 않는다** — upload-artifact 가 숨김으로 보고 건너뛰어, update 가 기준 이미지를 모두 지운 커밋을 만든 적이 있다(2026-11-21)
                               새 스토리(기준 이미지 없음)는 자동 생성 → main push 면 봇이 커밋(--update-snapshots=missing).
                               기존 화면이 바뀌면 실패 → 수동 실행 + update 체크 → 기준 이미지 갱신 후 그 브랜치에 봇이 커밋.
                               update 실행은 별도 concurrency 그룹이라 도중에 push 가 와도 취소되지 않고, 커밋 시 브랜치가 앞서 있으면 rebase 후 push
  workflows/perf.yml           PR: 성능 측정(apps/playground/perf)을 base 와 같은 기계에서 번갈아 재 PR 코멘트 하나로 보고(push 마다 갱신). 측정은 Playwright 이미지 job,
                               판정·코멘트는 일반 러너 job `Performance limits`(필수 검사 — base 보다 분명히 느리거나 측정이 실패하면 실패, `perf-regression-ok` 라벨로 허용). base 폴더는 `perf-base`(점으로 시작하지 않음)
  workflows/size.yml           PR: 번들 크기를 base 와 비교해 PR 코멘트 하나로 보고(push 마다 갱신, scripts/size-report.mjs).
                               보고만 하고 실패하지 않음(한도 검사는 ci.yml). 포크·Dependabot PR 은 Summary 에만(토큰이 읽기 전용). 버전 PR 은 건너뜀
  dependabot.yml               보안 업데이트 PR 만(npm·github-actions, open-pull-requests-limit 0 으로 버전 올리기 PR 은 끔), 커밋 접두어 ⬆️.
                               Settings 의 Dependabot security updates 가 켜져 있어야 한다. **packages/*/package.json 의 dependencies 를 바꾼 PR 은
                               changeset(patch)을 더해 머지**(안 하면 npm 에 안 나감). 못 고치는 경고는 pnpm-workspace.yaml 끝 overrides 로
  workflows/release.yml        main: changesets/action — 버전 PR 생성 또는 npm 배포 (OIDC)
  workflows/storybook.yml      main: 소개 사이트(루트) + Storybook(/storybook/) + playground(/playground/) 를 GitHub Pages 로 배포.
                               방문 통계(Cloudflare Web Analytics, 쿠키 없음 — SECURITY.md)는 저장소 변수 CF_WEB_ANALYTICS_TOKEN 이 있을 때만 이 배포 빌드에 들어간다
                               (apps/site·playground 의 app/analytics.tsx, .storybook/main.ts managerHead). 로컬·CI·E2E 빌드에는 없다(site E2E 가 확인)
                               (scripts/assemble-pages.sh 가 폴더를 모으고 빠진 파일이 있으면 실패)
                               IndexNow(scripts/indexnow.mjs, 의존성 없음): build job 이 배포 전 지금 떠 있는 sitemap 과 새 sitemap 을 비교해 바뀐 주소(새로 생김·없어짐·`lastmod` 바뀜)를 고르고,
                               deploy 뒤 네이버·api.indexnow.org 에 보낸다(실패해도 경고만). sitemap `lastmod` 는 문서 쪽의 "마지막 수정"(kit·guides·compare·changelog 날짜 — E2E 가 JSON-LD 와 같은지 확인)이고
                               날짜 없는 목록 쪽에는 달지 않는다 — **빌드 날짜를 달면 매 배포 모든 쪽을 보낸다**. 키 파일 `apps/site/public/<KEY>.txt`(공개 값, 바꾸면 스크립트·assemble-pages.sh·uptime-check 도)
                               → https://bestow-ui.com/ , …/storybook/ , …/playground/ (사용자 도메인 — 아래 함정 "bestow-ui.com")
                               /.well-known/security.txt(원본 apps/site/public, RFC 9116 — **Expires 를 해마다 1년 안쪽으로**, site E2E 가 30일 남으면 실패)는 숨김 폴더라
                               upload-pages-artifact 의 `include-hidden-files: true` 로 올린다. 다른 숨김 파일이 섞이면 assemble-pages.sh 가 배포를 멈춘다
  workflows/uptime.yml         6시간마다 + 수동: scripts/uptime-check.mjs(의존성 없음)로 배포된 사이트 감시 — 주요 쪽 200·옛 주소·http·www 301·인증서 14일·security.txt 30일.
                               실패하면 GitHub 가 메일로 알린다(결과 표는 실행 Summary). 60일 동안 커밋이 없으면 예약 실행이 멈추니 Actions 에서 다시 켠다
```

### react 패키지 내부

- `src/theme/contract.css.ts` — `vars`(createGlobalThemeContract, **변수 이름 고정 `--bestow-<경로 kebab>`, 공개 API**)와
  `themeClass.light/dark`. `:root` 에 라이트 기본값. `ThemeTokens` 타입.
  기본 화면을 바꾸지 않고 새 토큰을 minor 로 낼 때는 **선택 토큰**(CSS 변수를 정의하지 않고 쓰는 곳에서 `fallbackVar` 로 기존 토큰을 따름 — 기존 토큰을 덮어쓴 설정도 계속 따른다)으로
  내고 major 에서 기본값을 준다. `color.border.input`·`inputHover`·`control` 이 1.x 에 이렇게 나왔다가 2.0 에서 기본값이 됐다(지금 선택 토큰은 없음).
- `src/theme/presets.ts` — `strongInputBorders`(2.0 기본 테두리와 같은 값, deprecated — 3.0 에서 제거). 2.0 에 모으는 변경은 `docs/MIGRATION-2.0.md`.
- `src/theme/createTheme.ts` — `createTheme(...inputs)`(common/light/dark 깊은 병합 → `BestowTheme`), `themeToStyle`(assignInlineVars).
- `src/theme/color.ts` — `createIntentColors(intent, hex)`: OKLCH 로 라이트·다크 intent 색 세트 생성, WCAG 대비 4.5 보장. `contrastRatio`.
- `src/theme/ThemeProvider.tsx` — `<ThemeProvider theme overrides>`: `data-theme` + 테마 클래스 + 오버라이드 인라인 CSS 변수.
  `theme="system"`(`ThemeMode` — 공개 `ThemeName` 은 light/dark 그대로)은 `useSystemTheme`(useSyncExternalStore + matchMedia)로 OS 설정을 따른다.
  서버·hydration 첫 렌더는 OS 를 몰라 `systemThemeClass`(CSS 미디어쿼리) + `data-theme="system"` + 오버라이드를 라이트·다크 둘 다 적은 `<style>` 로 그린다 → 깜빡임 없음
  (E2E `theme.spec.ts` 가 JS 끈 페이지로 확인). 테마 클래스마다 `color-scheme` 을 준다(ThemeProvider.css.ts).
  `theme` 생략 시 바깥 모드 상속, `overrides` 는 바깥과 병합(안쪽 우선). `useTheme()`,
  `usePortalProps()`(portal 요소용 className+style — 오버라이드까지 적용).
- `src/index.ts` = `shared.ts`(서버 컴포넌트에서도 쓰는 순수 함수·값 + hook 없는 표시용 컴포넌트: createTheme, vars, 서식·날짜 함수, en,
  Typography·Stack·Grid·Container·Card·Badge·Divider·Progress·Skeleton·DescriptionList·VisuallyHidden·FormField, focusField, media) + `client.ts`(`'use client'` — 나머지 컴포넌트·hook).
  ESM 빌드는 둘을 `dist/shared.js`·`dist/client.js` 로 나눠 함수가 클라이언트 참조가 되지 않게 한다(tsup.config.ts 주석 참고, CJS 는 한 파일).
  **새 순수 함수와 hook(useId 제외)·Context·Radix·이벤트 핸들러·useMessages 가 없는 표시용 컴포넌트는 shared.ts, 나머지 컴포넌트는 client.ts** 에서
  export 한다. 같은 이름을 양쪽에서 export 하면 안 된다(Next.js 에서 이름이 모호해져 사라짐). `src/shared.test.ts` 가 shared 의 import 그래프에
  클라이언트 전용 코드가 없는지·이름 중복이 없는지 검사한다 — shared 컴포넌트에 hook 을 더해야 하면 client.ts 로 옮긴다(옮기면 서버 컴포넌트 사용자의 `as` 가 깨질 수 있어 신중히).
  playground 첫 페이지(서버 컴포넌트)가 함수를 서버에서 부르고, 서버 함수를 Card `as` 로 넘겨 빌드로 확인한다.
- `src/components/<Name>/` — `<Name>.tsx`, `<Name>.css.ts`, `<Name>.stories.tsx`, `<Name>.test.tsx`, `index.ts`.
- `src/styles/animations.css.ts` — 공용 keyframes, `reducedMotion` 미디어쿼리.
- `src/styles/cssLayer.ts` — 2.0: 모든 CSS 를 `@layer bestow` 로 감싸는 함수(앞에 `@layer base, bestow;`). 빌드(tsup `dist/index.css`)와
  Storybook(`.storybook/main.ts` Vite 플러그인)이 같은 함수를 써 화면이 같다 — 레이어 밖 사용자 CSS 가 항상 이긴다. 확인: 스토리 Theming `CssLayer`·E2E `css-layer.spec.ts`.
  가이드는 `stories/guides/CssLayers.mdx`(Tailwind 와 함께 쓰기). 레이어 이름 `bestow` 는 공개 API.
- `src/i18n/` — `LocaleProvider`·`useMessages()`(기본 문구 바꾸기), `en`(영어 묶음). `BestowMessages` 타입이 문구 키 목록.
- `src/utils/` — `cx`, `mergeRefs`, `useFormattedInput`(하이픈·쉼표 서식 입력: 원본/표시 분리, 커서 유지, 서식 문자 뒤 Backspace),
  `useReturnFocus`(trigger 없는 Dialog 의 포커스 복귀), `date`('YYYY-MM-DD' 문자열 기반 날짜 계산), `koreanFormat`(전화·사업자번호·금액 서식),
  `warnOnce`(개발 모드에서 한 번만 경고 — deprecated 안내), `useIsClient`(hydration 뒤에만 true — 서버·브라우저가 다른 값(오늘 날짜 등)은
  hydration 뒤에 쓴다, Calendar 참고), `useIsomorphicLayoutEffect`(서버에서는 useEffect — React 18 SSR 경고 방지),
  `useDelayedAnnouncement`(입력 중 생긴 메시지를 0.8초 뒤 알림 글자로 — 처음부터 있는 `role="status"` 에 넣는다. 입력과 같은 순간에 바꾸면 VoiceOver 가 버림).
- `src/utils/responsive.ts` — `media`(tokens breakpoint 를 em 으로 — 값을 직접 적고 테스트로 같은지 확인), `Responsive<T>`(`{ base, sm, md, lg, xl }`),
  `responsiveVars`(구간별 값 → 인라인 CSS 변수 `--bestow-<이름>-<구간>`, 앞 구간을 이어받음). `styles/responsiveProperty.ts`(.css.ts 에서만 부름)가
  그 변수를 미디어쿼리로 읽는 클래스를 만든다 — 변수는 `initial` 로 초기화(중첩 요소가 바깥 값을 이어받지 않게, Stack 스토리 ResponsiveNested).
  구간마다 클래스를 만들지 않는 이유는 CSS·JS 크기. Stack 은 한 값이면 기존 recipe 클래스, 구간별 값일 때만 이 방식(Grid 는 항상).
- `src/styles/visuallyHidden.css.ts` — 스크린리더 전용 텍스트. `src/test/setup.ts` — jsdom 폴리필(ResizeObserver, pointer capture 등 — node 환경 테스트를 위해 DOM 이 있을 때만).
- `src/components/Combobox/useComboboxList.ts`·`ComboboxListbox.tsx` — Combobox·MultiCombobox 공용 목록 로직(거르기·이동·한글 조합·결과 없음 지연 알림)과 목록 그리기. 내부용(export 안 함) — 목록 동작을 고치면 두 컴포넌트에 함께 반영된다.
- `src/components/Input/CheckedNumberField.tsx` — 숫자 번호 입력(사업자·카드·법인·계좌)의 공통 동작(서식, 다 채우면 검증, 덜 채우고 벗어나면 안내, 0.8초 뒤 알림). 번호마다 다른 것은 `rules` 로. 내부용(export 안 함).
- `src/utils/focusField.ts` — 칸 id 로 포커스(묶음이면 선택된·첫 항목, 숨긴 input 이면 같은 role=group 의 버튼). ErrorSummary 링크가 쓴다. shared 로 공개.
- `apps/storybook/.storybook/vitest.setup.ts` — 스토리 테스트마다 iframe 창에 포커스(`window.focus()`) — CI Firefox 에서 포커스에 기대는 play 가 가끔 실패했다.
- `src/test/react-hook-form.test.tsx` — react-hook-form(register·Controller·ErrorSummary) 통합 테스트. 값을 고르는 컴포넌트의 value/onValueChange·id 계약이 바뀌면 여기가 깨진다.
- `src/test/zod-form.test.tsx` — Guides 화면 패턴 "스키마로 검증하기(zod)" 의 코드 그대로(zodResolver·refine path·서버 오류 setError). 문서를 고치면 여기도 맞춘다. zod·@hookform/resolvers 는 react 의 devDependencies 만.
- `src/test/form-contract.test.tsx` — 값을 받는 폼 컴포넌트의 `form.reset`·`fieldset disabled` 계약. `name` prop 이 있는데 표에 없으면 실패한다. **새 폼 컴포넌트는 여기에도 넣는다.**
- `src/utils/useFormReset.ts` — 상태로 값을 드는 컴포넌트의 form reset. 비제어는 처음 값으로 돌아가며 알리고, **제어 모드는 값을 건드리지 않는다**(react-hook-form `reset()` 이 form.reset() 을 불러 옛 값을 알리면 새 값을 덮어쓴다).
- `src/utils/useFieldsetDisabled.ts` — span 으로 그린 컨트롤(Slider)과 끌어다 놓기처럼 네이티브 `fieldset disabled` 가 닿지 않는 곳에 쓴다. 비활성 모양은 CSS `fieldset:disabled` 로 함께 맞춘다.
- `src/ssr.test.tsx` — `// @vitest-environment node` 에서 모든 컴포넌트를 renderToString, 경고·오류 0. React 18 SSR 의 useLayoutEffect 경고 같은 것을 잡는다(React 19 는 이 경고가 없음 → CI react18 job). **새 컴포넌트는 여기에도 넣는다.**

## 컴포넌트 작성 규칙

- 스타일 값은 **반드시 `vars`(테마 토큰)로 참조**한다. 하드코딩한 색·간격 금지 (그래야 다크모드·테마 교체가 된다).
  비활성 모양의 투명도는 `vars.opacity.disabled` 하나만 쓴다(`src/test/disabled-opacity.test.ts` 가 숫자를 직접 적은 곳을 잡는다).
- 글자 크기 CSS 변수(`--bestow-font-size-*`)는 **rem** 이다(tokens 의 px 를 theme/contract.css.ts 가 변환) — 사용자 기본 글꼴 크기를 따른다.
  글자가 든 컨트롤은 `height` 대신 `minHeight`(Button·Tabs·Badge·SegmentedControl·Pagination). 예외: 한 줄 Input 은 고정 높이(200% 에도 들어가고
  input 의 height:100% 가 루트를 채움), Avatar 이니셜은 원이 px 고정이라 tokens 의 px. Button 을 더 작게 쓰는 곳은 `minHeight` 도 함께 맞춘다(NumberInput).
  `apps/playground/e2e/zoom.spec.ts` 가 320px 리플로·글자 간격(1.4.12)·기본 글꼴 2배를 확인한다.
- **상태(선택·켜짐·강조·진행률)를 배경색이나 그림자로만 보이면** 고대비 모드에서 사라진다 — `styles/forcedColors.css.ts` 의
  `forcedColors` 미디어쿼리에서 `systemHighlight`(Highlight 배경) 등 시스템 색으로 다시 그린다. 같은 상태의 `:hover` 규칙도 함께 덮는다(더 구체적이라 이긴다).
  `apps/playground/e2e/forced-colors.spec.ts` 가 시스템 강조색인지 확인한다("투명 아님" 검사는 버튼의 ButtonFace 때문에 너무 약하다).
- variant 는 `@vanilla-extract/recipes` 의 `recipe()` 로. prop 이름은 기존과 통일: `variant`, `color`, `size`(sm/md/lg), `fullWidth`.
- `forwardRef` 로 ref 전달, `className` 과 나머지 HTML 속성 전달. HTML `color` 속성과 겹치면 `Omit` 한다.
  `as` prop 이 있는 컴포넌트는 `forwardRef(...) as PolymorphicComponent<Props, Ref, Base>`(`utils/polymorphic.ts`)로 내보낸다 — props 인터페이스는 그대로 두고
  `as` 를 줄 때만 그 요소의 props·ref 타입을 얹는다(맞지 않으면 1.x 타입으로 물러남). 타입 검사는 `utils/polymorphic.test.tsx` 의 `@ts-expect-error`(tsc).
- 폼 컴포넌트는 TextField/Select 패턴을 따른다: `label`, `helperText`, `error`, `required`, `useId` 로 label/aria-describedby 연결.
  - 값을 고르는 Radix 컴포넌트(Select, Tabs 등)는 `'value' in props` 이면 `value ?? ''` 로 넘겨 **항상 제어 모드**로 둔다
    (`useState<string>()` 처럼 초기값이 없을 때 "uncontrolled → controlled" 경고 방지).
  - 접근 가능한 이름(label)에는 짧은 레이블만 넣고, 보조 설명은 별도 요소 + `aria-describedby` 로 연결한다.
- 오버레이(Popover, Menu 등)는 **Radix primitive** 위에 스타일만 입힌다. Portal 콘텐츠에는 `usePortalProps()` 의 className·style 을 붙이고,
  z-index 는 `vars.zIndex.*` 를 쓴다. 열림/닫힘 애니메이션은 `data-state` 셀렉터 + `reducedMotion` 에서 끈다.
- 아이콘은 `@bestow-ui/icons` 에서 가져온다 (react 패키지 안에 SVG 를 새로 만들지 않는다).
- 다른 컴포넌트로 렌더링하는 prop(`as={NextLink}`, `linkAs`)은 함수라 **서버 컴포넌트에서 넘길 수 없다**.
  서버 컴포넌트에서도 쓰여야 하면 `asChild`(`@radix-ui/react-slot`)를 함께 제공한다(Link 참고). Button 은 Radix Slot 이 Button 하나를 1.2 kB 늘려 `cloneElement` 로 직접 구현했다(2026-10-31 사용자 결정, React 18·19 ref 처리 주의).
- 스토리: `tags: ['autodocs']`, Playground + 변형별 스토리. 모든 스토리는 CI 에서 라이트·다크 두 테마로 axe 검사를 통과해야 한다(대비 4.5:1 등).
  스크린샷에서 뺄 스토리는 `tags: ['no-visual']`(`'!visual'` 은 안 됨 — 아래 함정). 열린 상태(목록·팝업)도 axe 로 검사하려면 `play` 로 열어 둔 스토리를 만든다(Combobox "Open").
- 테스트: 역할/라벨 기반(Testing Library), 접근성 속성 확인. 상호작용은 `@testing-library/user-event`(`userEvent.setup()`).
- **최상위 `forwardRef(...)`/`createContext(...)` 에는 `/* @__PURE__ */` 를 붙인다** — 없으면 tree-shaking 이 깨져
  Button 하나만 써도 전체 Radix 가 번들에 들어간다(size-limit 의 "Button 하나" 항목이 감시, 한도 2 kB).
  `.css.ts` 의 recipe() 호출은 `packages/react/tsup.config.ts` 의 `withPureRecipes` 가 빌드 때 자동으로 표시한다.
  최상위 값에서 `palette.gray[600]` 처럼 **import 한 객체의 속성을 읽으면** PURE 를 붙여도 번들러가 지우지 못해 tokens 전체가 딸려 온다
  ("앱 기본" +460 B, `strongInputBorders`) — 값으로 적고 테스트로 palette 와 같은지 확인한다(`presets.test.ts`).
- 새 컴포넌트는 `packages/react/src/client.ts` 에 export 를 추가한다 (순수 함수·hook 없는 표시용 컴포넌트는 `shared.ts` — 위 "react 패키지 내부" 참고).
- **기본 문구는 `useMessages()` 로**: `prop ?? m.키 ?? '한국어 기본값'`. 새 문구면 `BestowMessages` 에 키를 추가하고 `en` 에도 넣는다.
  1.0 이후 추가하는 키는 **선택(`?`)** 으로 둔다 — 사용자가 직접 만든 `BestowMessages` 객체(다른 언어)가 타입 오류로 깨지지 않게(그러면 breaking).
  한국어 기본값은 공용 객체로 모으지 않는다(모으면 Button 하나에도 모든 문구가 번들에 딸려 와 "Button 하나 2 kB" 를 넘는다).
- 서식이 붙는 입력은 `useFormattedInput` 을, trigger 없이 여닫는 Dialog 류는 `useReturnFocus` 를 쓴다(Modal·Drawer 참고).
- 날짜 값은 시간대 문제가 없는 `'YYYY-MM-DD'` 문자열로 다루고, "오늘" 이 들어가는 컴포넌트는 `today` prop 으로 고정할 수 있게 한다(시각 회귀 안정).
- 접근 가능한 이름은 **화면 글자를 낱말로 포함**해야 한다(axe label-content-name-mismatch, KWCAG 6.5.3) — "15" 버튼 이름은 "15, …" 로 시작.
- 접근성에 영향을 주는 동작을 바꾸면 `apps/storybook/stories/accessibility/` 의 `kwcag.ts`·`componentA11y.ts` 해당 항목도 고친다
  (새 컴포넌트는 componentA11y.ts 에 추가).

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
pnpm test:visual                     # 스크린샷 비교 (build-storybook 먼저). 기준 이미지는 Linux 것만 — 아래 함정 참고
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

## 꼭 알아야 할 함정 (실제로 겪은 문제)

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
- GitHub Actions 로그는 인증이 필요해 Claude 가 직접 못 읽는다(공개 API 로 run/step 상태와 annotation 만 보임).
  배포 실패 시 추측으로 고치지 말고 사용자에게 **"Create release PR or publish" 단계 로그**를 붙여 달라고 요청한다.
- Radix 의 portal 콘텐츠는 ThemeProvider div 밖(body)에 렌더링된다 → `usePortalProps()` 를 안 붙이면 다크모드·브랜드 테마가 깨진다.
- **토큰 값·이름을 바꾸면 Figma 라이브러리도 맞춘다** — `scripts/generate-figma-tokens.mjs` 로 JSON 을 만들어 use_figma 로 적용(`docs/FIGMA.md`). Figma Starter 요금제라 Color 는 라이트 모드만, 글꼴은 Noto Sans KR.
- `vars` 의 CSS 변수 이름(`--bestow-*`)은 사용자가 CSS 로 덮어쓰는 공개 API 다. 토큰 키 이름을 바꾸면 breaking change.
  `src/theme/contract.test.ts` 가 이름 목록을 고정한다 — 토큰을 **추가**하면 그 목록에도 더한다.
- npm 배포를 실행하는 명령(`changeset publish`, `pnpm publish` 실제 실행)은 Claude 가 실행하지 않는다.
- esbuild 는 압축하지 않은 CSS 에 파일마다 vanilla-extract 이름(`vanilla-extract-css-ns:…?source=<원본 base64>`)을 주석으로 남긴다 —
  styles.css 의 3/4 이 이것이었다. `tsup.config.ts` 의 `shortenCssSourceNames` 가 경로만 남기고(남으면 빌드 실패), size-limit 한도는 13 kB(2026-12-09 12 → 13, 사용자 결정).
  CSS 크기를 잴 때는 이 처리 뒤의 dist/index.css 로 잰다. 그 뒤 `minifyCss` 가 esbuild 로 CSS 만 압축한다(2026-12-12 — JS 는 압축하지 않음, 앞 단계 소스맵을 inline 입력 소스맵으로
  넘겨 결과 소스맵이 원본 `.css.ts` 를 가리킴, `@layer` 선언·소스맵이 빠지면 빌드 실패). esbuild 가 같은 규칙을 선택자 목록으로, `padding-*` 를 `padding` 으로 합친다.
- **vanilla-extract 는 `.css.ts` 를 평가할 때 Storybook 의 alias 를 거치지 않고 `packages/tokens/dist` 를 읽는다.**
  토큰 값을 바꾸면 `pnpm build` 를 해야 Storybook·스토리 테스트에 반영된다 (JS import 는 src alias).
  **그래도 단위 테스트에 옛 토큰이 보이면 `rm -rf node_modules/.vitest-cache`** — vitest 5 의 모듈 캐시(루트)가 `.css.ts` 변환 결과를
  그 파일 내용으로만 구분해, tokens dist 가 바뀐 것을 모른다(2026-10-23 info 추가 때 contract.test 가 실패). CI 는 캐시가 없어 괜찮다.
- 스토리 테스트 첫 실행(캐시 없음, CI)에서 Vite 가 늦게 발견한 의존성을 최적화하며 페이지를 다시 불러오면 테스트 파일이 통째로 실패한다
  ("Failed to fetch dynamically imported module"). `.storybook/main.ts` 의 `optimizeDeps.include` 에 추가한다.
  react 패키지의 의존성은 루트에서 못 찾으므로 `'@bestow-ui/react > 패키지'` 형식으로 쓴다.
- ESLint 는 9.x 를 쓴다 — `eslint-plugin-jsx-a11y` 가 아직 ESLint 10 을 지원하지 않는다.
- 열린 상태(목록·대화상자) 스토리는 `defaultOpen` 이 아니라 **`play` 로 연다** — defaultOpen 은 자동 문서 페이지에서도 열려 문서를 가린다.
  시각 회귀는 play 가 끝난 뒤(`__STORYBOOK_PREVIEW__.currentRender.phase === 'finished'`, Storybook 10 기준) 찍는다.
  play 안에서 열린 요소는 `toBeVisible()` 이 아니라 `toBeInTheDocument()` 로 확인한다(여는 애니메이션 중 opacity 0).
  모달형 Select·DropdownMenu 를 연 스토리는 axe `aria-hidden-focus` 를 그 스토리에서만 끈다 — Radix 가 바깥(트리거 포함)을
  aria-hidden 으로 숨기고 포커스를 가두는 정상 패턴이라 실제로는 닿지 않는다(Modal·Drawer 는 걸리지 않음).
- **Storybook 태그 `'!이름'` 은 "그 태그 빼기" 명령**이라 index.json 에 남지 않는다(`'!test'`·`'!autodocs'` 는 그래서 동작). 우리 스크립트가 읽는 표시는
  평범한 이름(`no-visual`)으로 단다 — `'!visual'` 로 달았던 11개 스토리가 2026-11-06 까지 계속 스크린샷에 찍혔다. 스토리를 빼면 그 기준 이미지(라이트·다크)도 지운다.
- 시각 회귀 기준 이미지(`apps/storybook/visual/__screenshots__/linux`)는 **Linux Docker 이미지에서만** 만든다(글꼴·렌더링 차이).
  `playwright`/`@playwright/test` 버전과 visual.yml·ci.yml(stories·e2e)의 `mcr.microsoft.com/playwright:vX.Y.Z` 태그를 항상 같이 올린다.
  macOS 에서 돌리면 `__screenshots__/darwin` 에 따로 저장된다(커밋 안 함).
- CI 러너는 `ubuntu-24.04` 로 고정했다 (`ubuntu-latest` 가 2026-10-19 부터 Ubuntu 26). 올릴 때는 모든 workflow 를 같이 바꾸고
  Playwright Docker 이미지(`-noble` = Ubuntu 24.04)도 같은 OS 태그로 맞출지 확인한다.
- Storybook 의 react-docgen 은 `Omit<ButtonProps, …>` 처럼 **다른 컴포넌트 props 를 물려받은 타입을 풀지 못한다** → 자동 문서에 타입이 비고,
  `color` 같은 이름은 색상 선택기로 잘못 잡혀 "Control of type color only supports string" 경고가 난다. 주요 prop 은 직접 선언한다(IconButton·TextField·
  PhoneNumberInput 참고). 유니온 타입이라 다시 선언할 수 없으면(Accordion) 스토리 meta 의 `argTypes` 에 설명·타입을 적는다.
- **jsdom 은 커서(selection)를 실제 브라우저와 다르게 다룬다** — 커서 위치 테스트는 스토리 `play`(실제 Chromium)로 한다.
  이때 서식 적용 전후 문자열이 **달라지는** 입력을 골라야 한다(같으면 React 가 값을 다시 쓰지 않아 복원 코드 없이도 통과한다).
- 테스트가 너무 쉽게 통과하면 의심한다 — 구현을 망가뜨려도 통과한다면 테스트가 그 상황을 만들지 못한 것(DatePicker 덮어쓰기 사례).
- Radix RadioGroup 은 "포커스가 옮겨질 때 화살표 키가 아직 눌려 있는지(document keydown/keyup)" 로 선택을 정한다 →
  키를 바로 떼는 입력(user-event·Playwright press·일부 보조기기)에서는 포커스만 옮겨지고 선택이 빠질 수 있다(jsdom 은 항상 빠짐).
  그래서 SegmentedControl 은 button 으로 직접 구현했고, RadioGroup 은 1.2.0 에서 **네이티브 `<input type="radio">`** 로 바꿨다(E2E 20회 중 19회 실패 → 0).
  네이티브 radio 는 `aria-checked` 가 없다 — 테스트는 `.checked`(jsdom)·`toBeChecked()`(Playwright)로. name 이 없을 때는 만든 name + 존재하지 않는
  `form` id 로 폼 제출에서 뗀다. 선택 점은 `appearance: none` + inset box-shadow, 고대비 모드에서는 `appearance: auto` 로 되돌린다.
- **Safari(WebKit) 기본 동작** — Tab 이 링크를 건너뛴다(Option+Tab 이 링크까지), 버튼·라디오·체크박스를 클릭해도 포커스를 주지 않는다,
  네이티브 라디오는 끝에서 처음으로 돌지 않는다. E2E 는 이 차이에 기대지 않게 쓴다(`test.info().project.name === 'webkit'` 분기는 최소로).
- 모바일 에뮬레이션에서 페이지가 넘치면 브라우저가 화면 폭(innerWidth)을 넓혀 버린다 — 리플로 검사는 `page.viewportSize().width`(기기 폭)와 비교한다.
  playground 의 가로 줄(Stack direction="row")에는 `wrap` 을 준다(좁은 화면에서 머리글·버튼 줄이 넘쳐 다른 요소를 덮었다).
- `page.goto` 는 load 에서 끝나지만 hydration 은 그 뒤에 끝날 수 있어, 그 사이의 첫 조작이 사라진다(CI WebKit 불안정). `e2e/fixtures.ts` 의 `page` 가
  `goto` 뒤에 `html[data-hydrated]`(playground Providers 가 남김)를 기다린다 — E2E 는 `@playwright/test` 가 아니라 `./fixtures` 의 `test` 를 쓴다.
  스토리 `play` 에서 Modal 이 닫힌 뒤 바깥 요소를 role 로 찾으려면 대화상자가 사라질 때까지 먼저 기다린다(닫힘 애니메이션 동안 바깥이 aria-hidden).
- **테마를 바꾼 직후 axe 를 돌리면 색 전환(transition 120ms) 중간색으로 대비 위반이 난다** — 배경은 바로 바뀌고 글자만 전환된다.
  site·playground `e2e/fixtures.ts` 의 `axeViolations` 가 끝나는 애니메이션(`getAnimations()`, 무한 반복 제외)을 기다린 뒤 잰다(2026-11-11, CI WebKit 다크 토글 실패).
- **E2E 는 인터넷에 요청하지 않는다**(2026-12-11) — site·playground `e2e/fixtures.ts` 의 `page` 가 바깥 주소로 가는 요청을 지켜보다(`page.on('request')`) 있으면 실패시킨다.
  사이트 파비콘(운영 절대 주소 `https://bestow-ui.com/icon-96.png`)은 브라우저가 따로 받아 예외 — Firefox 는 불러오기를 끄고 Chromium 은 `--host-resolver-rules` 로 그 주소를 못 찾게 했다(site `playwright.config.ts`, 그 실패 콘솔 메시지만 뺌).
  운영 파비콘을 실제로 받다가 CI Firefox 가 OpaqueResponseBlocking 경고로 두 번 실패했다. **`page.route` 로 막지 않는다** — route 를 켜면 브라우저 HTTP 캐시가 꺼져 쪽을 30여 개 여는 테스트가 병렬 실행에서 30초를 넘겼다(7번 중 5번).
  바깥 스크립트·이미지를 쓰는 화면을 만들면 공급자(가짜)로 주입한다.
- E2E 실패 원인은 CI 에서 `github` reporter 의 annotation 으로 남는다 — `curl https://api.github.com/repos/Dev-BestOW/BestOW-UI/check-runs/<job id>/annotations` 로 읽는다.
- `useRef<T>(undefined)` 는 React 19 타입에서만 된다 — @types/react 18 에는 그 오버로드가 없어 CI react18 job 이 실패했다(FileUpload 타이머).
  `useRef<T | undefined>(undefined)` 로 쓴다. 로컬 확인은 ci.yml react18 job 처럼 overrides 를 붙여 install → typecheck(끝나면 원래대로).
- React 18 로 테스트할 때 react 패키지만 18 로 바꾸면 Radix·icons 가 19 를 물어 두 벌이 섞인다("Objects are not valid as a React child"). pnpm overrides 로 전체를 맞춘다(ci.yml react18).
  `pnpm-workspace.yaml` 에는 보안 경고용 `overrides:` 블록이 **맨 끝**에 있고 react18 job 이 그 아래에 줄을 덧붙인다 — 블록을 옮기거나 그 뒤에 다른 키를 두면 그 job 이 깨진다(상위 패키지가 고친 버전을 쓰면 항목을 지운다).
- 이 Mac(macOS 27)에서는 Playwright Firefox 가 "Could not find profile folder" 로 실행되지 않는다(샌드박스와 무관) — Firefox 는 CI(Linux)에서 확인한다.
- Radix Popover Content 는 기본 `role="dialog"` — 목록 팝업(Combobox)으로 쓸 때는 `role="presentation"` 으로 덮어쓴다(props 가 뒤에 적용됨).
- MDX 문서 페이지는 스토리 axe 테스트 대상이 아니다 — 문서에 컴포넌트를 그리면 axe 를 직접 돌려 확인한다.
  Storybook 문서의 기본 표 스타일이 Table 컴포넌트를 덮으므로 `<Unstyled>` 로 감싼다. MDX 는 GFM 표를 지원하지 않는다.
- 외부 서비스(카카오 우편번호 등)는 공급자(provider)로 주입하고, 테스트·기본 스토리는 가짜 공급자로 네트워크 없이 돌린다.
- **기본 `GITHUB_TOKEN` 으로 push 한 커밋은 다른 워크플로를 실행하지 않는다** — visual.yml 의 기준 이미지 커밋이 main 에 들어가도 release.yml 이
  버전 PR 을 다시 만들지 않아 PR 이 옛 기준 이미지로 실패했다(2026-11-04, PR #28). 봇 커밋은 release.yml 과 같은 GitHub App 토큰으로 push 한다.
- **사이트 주소는 사용자 도메인 `bestow-ui.com`**(2026-11-14 결정, 저장소 Settings › Pages 의 Custom domain). GitHub 가 옛 `dev-bestow.github.io/BestOW-UI/…` 를
  같은 경로로 넘겨 준다. 배포 빌드의 basePath 는 configure-pages 의 `base_path`(도메인이면 '') — Settings 에서 도메인을 빼면 다시 /BestOW-UI 로 빌드된다.
  주소를 적는 곳: `apps/site/app/links.ts` 의 `siteOrigin`(canonical·OG·sitemap·robots·파비콘), Storybook `manager-head.html`, `scripts/assemble-pages.sh`(Storybook 파비콘 절대 주소), playground `layout.tsx` OG, README·package.json `homepage`.
  **도메인 자동 갱신과 GitHub 조직 Verified domains 를 유지한다** — 만료되면 남이 사서 npm README 링크를 가로챌 수 있다.
  DNS(Cloudflare)는 모두 **DNS only** 로 둔다(프록시를 켜면 GitHub 의 Let's Encrypt 발급·Enforce HTTPS 가 꼬임 — 화면의 "Proxying is required" 안내는 무시). DNSSEC 켬 — **DNS 를 Cloudflare 밖으로 옮길 땐 먼저 끈다**.
  CAA 는 `letsencrypt.org` 하나, Universal SSL 은 꺼 둠(켜면 Cloudflare CA 4곳이 CAA 에 자동으로 붙는다) — **프록시를 쓰게 되면 Universal SSL 을 먼저 다시 켠다**.
- GitHub Actions `pull_request` 의 `branches`/`branches-ignore` 는 **base 브랜치** 기준이다. head 브랜치(예: changeset-release/**)로 거르려면 job 의 `if` 를 쓴다.
