@AGENTS.md

# apps/site — 소개 사이트

> 루트 [`CLAUDE.md`](../../CLAUDE.md) 의 작업 규칙·검증·배포가 함께 적용된다. 여기에는 이 폴더에서만 필요한 것을 둔다.

E2E 를 쓰거나 고칠 때는 [`apps/playground/CLAUDE.md`](../playground/CLAUDE.md) 의 "E2E 함정" 도 읽는다(두 앱에 함께 적용).

## 구조

- `site/` (private) — Pages 루트의 소개 사이트(Next.js 16 정적 export, basePath 기본 '' — SITE_BASE_PATH, 배포는 configure-pages 의 base_path). 패키지 dist 를 쓴다.
- 첫 화면 데모(KitDemo — 한국 키트 입력 + 대표색 바꾸기), 링크 미리보기 메타(layout.tsx metadata)·public/og.png·app/sitemap.ts(guides·kitPages 로 생성).
- 문서 쪽은 쪽마다 다른 OG 이미지 `public/og/<경로>.png`(seo.ts `ogImagePath`, 네이버: 되풀이되는 이미지는 대표 이미지로 안 쓰일 수 있음) — 빌드된 쪽의 h1·이동 경로를
  scripts/og-page.html 로 찍어 커밋한다. **문서 쪽 제목을 바꾸거나 쪽을 더하면 `pnpm build-site && node scripts/generate-og.mjs pages`**(찍은 제목은 og-manifest.json — landing E2E 가 h1 과 비교해 잡는다).
- 파비콘은 PNG(icon-96.png)·favicon.ico — public/icon.svg 에서 `node scripts/generate-favicons.mjs`(구글 형식 목록에 SVG 없음).
- /korean-utils/ — korean-utils 함수 문서(데이터 korean-utils/guides.ts, 직접 입력 Try.tsx, 쪽 메타 seo.ts). 코드 예시의 `호출; // 결과`
  줄은 E2E 가 실제로 계산해 비교한다 — 함수 동작을 바꾸면 guides 도 고친다. 참고 표(Tables.tsx — 주민번호 뒷자리 첫 숫자·은행 코드)는 함수·KOREAN_BANKS 로 만들고, 은행 표 기준 달 `bankCodesCheckedAt` 은 bank.ts 주석과 같아야 한다(단위 테스트). 새 함수가 생기면 guides 에 쪽을 더한다.
- /components/ — 한국 키트 14쪽 정적 문서(글은 components/kit.ts, props·키보드·스크린리더·선택 기준은 빌드 때 source.ts 가 react 소스·componentA11y·choosing 에서 읽음 —
  못 찾으면 빌드 실패, 데모 Demo.tsx 는 오늘 고정·가짜 주소 공급자). **새 한국 키트 컴포넌트는 kit.ts 에도 넣고**, 동작·문구를 바꾸면 kit.ts 글도 고친다.
- 함수·컴포넌트 문서 쪽 맨 아래 "다른 함수"·"다른 컴포넌트" 는 guides·kitPages 로 자동으로 만든다 — 쪽을 더해 이 목록만 바뀐 쪽의 `modified` 는 올리지 않는다(본문이 그대로).
- /changelog/ — 변경 기록(app/changelog: 빌드 때 packages/*/CHANGELOG.md 를 읽고 배포 날짜는 git 태그 `@bestow-ui/<패키지>@<버전>` 의 커밋 날짜 —
  태그 없는 첫 버전은 CHANGELOG 에 그 제목이 들어간 커밋). 얕은 git 기록이면 빌드가 멈추므로 사이트를 빌드하는 job(ci.yml e2e·storybook.yml)은
  `fetch-depth: 0`. 커밋 해시·"Updated dependencies" 는 빼고, 마크다운은 Markdown.tsx 가 쓰는 문법만 그린다 — changeset 에 새 문법(표·이미지)을 쓰면 여기도 고친다.
- "만든 과정" 블로그 글 링크(jiwon-seok.com — 키트·함수 문서·변경 기록 쪽 아래): 데이터 app/blog.ts(쪽 경로 → 글, 제목은 블로그 프론트매터 title 그대로), 절은 BlogPosts.tsx.
  글을 더하거나 빼면 그 쪽 `modified`(변경 기록은 `linkedAt`)를 그날로(blog.test.ts), E2E blog.spec.ts 가 글 주소 200 을 실제로 요청해 확인(chromium 만).
  모든 쪽의 푸터(providers.tsx)에는 블로그 첫 화면 링크가 있다 — 공통 틀이라 쪽의 `modified` 는 올리지 않는다.
- /design-system/ — 디자인 시스템 소개 글(데이터 design-system/data.ts, 고치면 `designSystemDates.modified` 를 그날로). 개념은 어느 디자인 시스템에나 맞게, BestOW UI 이야기는 마지막 절에만.
- /compare/ — 다른 라이브러리 비교(데이터 compare/data.ts, 칸마다 공식 문서 근거·확인한 날짜 — 루트 README 비교 표와 함께 고친다).
- JSON-LD(structured-data.tsx): 첫 화면 WebSite(구글 사이트 이름)·SoftwareSourceCode, 문서 쪽 TechArticle + BreadcrumbList(화면 Breadcrumb 과 같은 Crumb[]). 날짜는 데이터 파일의 상수
  (kitDates·guideDates·checkedAt) — 같은 값을 머리의 `DocDates`(게시·마지막 수정, 구글: 보이는 날짜 = 구조화 데이터, E2E `expectVisibleDates`)도 쓴다. **글을 고치면 modified 를 그날로**(함수·한국 키트 문서는 한 쪽만 고치면 guides.ts·kit.ts 그 항목의 `modified` — 고치지 않은 쪽 날짜는 올리지 않는다. 키트 쪽은 소스에서 읽는 props·접근성 절이 바뀌어도 고친 것). GEO 점검은 docs/GEO-CHECK.md(한 달에 한 번).
- 검색 메타는 제목 40자·설명 80자 이내(네이버 권장, seo.ts `pageTitle` 이 " — BestOW UI" 를 들어갈 때만 붙임, kit.ts `metaDescription`) — landing E2E 가 모든 쪽을 검사.
- **옛 Storybook 주소 넘겨주기**: 2026-11 까지 루트가 Storybook 이라 README·npm·블로그에 `dev-bestow.github.io/BestOW-UI/?path=…` 가 남아 있다(GitHub 가 bestow-ui.com 같은 경로로 301) —
  layout.tsx 의 beforeInteractive 스크립트가 `?path=`·`?id=`·`?viewMode=` 를 /storybook/ 으로, public/iframe.html 이 옛 스토리 단독 주소를 넘긴다.
- e2e/ — Playwright(`pnpm --filter @bestow-ui/site test:e2e`, 포트 3108): e2e/serve.mjs 가 out 을 Pages 와 같은 경로·gzip 으로 띄우고(성능 측정도 이 서버 — 압축을 빼면 LCP 가 부푼다)
  /storybook/ 에는 가짜 Storybook(e2e/fixtures)을 둔다 — 넘겨주기·axe(라이트·다크)·데모·320px 리플로.
- 문서 링크는 `links.ts` 의 storybookHref 로(Storybook 은 Next.js 앱 밖이라 일반 링크).

## 도메인·DNS (bestow-ui.com)

- **사이트 주소는 사용자 도메인 `bestow-ui.com`**(2026-11-14 결정, 저장소 Settings › Pages 의 Custom domain). GitHub 가 옛 `dev-bestow.github.io/BestOW-UI/…` 를
  같은 경로로 넘겨 준다. 배포 빌드의 basePath 는 configure-pages 의 `base_path`(도메인이면 '') — Settings 에서 도메인을 빼면 다시 /BestOW-UI 로 빌드된다.
  주소를 적는 곳: `apps/site/app/links.ts` 의 `siteOrigin`(canonical·OG·sitemap·robots·파비콘), Storybook `manager-head.html`, `scripts/assemble-pages.sh`(Storybook 파비콘 절대 주소), playground `layout.tsx` OG, README·package.json `homepage`.
  **도메인 자동 갱신과 GitHub 조직 Verified domains 를 유지한다** — 만료되면 남이 사서 npm README 링크를 가로챌 수 있다.
  DNS(Cloudflare)는 모두 **DNS only** 로 둔다(프록시를 켜면 GitHub 의 Let's Encrypt 발급·Enforce HTTPS 가 꼬임 — 화면의 "Proxying is required" 안내는 무시). DNSSEC 켬 — **DNS 를 Cloudflare 밖으로 옮길 땐 먼저 끈다**.
  CAA 는 `letsencrypt.org` 하나, Universal SSL 은 꺼 둠(켜면 Cloudflare CA 4곳이 CAA 에 자동으로 붙는다) — **프록시를 쓰게 되면 Universal SSL 을 먼저 다시 켠다**.
