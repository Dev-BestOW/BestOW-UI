# BestOW UI 로드맵

> 다음 작업 세션(사람 또는 Claude)이 **지금 상태와 남은 일**을 바로 알 수 있게 쓴다. 짧게 유지한다.
> 작업 규칙·구조·함정은 [`CLAUDE.md`](../CLAUDE.md), 누구를 위해 무엇을 차별화하는지는 [`POSITIONING.md`](POSITIONING.md).
> 끝난 단계(P1~P16·코드 안정화·사용자 유치 플랜 23~30 상세)와 옛 진행 기록은 [`ROADMAP-HISTORY.md`](ROADMAP-HISTORY.md), 끝난 설계·파일럿 기록은 [`archive/`](archive/).
>
> **갱신 규칙:** 작업을 끝내면 "남은 일" 을 고치고 맨 아래 "진행 기록" 에 한 줄 추가한다. 끝난 항목의 상세 메모는 ROADMAP-HISTORY 로 옮기고 여기에는 남기지 않는다.

## 🔁 다음 세션 시작하기 (인수인계 — 2026-12-11 기준)

**지금 상태**
- **2026-11-23 세션:** ③ 방문 통계(Cloudflare API — 10% 표본이라 신호 부족) → Search Console 실적·색인으로 ⑥ 고름. PR #40 Storybook `iframe.html` noindex·indexifembedded, PR #41 함수 문서 주민번호 뒷자리 표·은행 코드표 기준 달·쪽별 `modified`. 개인 스킬 korean-seo 0.5.1(색인 사유별 대응·iframe noindex)로 정리·설치.
  ⑤ Figma 정리 2건도 끝(`FIGMA.md`). 문서 쪽 화면 날짜도 끝(브랜치 `feat/site-visible-dates` — 머지 확인). 한국 키트 쪽별 `modified` 도 끝(11/24, 브랜치 `feat/kit-page-modified` — 머지 확인). IndexNow 도 끝(11/24, 브랜치 `feat/indexnow` — 머지 뒤 첫 배포가 키 파일을 올림, 다음 배포부터 바뀐 쪽을 보냄). 문서 쪽별 OG 이미지도 끝(11/24, 브랜치 `feat/site-page-og-images` — 머지 확인). 11/25 사업자등록번호 쪽에 가운데 두 자리 표(PR #46 — 머지 뒤 배포에서 IndexNow 첫 전송 성공, 11/26 확인). ⑦ GEO 첫 기록 끝(12/1 — Perplexity 3/5 인용, ChatGPT·Gemini 0, Search Console 노출 160·클릭 3·색인 30). 12/3 배포(korean-utils 0.5.1)·ws 보안 대응(#51) 끝, bank-account 쪽에 "은행마다 계좌번호 형식이 다른 이유" 절(브랜치 `docs/bank-account-formats` — 머지 확인, 은행별 형식 표는 공식 자료가 없어 싣지 않음). 12/4 ① 첫 사용 점검 끝(PR #53 — README·Storybook 시작하기에 기본 템플릿 안내, #55 예제 favicon). 12/4 벤치마크 비교로 컴포넌트 계획을 정하고 당김 — 이번 스프린트 ⑤ AlertDialog·⑥ TimePicker, 다음 12/17~ 바텀시트·List·ToggleGroup. 12/4 ⑤ AlertDialog(PR #56)·⑦ 성능 측정(PR #57 — `pnpm test:perf`, PR 코멘트 "⏱️ 성능 측정")·⑧ 느린 것 고치기(PR #58 — CI 보고에서 Combobox 입력 280 → 216 ms, 사이트 LCP 0.7초) 모두 머지. 버전 PR #54 열림 — **12/17(목)에 머지**(AlertDialog·Combobox 속도·첫 사용 안내가 함께 나감). 12/8 ⑥ TimeSlotPicker(PR #60 머지 — CI 성능 보고 "TimeSlotPicker 288칸 — 칸 고르기" 144 ms, 새 스토리 기준 이미지는 봇이 main 에 커밋). 12/8 블로그 예약 글 8편(12/10~12/17) 채움 — 다음 채우기는 12/17 전. CSS 크기 한도 12 → 13 kB(12/9 사용자 결정 — dist/index.css 11.85 kB, PR #61 머지 — 12/11 확인, main CI 통과). **다음: 12/15 무렵 ② 통계 읽기**(bank-account 의 "○○은행 계좌번호 형식" 검색어 노출·순위도 본다).
  **스프린트 날짜는 당기지 않는다(2026-12-11 사용자 결정)** — 빈 날이 생겨도 다음 스프린트 항목(바텀시트 등)을 미리 시작하지 않고, 정한 날짜에 시작한다.
  **12/11 전체 점검 끝(조사만)** — 후속 W1~W10 은 "남은 일 › Claude 가 할 일" 의 "전체 점검 후속", 근거는 `archive/2026-12-11-system-audit.md`.
  Search Console(11/24 사용자): 4쪽(`/components/`·`/compare/`·`/korean-utils/resident-number/`·`/korean-utils/bank-account/`) 색인 생성 요청 끝, "표준 없는 중복 페이지" 수정사항 확인 접수 중(보통 2주 — 12월 중순 통계 때 결과 확인). 네이버 수집 요청도 끝(`/components/`·`/compare/` 11/17, `resident-number`·`bank-account` 11/24 — 표를 더한 뒤).
- 2026-11-22 세션: GitHub Flow 도입(main ruleset·squash, 작업 브랜치는 Claude 가 만들고 커밋·PR 은 사용자), CI 7분 → 4.3분(PR #36·#37·#38), ④ `/changelog/`(PR #39). 블로그·velog 작업은 개인 스킬 `blog-velog`(비공개 저장소 Dev-BestOW/blog-velog-skill).
- 2026-11-20 세션: 첫 정기 배포 확인, 스프린트 ①② 끝, 네이버·구글 검색 기준 점검 → 개인 스킬 `korean-seo`(GitHub Dev-BestOW/korean-seo-skill, 설치됨)로 정리. 사이트·블로그 작업은 이 스킬 기준. **다음: 11/21 방문 통계(③)**. 구글 기준 남은 3건은 11/20 끝(배포 뒤 Search Console 에서 파비콘·사이트 이름 반영 확인 — 며칠~몇 주).
- npm: react 2.2.0 · tokens 2.2.0(react 와 linked) · korean-utils 0.5.1 · icons 0.2.1 (12/3 배포 확인, 12/4). 다음 배포 12/17.
- **배포 주기: 격주 목요일**(11/19 → 12/3 → 12/17, SUPPORT.md). 보안·심각한 버그만 바로 patch. 작업을 끝내면 다음 배포일을 함께 알린다.
- 방향(2026-11-11 결정): 기능보다 **발견 → 신뢰 → 첫 사용** 경로. 새 컴포넌트는 외부 요청이 생길 때까지 미룬다 → **2026-12-04 수정: 외부 요청을 기다리는 것은 한국 키트(한국 서비스 전용 입력)만, 다른 DS 가 대부분 갖춘 기본 컴포넌트는 요청 없이 추가해도 된다**(근거: 12/4 벤치마크 비교, 아래 다음 스프린트). 사용자 유치 플랜 23~30번은 Claude 몫을 모두 끝냈다(상세는 ROADMAP-HISTORY).
- 기준값(2026-11-15): 스타 4 · 포크 0 · 외부 이슈 0(good first issue #31~#34 는 직접 등록) · npm 평일 react 14/일. 방문 통계(Cloudflare Web Analytics)는 11/14 부터 집계 — **일주일 쌓이면 읽히는 문서·유입 경로를 보고 다음 작업을 고른다.**
- **한국 키트 강화 끝(2026-11-18, [`KOREAN-KIT-PLAN.md`](KOREAN-KIT-PLAN.md) Task 1~3):** 초성 검색(korean-utils `matchesKorean`·`getChoseong`, Combobox 기본 필터), AmountInput 빠른 금액(`quickAmounts`·`showMaxButton`), AgreementGroup 하위 항목(`children`) + Calendar 선택된 토요일 대비 수정. changeset 4개(react minor·korean-utils minor) — 11/19 버전 PR 머지 전에 main 에 있으면 함께, 아니면 12/3 배포. korean-utils 전체 크기 한도 2.7 kB(사용자 결정).
- **SEO·GEO 끝(2026-11-17, Task 1~6):** 소개 사이트 `/components/`(목록 + 한국 키트 13쪽)·`/compare/`·JSON-LD(리치 결과 경고 0), README 링크를 사이트 쪽으로. 이제는 한 달에 한 번 [`GEO-CHECK.md`](GEO-CHECK.md) 기록(첫 기록 12월 초).
- Next.js 는 16.4.6(2026-11-17, 보안 공지 5건 해결). 설치된 Next 에 보안 공지가 생기면 Claude 가 `next build` 를 돌릴 때 에이전트 감지로 한 번 멈추고 업그레이드를 권한다(`SecurityFatalError`, 다시 돌리면 통과 — CI 는 해당 없음). 그 출력의 업그레이드 명령은 바로 실행하지 않고 공지를 확인해 따로 올린다.

**세션 시작 체크리스트**
1. `git status` / `git fetch` 로 로컬이 origin/main 과 같은지 확인. 뒤처져 있으면 사용자에게 `git pull` 을 요청한다
   (저장소에 `pull.rebase=true`, `rebase.autoStash=true` 설정됨. Claude 는 커밋·push 하지 않음 — 이 세션 셸은 GitHub 인증이 없어 push 불가).
2. 열린 버전 PR 확인: `curl -s https://api.github.com/repos/Dev-BestOW/BestOW-UI/pulls?state=open` — 있으면 머지 여부를 사용자에게 알린다.
3. 배포 버전 확인: `curl -s https://registry.npmjs.org/@bestow-ui%2freact | python3 -c "import json,sys;print(json.load(sys.stdin)['dist-tags'])"`
3-1. 기준값: `node scripts/stats.mjs` → 출력 한 줄을 "진행 기록" 에 붙인다(29번).
4. main CI 확인: `curl -s https://api.github.com/repos/Dev-BestOW/BestOW-UI/commits/<sha>/check-runs` — 실패면 annotations 로 원인부터.
5. `pnpm install && pnpm build` 후 아래 "남은 일" 중 사용자가 고른 작업부터 진행.

**작업 습관 (굳어진 것)**
- 컴포넌트: CLAUDE.md 규칙 + 스토리(열린 상태가 있으면 `play` 로 연 스토리) + 테스트 + `src/client.ts` export(순수 함수는 `shared.ts`)
  + changeset + playground 사용 예 + E2E(키보드 등 실제 브라우저에서만 확인되는 동작) + 접근성 문서(`componentA11y.ts`·필요하면 `kwcag.ts`)
  + README 컴포넌트 표(루트·`packages/react/README.md`) + 필요하면 `Guides`(언제 무엇을 쓰나·화면 패턴) + `ssr.test.tsx`.
- 핵심 테스트는 구현을 일부러 망가뜨려 실패하는지 확인한다 (**복원은 scratchpad 백업 파일 복사로만 — `git checkout` 금지**).
- 로컬에서 재현이 안 되는 CI 실패는 조건을 만들어 재현한다(느린 애니메이션 주입, CDP CPU 스로틀, React 18 overrides) — 추측으로 고치지 않는다.
- 새 Radix 패키지는 올라온 지 24시간 넘은 버전만(pnpm minimumReleaseAge). package.json 을 바꾸기 전에 origin 과 같은지 확인.
- 색을 고를 때는 대비를 계산한다: 글자 4.5:1, 막대·테두리 등 그래픽 3:1. 고대비 모드는 `styles/forcedColors.css.ts` 로 시스템 색 지정.
- 반복되는 브라우저 확인은 `apps/playground/e2e`(포트 3107)에, 일회성 확인만 scratchpad 스크립트로(시스템 Chrome·Playwright WebKit).
  입력 중 생긴 메시지를 스크린리더에 알릴 때는 `utils/useDelayedAnnouncement`(0.8초 뒤, 항상 있는 status 영역)를 쓴다.
  사용자 dev 서버(3000)는 건드리지 않는다. 새 E2E 는 `--repeat-each 5` 로 불안정하지 않은지 본다. Firefox 는 로컬 실행 불가(macOS 27) → CI 로 확인.
- 시각 회귀가 바뀌는 변경은 push 후 visual.yml 수동 update 가 필요하다(job 이 실패하면 새 스토리 기준 이미지도 커밋되지 않음 — update 한 번으로 둘 다).
  보고할 때 "허용치 안 통과" 와 "픽셀 동일" 을 구분한다.
- 문서는 한국어(npm README 는 영어 한 줄 소개만). `en` 문구 묶음은 기능이라 유지.

**스크린리더 점검 진행 방식 (2026-10-21 VoiceOver 에서 잘 된 방식)**
- 로컬 playground 를 운영 빌드로 띄운다: `pnpm build && pnpm build-playground` → `pnpm --filter @bestow-ui/playground exec next start -p 3001`
  (백그라운드, 3000·3107 과 겹치지 않게). 고칠 때마다 다시 빌드·재시작하고 사용자에게 새로고침을 부탁한다 — push 없이 바로 재확인. 끝나면 서버를 끈다.
  Windows PC 에서 점검하면 맥의 서버에 같은 네트워크로 접속하거나(`next start -H 0.0.0.0 -p 3001`), 배포된 Pages(push 후)를 쓴다.
- [`SCREEN-READER-CHECKLIST.md`](SCREEN-READER-CHECKLIST.md) 항목 하나씩: 누를 키·기대 문구를 안내 → 사용자가 ✅/⚠️/❌ 와 들린 문장을 알려 줌 →
  문제는 바로 원인 확인(실제 브라우저로 DOM 재현 먼저)·수정·테스트(변이)·재확인. 결과는 해당 열(NVDA 는 2번째 열)에, 끝나면 "점검 기록" 표에 한 줄.
- 배운 것: live region 은 **처음부터 있어야** 하고, **입력·포커스 이동과 같은 순간**에 바꾸면 VoiceOver 가 버린다(늦춰서 넣기).
  Safari 는 텍스트 입력 spinbutton 의 aria-valuetext 를 읽지 않는다(NumberInput 은 따로 알림). 맥 키보드 F8 은 fn + F8.

## 남은 일

### 사람이 할 일
- [x] **브랜치 흐름 첫 PR 확인(GitHub Flow, ruleset·병합 설정은 2026-11-20 적용 끝 — PR #40~#42 squash 머지, 11/24 확인)**: 다음 작업부터 브랜치 + PR(squash). 첫 PR 에서 필수 검사(9개 — CI 나누기 PR 이후)가 Required 로 잡히는지, 머지 뒤 봇의 시각 회귀 기준 이미지 커밋이 main 에 들어가는지 확인(release App 우회 — actor_id 5326267).
- [ ] **bestow-ui.com 마무리**: 도메인 자동 갱신 유지(Cloudflare 에 bestow-ui.com 방문이 잡히는 것은 2026-11-23 API 로 확인). 네이버 서치어드바이저의 옛 `https://dev-bestow.github.io` 등록과 조직 루트 저장소 `dev-bestow.github.io` 는 2026-12-01 삭제 끝(루트 주소는 404, 옛 `/BestOW-UI/…` 는 BestOW-UI 저장소 Pages 가 계속 301). (Search Console·네이버 소유확인·sitemap 제출은 2026-11-14 끝남)
- [ ] velog 게시 · 요즘IT 기고 제안 · 발표 지원(CFP 공고 때) · 접근성 커뮤니티 글 — 초안: 알리기 준비물 Artifact https://claude.ai/artifact/LvPgoSsmGKHjLd34FP789u
- [x] 12월 초 GEO 첫 기록(12/1 끝 — `docs/GEO-CHECK.md`). 다음은 1월 초: 질문 5개를 ChatGPT·Perplexity·Gemini 에 넣고 결과·Search Console·Cloudflare AI 유입을 알려 주기(Claude 가 표에 적음).
- [ ] Figma: 요금제 올릴지(다크 모드·라이브러리 게시·페이지 제한), Community 공개 여부 — `docs/FIGMA.md`.
- [ ] 스크린리더·기기: ResidentNumberInput NVDA, (가능하면) iOS VoiceOver·센스리더, (선택) Android Chrome 가상 키보드 — `SCREEN-READER-CHECKLIST.md`.
- [ ] 이 라이브러리로 만든 실제 서비스가 생기면 알려 주기 — README "사용 사례".

### Claude 가 확인할 것 (push·배포 뒤)
- [ ] 12/26 무렵: W2(E2E 바깥 요청 감시·Firefox 파비콘 끔) 머지 뒤 2주 동안 CI Firefox E2E 실패·불안정이 0 인지(전에는 3주에 실패 2·불안정 1 — 한 번 통과로는 증명 안 됨), E2E 단계 시간이 고치기 전 중앙값(chromium 70·firefox 116·webkit 134 s)과 비슷한지 — `gh api` 로 job·단계 시간.
- [ ] 12월 중순: Search Console "표준 없는 중복 페이지" 수정사항 확인 결과(11/24 접수 — 12/1 내보내기에서 3 → 5쪽, 유효성 검사 "시작됨")와 4쪽 색인 여부를 사용자에게 물어 기록. 이때 사유별 주소 목록(중복 5·대체 4·발견됨 2·크롤링됨 1)과 sitemap 으로 거른 색인 수도 받는다.
- [x] IndexNow 첫 전송 확인(11/26): #46 배포(run 45735809452)에서 "Notify IndexNow" success·경고 annotation 0 — 바뀐 쪽은 `/korean-utils/business-number/` 하나(sitemap lastmod 11/25). 네이버 서치어드바이저에는 IndexNow 기록 메뉴가 없다(요청 › 웹 페이지 수집·검색 제외·RSS·사이트맵 제출뿐, 웹 페이지 수집 내역은 직접 요청만) — 앞으로 전송 확인은 deploy job 결과·annotation 으로만.
- [ ] 12월 중순 Cloudflare 방문 통계 한 달치 다시 읽기(API — 사용자 토큰 `~/.config/bestow/cloudflare.env`, Account Analytics Read·12/23 만료. GraphQL `rumPageloadEventsAdaptiveGroups`, siteTag `6f3d59147f9b4a9f83b7e3e68b4719d2`). 표본 간격(sampleInterval)부터 보고 숫자를 10배 추정인지 구분.

### Claude 가 할 일
- **스프린트 12/3 ~ 12/17 (다음 배포일까지, 2026-12-03 사용자 결정)** — 근거: npm 평일 react 14(11/15) → 5/일(12/3)로 줄고, 검색 노출은 늘었지만(28일 16 → 160)
  11/23·12/3 에 고친 쪽은 결과를 기다리는 중 → 이번엔 **"찾은 뒤 첫 사용"** 경로. 작업마다 커밋 확인 후 다음.
  - 1주차: [x] ① 첫 사용 점검(12/4 끝 — 진행 기록) — 빈 Next.js(App Router)·Vite 프로젝트에 **npm 배포본**(react 2.2.0)을 README·사이트 "시작 방법"만 보고 설치해
    첫 화면까지(설치·CSS 넣기·ThemeProvider·서버 컴포넌트·한국 키트 입력 하나). 막히는 곳·오류 문구를 기록하고 고친다(문서 먼저, 코드는 changeset).
    `examples/` 4개(vite·shadcn·next-starter·StackBlitz 링크)가 배포본으로 실행되는지도. 결과는 진행 기록에 "걸린 시간·막힌 곳" 으로.
    [ ] ② 12/15 무렵 통계 읽기 — Search Console(중복 페이지 검증 결과·4쪽 색인·사유별 주소·bank-account 새 절 뒤 "○○은행 계좌번호 형식" 노출·순위)
    + Cloudflare 한 달치(API 토큰 **12/23 만료 전**, 아래 "Claude 가 확인할 것"). `GEO-CHECK.md` Search Console 칸에도.
  - 2주차: [ ] ③ 통계로 고르는 작업 하나(②의 결과로) — 예: `/components/resident-number-input/` 평균 5.1위인데 클릭 거의 0 → 검색어와 설명·본문이 맞는지
    (제목은 바꾸지 않는다 — korean-seo). [x] ④ good first issue #31~#34 정리(12/4 — 진행 기록: 설명은 충분, 문제는 노출 → Up For Grabs 등록은 사람).
  - 컴포넌트(2026-12-04 사용자 결정 — ①·④ 가 끝나 12/15 까지 비어 12/17~ 계획을 당김, 12/17 배포 전에 머지되면 함께 나감) — 근거: 12/4 벤치마크 비교
    (npm 배포본 Vapor UI 1.7.1·HANUI 0.3.1·SEED 3.6.0·MUI 9.6 + lab·토스 TDS Mobile 2.5.1(앱인토스 미니앱용, 라이선스 표기 없음 — 공개 이름 목록만 대조), shadcn 레지스트리 65종 — 6곳. 이름이 달라도 같은 기능은 있음으로 봄: Callout=Alert·Snackbar=Toast·InputGroup=adornment·QuantityPicker·NumericSpinner=NumberInput·SplitTextField=VerificationCodeInput·ProgressStepper=Stepper.
    TDS 에도 약관 동의 모듈 여러 벌·인증번호·DatePicker 가 있어 한국 키트 방향이 맞다는 근거로 봄).
    컴포넌트마다 CLAUDE.md 체크리스트(스토리·테스트·ssr·form-contract·componentA11y·README 표·AI 규칙·context7·Guides 선택 기준·changeset). 시작할 때 설계부터(brainstorming).
  - [x] ⑤ **AlertDialog**(12/4 끝 — PR #56, 진행 기록)(확인 대화상자 — 6곳 중 5곳, TDS 는 AlertDialog·ConfirmDialog 둘, 지금은 Modal 로 직접 만들고 `role="alertdialog"` 없음): Radix AlertDialog, 처음 포커스 "취소", 바깥 눌러도 안 닫힘,
    확인 버튼 danger, 기본 문구 `useMessages`(취소·확인), Modal 과 스타일 공유. "오버레이" 번들 조합 크기부터 확인.
  - [x] ⑥ **TimeSlotPicker(한국 키트, 가칭 TimePicker)**(12/8 — 브랜치 `feat/time-slot-picker`, 진행 기록)(SEED WheelPicker·TDS Wheel·MUI X 3곳 — 시간 전용은 MUI X 뿐, DatePicker 는 있는데 시간이 빔, 예약·배송 시간): 값 `'HH:mm'` 문자열, 오전/오후 표시, `step`(분 단위),
    `isTimeDisabled`(운영 시간·마감 슬롯). 슬롯 버튼 목록 vs 휠은 설계 때 결정(슬롯 쪽이 키보드·스크린리더·예약 화면에 유력). `/components/` 키트 14번째 쪽(kit.ts).
  - [x] ⑦ **성능 측정 갖추기**(12/4 사용자 요청 — ⑥ 보다 먼저, PR #57): playground `/perf`(큰 목록·표·달력) + `apps/playground/perf/measure.mjs`(Event Timing·LCP·CLS·TBT, CPU 4배·모바일 네트워크)
    + `perf.yml`(PR 마다 base 와 같은 기계에서 번갈아 5회, 코멘트로 보고만). 처음 측정에서 200ms 넘는 조작 5개(아래 ⑧).
  - [x] ⑧ **처음 측정에서 느린 것 고치기**(12/4 끝 — PR #58, 진행 기록)(⑦ 결과, 로컬 4배 느린 CPU): Combobox 5,000개 목록 열기 608ms·한 글자 입력 416ms(MultiCombobox 같음), Table 500행 모두 선택 464ms,
    DatePicker 달력 열기 296ms, 소개 사이트 LCP 2.7~3.0초. 원인부터 프로파일로 확인(가설: 목록 항목을 전부 그림 — 가상화·표시 개수 제한, 달력은 첫 그리기 비용).
    결과: 입력은 고침, 사이트 LCP 는 측정 서버 문제였음, 나머지는 원인 확인 후 "알려진 동작".
  - [ ] ⑨ **성능 한도 정하기**(12/18 무렵 — PR 성능 보고가 2주 쌓이면 회차·PR 사이 흔들림 폭을 보고, 넘으면 실패하는 한도와 필수 검사로 올릴지 정한다).
  - 하지 않음: 3.0 준비·의존성 2차(대기 중).
  - 사람(효과 큰 것): bank-account 쪽 네이버 수집·Search Console 색인 요청, Cloudflare API 토큰 갱신(12/23 전).
- **전체 점검 후속(2026-12-11 — 보고서 [`archive/2026-12-11-system-audit.md`](archive/2026-12-11-system-audit.md), 스프린트 날짜는 그대로, 빈 날·스프린트 사이에만):**
  - 빈 날(12/12~12/14): [x] W1 react 전체 JS 한도 80 → 87 kB(12/11, 브랜치 `ci/size-limit-total` — 조합과 같은 +10%) · [x] W2 E2E 가 인터넷에 요청하지 않게(12/11, 브랜치 `fix/e2e-offline-favicon`)
    · [ ] W3 문서 정리(11월 진행 기록 → HISTORY, 어긋난 숫자, 끝난 계획서 2개 → archive) · [ ] W4 dist/index.css 압축(brotli −1.02 kB, patch — 12/14 까지 머지되면 12/17 배포)
  - 스프린트 사이(12/31 배포 뒤): [ ] W5 의존성 3차(Radix patch·jsdom 31 — 막힘 풀림·css-what 경고) · [ ] W6 Playwright 1.65 + Ubuntu 26(막힘 풀림) · [ ] W7 CLAUDE.md 하위 폴더로 나누기(57 kB)
  - 여유 있을 때: W8 문서만 바뀐 경우 검사 건너뛰기 · W9 Storybook 11 평가 · W10 변이 테스트 시범. ⑨(12/18)는 보고서 #8(`/perf` 쪽 구성 변화가 다른 조작 값을 바꿈)을 함께 본다.
- **다음 스프린트 12/17 ~ 12/31 (2026-12-04 사용자 결정 — 1/7~ 계획을 당김, 배포 12/31 — 연말이라 1/7 로 미룰지는 그때):**
  - [ ] ① **바텀시트** — Drawer `side="bottom"` 에 손잡이·끌어 닫기·높이 맞춤(SEED·TDS·shadcn·MUI 4곳, 모바일 옵션·필터). 새 컴포넌트가 아니라 prop(minor).
  - [ ] ② **List·ListItem** — 설정·내 정보 행, 링크·버튼·Switch 를 얹는 행(HANUI·SEED·TDS(ListRow)·MUI·shadcn 5곳, DescriptionList 로는 누르는 행이 안 됨).
  - [ ] ③ (여유가 되면) **ToggleGroup**(필터 칩 여러 개 고르기·`aria-pressed` 토글, Vapor·SEED·TDS(Chip)·MUI·shadcn 5곳 — SegmentedControl 은 하나만. 지금 Tag 는 표시용).
- **기본 컴포넌트 후보(뒤로):** 하단 고정 버튼(TDS BottomCTA·FixedBottomCTA, SEED·Vapor 떠 있는 버튼 — 모바일 가입·결제 화면의 "다음"; 컴포넌트로 할지 Patterns 예시로 할지 설계 때, 가상 키보드·safe-area 주의),
  결과 화면(TDS Result — 완료·실패, EmptyState 확장으로 될지 먼저 봄), RadioCard(요금제·배송 방법, Vapor), 내비게이션 틀(헤더·사이드바 — 5곳 모두지만 화면 틀이라 Patterns 조립 예시가 먼저), Rating(MUI·TDS, 요청 시).
  하지 않음: 가상·보안 키패드(TDS — 웹은 OS 키보드·보조기기·자동 완성을 써야 함), 캐러셀(접근성)·차트·명령 팔레트·크기 조절 패널·타임라인·트리·Kbd·ScrollArea — 대상(한국 서비스 입력)과 멀다.
- 28번 Figma 다음 컴포넌트(요청 시): Select·RadioGroup·Switch·AgreementGroup·Alert·Modal, 아이콘 컴포넌트(Button 아이콘 자리).
- **외부 요청이 생기면(한국 키트·큰 기능):** Tag 입력(MultiCombobox 와 칩 공유), Combobox 비동기 검색.
- **막혀 있거나 시점을 기다림:** 의존성 2차(TypeScript 7 — typescript-eslint 지원 대기, ESLint 10 — jsx-a11y 지원 대기, jsdom 30 — Node ≥22.22.2, CI Ubuntu 26 — Playwright `-resolute` 이미지와 모든 workflow 함께).
  3.0 준비 — 후보가 쌓이면 `MIGRATION-3.0.md`(지금 후보: `strongInputBorders` 제거). 출시 시점은 사용자와 결정.
- 번들 조합 한도는 여유가 약 10% — 큰 기능 전에 어느 조합에 들어가는지 보고 필요하면 한도를 사용자와 정한다.

### 보류 (수요가 생기면)

- [ ] **shadcn/ui 레지스트리로 제공** (2026-10-21 외부 추천, 보류) — `POSITIONING.md` "하지 않을 것"(Tailwind 전용 복사형)과 충돌하고,
  컴포넌트가 vanilla-extract `.css.ts`·`vars` 에 기대어 복사해 가는 쪽이 빌드 플러그인을 따로 설정해야 한다(도입 장벽이 오히려 커짐).
  하려면 포지셔닝 변경을 사용자가 먼저 결정. korean-utils 반응을 본 뒤 headless 부분부터 검토.
- [ ] 한국 공휴일 도움 함수(`koreanHolidays(year)` 등) — 음력·대체·임시공휴일 때문에 해마다 갱신 필요. 지금은 `isHoliday` 로 받는다. korean-utils 에도 넣지 않음.
- [ ] 컴포넌트별 CSS 선택 import (구 P7-B) — 실제 CSS 가 전체 9.9 kB 라 우선순위 낮음.
- [ ] DateRangePicker 를 한 달력에서 끌어 고르는 방식.
- [ ] 아이콘 추가: Lucide 에서 가져오면 `svg/` 에 넣고 `generate`. 자체 아이콘은 같은 규격(24×24, stroke 2, round).

## 알려진 동작 (고칠 계획 없음 — 문서에 적어 둠)

- Select·DropdownMenu 의 목록 열기는 pointerdown(Radix 기본). KWCAG 문서 6.5.2 에 적어 둠.
- 공휴일은 라이브러리에 내장하지 않는다 — Calendar·DatePicker·DateRangePicker 에 `isHoliday` 로 넘긴다(보류: 도움 함수).
- Toast 알림 영역 단축키는 F8(Radix 기본) — 맥 키보드는 fn + F8.
- 성능(⑧, `apps/playground/perf/README.md`, CPU 4배 느리게): Combobox·MultiCombobox 는 맞는 항목을 모두 그린다 — 5,000개면 열기 ~600 ms·한 글자 입력 ~280 ms, 항목 수에 비례(흔한 크기 수백 개는 문제 없음).
  수천 개면 앞 칸으로 좁히라고 Guides·JSDoc 에 적음(보류: 입력 글자 콜백으로 서버 검색, 표시 개수 제한 — 요청이 생기면). 모달형 오버레이(DatePicker·Modal·Select)는 Radix 가 바깥을 aria-hidden·스크롤 잠금해
  쪽이 클수록 열 때 스타일 계산이 는다(500행 표와 함께면 DatePicker 열기 ~180 → ~280 ms). Table 500행 모두 선택 ~440 ms 는 행 500개를 다시 그리는 비용 — 쪽 나누기(50행 안팎)를 쓴다.
- 해결된 것: Slider·Progress 트랙 대비, RadioGroup 화살표 선택 누락(2026-10-19), 입력 칸·체크 컨트롤 테두리 대비(선택 토큰, 2.0 기본값 — P16-3).

---

## 진행 기록

> 2026-11-10 까지의 기록은 [`ROADMAP-HISTORY.md`](ROADMAP-HISTORY.md) 맨 아래 "진행 기록 보관".

| 날짜 | 내용 |
|---|---|
| 2026-11-11 | 사용자 유치 점검(런칭 6일 뒤): 스타 4·포크 0·외부 이슈 0·Discussions 0, npm react 평소 하루 15~30, 웹 검색 결과 없음, npm 검색 `kwcag` 3위뿐, Pages 루트 제목 `storybook - Storybook`·OG·sitemap 없음. "사용자 유치 플랜" 23~30번 추가(홈페이지 메타·랜딩 → korean-utils 입구 → shadcn 과 함께 쓰기 → 템플릿 → AI 도구 → Figma → 측정 → 노출), 새 컴포넌트는 외부 요청 때까지 미룸. 열린 버전 PR #30 |
| 2026-11-11 | 23번 A 홈페이지 메타: Storybook 제목(`title` 프리셋)·manager-head.html(description·canonical·OG·트위터 카드)·og.png(1200×630, `scripts/generate-og.mjs`)·sitemap.xml, playground OG 메타데이터. robots.txt 는 프로젝트 Pages 에서 읽히지 않아 제외. 빌드 결과물 index.html 로 태그 확인. 공개 API 변화 없음(changeset 없음), 시각 회귀 영향 없음 |
| 2026-11-11 | 24번 korean-utils 함수 문서: 소개 사이트 `/korean-utils/` 목록 + 10쪽(직접 입력·코드·알아 둘 점·React 컴포넌트 링크, 계좌 쪽 은행 코드 표), 쪽별 메타, `app/sitemap.ts`, E2E(코드 예시 결과 주석 계산 비교 포함). korean-utils description·keywords·homepage·README(patch) |
| 2026-11-11 | CI WebKit site E2E "다크 모드 토글" 간헐 실패 수정: 토글 직후 색 전환(120ms) 중에 axe 가 돌아 중간색 대비 위반(전환 중 실행 시 WebKit 1·Chromium 19개 → 기다리면 0 으로 재현). site·playground `axeViolations` 가 끝나는 애니메이션을 기다린다 |
| 2026-11-11 | Dependabot 보안 경고 2건(moderate): glob 13(GHSA-3g3m-2fjr-6pw4, Storybook docgen 플러그인)·minimatch 10(GHSA-g3hv-75wg-m249, typescript-eslint) — 상위 최신판도 옛 버전이라 `pnpm-workspace.yaml` 끝 overrides 로 glob 14·minimatch 11. 개발 도구만이라 changeset 없음. ci.yml react18 job 은 그 블록에 줄만 덧붙이게 |
| 2026-11-11 | 23번 B 소개 사이트: `apps/site`(Next.js 정적 export, Pages 루트) — 한국 키트 데모·대표색 바꾸기·소개·시작 방법, Storybook 을 /storybook/ 으로 옮기고 옛 `?path=`·iframe.html 주소 넘겨주기, assemble-pages.sh, CI build-site·site E2E 14(변이 2), 문서 링크 /storybook/ 으로. 공개 API 변화 없음(changeset 없음), 스토리·기준 이미지 영향 없음 |
| 2026-11-11 | 23번 배포 확인 + main CI site E2E 수정: 대표색 SegmentedControl 을 데모에서만 줄바꿈 허용(CI Linux 글꼴로 320px 에서 335px), fixture 가 hydration 과 /storybook/ 도착 중 먼저 오는 것을 기다림(WebKit 은 넘겨주기 전에 goto 가 끝남), Firefox bounce tracker·넘겨주기 중 끊긴 스크립트 경고 무시. 스타 4·포크 0·외부 이슈 0, 버전 PR #30 열림 |
| 2026-11-13 | 사용자 할 일 완료(Search Console·네이버 sitemap 제출 등), main CI 녹색, 스타 4·포크 0·외부 이슈 0, 버전 PR #30 열림. 24번 홍보 글은 블로그 저장소에서 관리 |
| 2026-11-13 | 25번: `examples/shadcn-starter` + Guides MDX(shadcn 변수 → overrides, 대비 모자란 변수는 잇지 않음) + README·llms.txt 링크. 검증 전부 통과(lint·format·build·size·typecheck·test 615·stories 666·build 3종·E2E 87+24) |
| 2026-11-14 | 26번 Next.js 템플릿 `examples/next-starter`(3단계 가입·로그인·내 정보, react-hook-form + zod, 스키마를 서버 액션과 공유, 단계마다 폼) + README·Patterns·llms.txt 연결. 브라우저 흐름 16개·axe 라이트·다크 0 |
| 2026-11-14 | 27번 AI 코딩 도구 규칙 파일: `docs/ai/bestow-ui.md` + 빌드 때 Pages `/ai/`(md·Cursor mdc)로, 규칙 속 이름을 export 와 대조(변이 확인), README·npm README·llms.txt 안내 |
| 2026-11-14 | 28번 Figma 1단계: 새 파일 BestOW UI Library 에 tokens → 변수 133·글자 스타일 9·그림자 6·Foundations 견본, 생성 스크립트 `scripts/generate-figma-tokens.mjs`·`docs/FIGMA.md`. Starter 요금제라 다크 모드·Code Connect 불가 |
| 2026-11-14 | 28번 Figma 2단계: 컴포넌트 세트 Button·TextField·Checkbox·Badge·VerificationCodeInput + 한국 입력 3(TextField 인스턴스), 컴포넌트 글자 스타일 4(생성 스크립트에도). Starter 페이지 3개·MCP 호출 한도로 정리 2건 남음 |
| 2026-11-14 | 기준값: 스타 4 · 포크 0 · 이슈 열림 0/닫힘 0 · Discussions ?(GITHUB_TOKEN 없음) · npm 평일 중앙값(최근 28일, 배포일·다음날 제외) react 12/일(12일) · korean-utils 5/일(14일) · tokens 5/일(15일) · icons 4/일(17일) — 같은 기간 react 합계 2,001(대부분 배포·CI) |
| 2026-11-14 | 29번 측정: `scripts/stats.mjs`(기준값 한 줄), Cloudflare Web Analytics(사용자 결정) — 배포 빌드에만 토큰으로 beacon, site E2E 로 테스트 빌드에 없는지 확인, SECURITY.md 공개. 토큰 등록은 사용자 |
| 2026-11-14 | 30번: 배포 주기 격주 목요일(SUPPORT.md·CLAUDE.md), 알리기 준비물 Artifact(velog·요즘IT·발표 제안서·커뮤니티) |
| 2026-11-14 | 16번: CONTRIBUTING "처음 기여하기" + README 링크, good first issue 초안 4개(커버리지로 찾은 실제 빈 곳 — presets 분기 2·en 2·Tag 14, vite-starter 영어 전환) |
| 2026-11-14 | 14번: Guides "TanStack Table 과 함께 쓰기" — 예시 스토리(정렬·검색·페이지·선택·결과 없음, play 테스트·변이 확인)와 문서(연결 표·접근성·서버 모드). 새 스토리 1개 시각 회귀 기준 이미지 생성 필요(main push 때 자동) |
| 2026-11-14 | 문서 정리: STABILIZATION 삭제(요약은 HISTORY), 파일럿·설계 기록 docs/archive, ROADMAP 503 → 약 120줄(옛 계획 절 403줄·11-10 까지 진행 기록 52줄은 HISTORY 에 그대로 보관). 미완료 항목 모두 "남은 일" 로, 깨진 링크 0 |
| 2026-11-14 | 도메인 bestow-ui.com(사용자 결정, 후보는 RDAP 로 조회): 옛 주소 68곳 교체(README·package.json homepage·문서·llms.txt·OG·canonical), 소개 사이트 basePath 기본 ''·E2E 를 루트 구조로, `robots.txt`(sitemap 위치) 추가. 4개 패키지 patch changeset. 연결 순서는 "사람이 할 일" |
| 2026-11-14 | bestow-ui.com 연결 확인: DNS(A·AAAA·www CNAME·인증 TXT), HTTPS, 16쪽 200(사이트·Storybook·playground·robots·sitemap·llms·ai·확인 파일), canonical·OG·sitemap 새 주소, 옛 `?path=`·`iframe.html?id=` 가 Chrome 에서 새 도메인 Storybook 으로, http·www → https 루트 |
| 2026-11-14 | 네이버 소유 확인 파일(사이트 루트, prettier 제외, E2E). SEO·GEO 조사(Storybook 문서는 같은 제목·canonical 에 JS 렌더라 검색에 안 잡힘) → 계획서 `SEO-GEO-PLAN.md`(한국 키트 13쪽 정적 문서·JSON-LD·비교 쪽·GEO 점검) |
| 2026-11-14 | 사용자: bestow-ui.com 을 Google Search Console·네이버 서치어드바이저에 등록하고 sitemap 제출 |
| 2026-11-15 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0(good first issue #31~#34 등록됨) · npm 평일 중앙값 react 14/일 · korean-utils 6/일 · tokens 5/일 · icons 6/일 |
| 2026-11-15 | SEO·GEO Task 1·2: 소개 사이트 `/components/<slug>/` 한국 키트 13쪽(정적 HTML) — 글은 `kit.ts`, props·키보드·스크린리더·선택 기준은 빌드 때 소스(`source.ts` — react 소스·componentA11y·choosing, 못 찾으면 빌드 실패)에서. 데모 13(날짜는 오늘 고정, 주소는 가짜 공급자), site 단위 테스트(변이 확인)·E2E 18(5회 반복), 코드 예시 tsc 확인, Storybook 링크 index.json 대조. `publicTypes` 를 `scripts/lib/public-types.mjs` 로 |
| 2026-11-15 | CI Cross-browser (firefox) 실패: site E2E 주민번호 붙여넣기 — `new ClipboardEvent('paste', { clipboardData })` 가 Firefox 에서 빈 값. 이벤트에 `clipboardData` 를 defineProperty 로 붙이고 앞칸에 직접 보내게(Chromium·WebKit 5회 반복, 붙여넣기 처리 끈 변이로 실패 확인). Firefox 통과는 push 뒤 CI 로 |
| 2026-11-15 | 확인: main CI 전부 녹색(Firefox 붙여넣기 E2E 수정 통과), 배포된 `/components/` 쪽 200·canonical 새 주소. |
| 2026-11-17 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · npm 평일 중앙값 react 13/일 · korean-utils 6/일 · tokens 5/일 · icons 5/일. main CI 녹색, 버전 PR #30 열림, `/ai/bestow-ui.md`·`.mdc` 200 확인 |
| 2026-11-17 | SEO·GEO Task 3: 소개 사이트 `/components/` 목록 쪽(13쪽 링크·쪽 메타), 머리글 `컴포넌트`, 컴포넌트 쪽 이동 경로 가운데 항목 링크, 첫 화면·함수 목록·함수 쪽의 컴포넌트 링크를 사이트 쪽으로(함수 쪽엔 Storybook 링크도), sitemap 14개, llms.txt 한 줄. guides `component.slug` + 단위 테스트(변이 확인), E2E 87+45 |
| 2026-11-17 | Next.js 16.4.2 → 16.4.6(GHSA-pc58-hwjq-p385 등 moderate 5건, 16.4.5 에서 고침): site·playground·next-starter 범위 `^16.4.6`(하한을 올려 옛 버전으로 내려가지 않게), lockfile 은 next·@next/* 만. next-starter build, 검증 전부 통과(test 615·stories 670·E2E 87+45). 앱 전용이라 changeset 없음 |
| 2026-11-17 | SEO·GEO Task 4 JSON-LD: `app/structured-data.tsx` — 첫 화면 SoftwareSourceCode, 함수 쪽 10·컴포넌트 쪽 13 에 TechArticle + BreadcrumbList(화면 Breadcrumb 과 같은 `Crumb[]` 에서), `<` → \u003c 직렬화. 단위 테스트 5(변이 확인), E2E 3개 spec 에 단언(`fixtures.jsonLd`), 검증 전부 통과. 리치 결과 테스트는 배포 뒤 |
| 2026-11-17 | Search Console "리디렉션이 포함된 페이지" 1건 = `http://bestow-ui.com/`(HTTPS 넘겨주기, 의도한 것). sitemap 32개·사이트 안 링크 24개 모두 200 |
| 2026-11-17 | SEO·GEO Task 5 비교 쪽 `/compare/`: BestOW·Vapor·HANUI·shadcn/ui·MUI 표(칸마다 공식 문서 근거, 확인한 날짜, "찾지 못함" 뜻, 다른 선택지 안내), 데이터 `app/compare/data.ts`, 머리글 `비교`·sitemap·llms.txt·JSON-LD. 다시 확인해 MUI 접근성(WCAG 2.2 A·AA 보고서 초안)·대비(contrastThreshold) 칸을 README 표에서도 고침. E2E 6(axe 라이트·다크·320·390px), 검증 전부 통과(E2E 87+51) |
| 2026-11-17 | 리치 결과 테스트: 첫 번째는 배포 끝나기 1분 전에 크롤링돼 "없음". 컴포넌트 쪽 재테스트 Breadcrumbs·Articles 유효 2·오류 0, Articles 권장 속성 경고 → `image`(og.png)·`author`(Dev-BestOW 조직)·`datePublished`·`dateModified`(데이터 파일의 날짜 상수, +09:00) 추가. 단위 22·E2E 87+51 |
| 2026-11-17 | 리치 결과 재테스트: 경고 0(사용자 확인). SEO·GEO Task 6: `docs/GEO-CHECK.md`(질문 5개·Search Console·Cloudflare AI 유입 기록 표), CLAUDE.md 에 `/components/`·`/compare/`·JSON-LD·날짜 상수 규칙, 루트·react·korean-utils README 의 한국 키트 링크를 사이트 쪽으로(react·korean-utils patch changeset). SEO-GEO-PLAN 끝 |
| 2026-11-17 | Context7 등록(사용자): /dev-bestow/bestow-ui finalized, 조각 928 — 한국어인데 언어 불일치 없이 색인. 직접 추가해 이미 "Owned by your teamspace"(Claim 불필요). 출처에 ROADMAP·CLAUDE.md 등 내부 문서가 섞여 루트 `context7.json`(기본 제외 + 내부 문서 9개, 규칙 12개 — 스키마 한도 확인, 이름 23개 export 대조) |
| 2026-11-17 | Context7 저장소 설정 적용(사용자 Switch·Refresh): 조각 928 → 434, 출처 16개 파일 모두 사용자 문서(README 들·Storybook MDX·MIGRATION·CONTRIBUTING·llms.txt), 내부 문서 0, 규칙 12개 모두 "LIBRARY RULES" 로 나감, 영어 설명 반영. 확인: `curl -s "https://context7.com/api/v1/dev-bestow/bestow-ui?type=txt&tokens=50000" \| grep '^Source:'` |
| 2026-11-17 | Context7 인증(사용자 신청, 자동 심사) 통과: `verified: true`·trustScore 7.5(스타 4 라 자동 인증은 안 됐고 양식으로 신청). 설정은 이제 `context7.json` 으로만 바뀜(관리 화면은 읽기 전용, 버전 감지만 화면에서) |
| 2026-11-17 | 네이버 URL 검사 경고(제목 40자·설명 80자 초과) — 29쪽 중 26쪽이 넘음. 화면 h1·머리말은 두고 메타만: `seo.ts` `pageTitle`(사이트 이름은 40자 안에 들 때만), kit.ts `metaDescription`(summary 를 줄인 것, 대조함), 첫 화면·목록·비교 설명 줄임, h1 이 40자 넘던 카드번호·기간 선택 제목 줄임. landing E2E 가 sitemap 의 모든 쪽 + 404 를 검사(변이 확인) |
| 2026-11-17 | 사용자: 네이버 URL 검사 재확인(길이 경고 해결), 새 쪽 수집·색인 요청(네이버 웹 페이지 수집·Search Console URL 검사 — `/components/`·`/compare/`·전화·사업자번호 쪽). 다음 측정은 12월 초 GEO-CHECK 첫 기록 |
| 2026-11-18 | 한국 키트 강화 계획 `KOREAN-KIT-PLAN.md`(초성 검색·AmountInput 빠른 금액·AgreementGroup 하위 항목, 12/3 목표) |
| 2026-11-18 | 🐛 Calendar 선택된 토요일 글자 대비: 토요일 규칙의 `:not([data-holiday])` 가 우선순위를 높여 선택 색(흰 글자)을 덮음 → 같은 우선순위로 낮추고 순서로 정함(토요일 → 일요일·공휴일 → 선택). 스토리 "선택된 토요일" 추가(고치기 전 axe 라이트·다크 실패 확인), patch changeset |
| 2026-11-18 | 한국 키트 강화(`KOREAN-KIT-PLAN.md` Task 1~3, 작업마다 커밋): ① korean-utils `matchesKorean`·`getChoseong`(초성·입력 중인 마지막 글자 `국미`→국민·`한`→하나) + Combobox·MultiCombobox 기본 필터 + 사이트 `/korean-utils/hangul-search/`, korean-utils 전체 한도 2.2→2.7 kB(사용자 결정)·"초성 검색 하나" 감시 항목 ② AmountInput `quickAmounts`·`showMaxButton`(누른 뒤 합계를 status 로 0.8초 뒤), 메시지 키 `quickAmounts`·`maxAmount` ③ AgreementGroup `children`(값에는 하위 value 만, items 에 없는 value 는 걸러 냄)·`AgreementSubItem`. 각각 TDD·변이 확인·E2E 5회 반복, 새 스토리 3개 |
| 2026-11-18 | 인프라 점검(읽기만): 사이트·주요 경로 200, 옛 주소·http·www 301, 인증서 Let's Encrypt ~2027-02-12, 도메인 Cloudflare 만료 2027-11-14·이전 잠금, 최근 Actions 100회 실패 0(main CI 취소 16/30 은 연속 push·기준 이미지 봇 커밋 때문, 마지막 커밋은 끝까지 검사), 방문 통계 스크립트 3곳 1개씩, sitemap 34. 메일 위조 방지 없음 → 사용자가 Cloudflare DNS 에 null MX `0 .`·SPF `v=spf1 -all`·DMARC `p=reject` 추가(1.1.1.1·8.8.8.8·원본 NS 확인). 남은 설정은 "사람이 할 일" |
| 2026-11-18 | 인프라 점검 2(gh 로그인으로): Secret scanning·Push protection·Private vulnerability reporting·Dependabot alerts 켜짐(열린 경고 0·비밀 경고 0), Dependabot security updates 꺼짐, Pages HTTPS 강제·도메인 verified, main ruleset(삭제·force push 금지), Actions 기본 권한 read·PR 승인 허용, deploy key·webhook 0, 협업자 본인뿐. 저장소는 조직이 아니라 개인 계정 소유 |
| 2026-11-18 | 인프라: `/.well-known/security.txt`(RFC 9116, 연락처 = GitHub 비공개 신고, Expires 2027-11-17 — site E2E 가 30일 전부터 실패) + Pages 배포 `include-hidden-files`(조립 스크립트가 security.txt 누락·다른 숨김 파일을 막음 — `.DS_Store` 넣어 변이 확인). 사이트 감시 `uptime.yml`(6시간마다, `scripts/uptime-check.mjs` — 쪽 9·넘겨주기 3·인증서 14일·security.txt 30일, 재시도 3회, 실패 시 GitHub 메일). 운영 사이트에 돌려 배포 전 security.txt 404 를 잡는 것 확인 |
| 2026-11-18 | 배포 확인: `/.well-known/security.txt` 200, Uptime 수동 실행 14개 모두 ✅. DNSSEC 완료 — `.com` DS(키 태그 2371, 알고리즘 13) 등록, 1.1.1.1 응답에 `ad` 플래그 |
| 2026-11-18 | 인프라: Dependabot security updates 켬(gh) + `.github/dependabot.yml`(npm·github-actions, 버전 올리기 PR 은 `open-pull-requests-limit: 0` 으로 끔, 커밋 접두어 ⬆️). size.yml PR 댓글은 Dependabot PR 에서 건너뜀(읽기 전용 토큰이라 실패했을 것). 패키지 dependencies 를 바꾼 보안 PR 은 changeset 을 더해 머지 |
| 2026-11-18 | 인프라: CAA `0 issue "letsencrypt.org"`(Cloudflare). Universal SSL 이 켜져 있으면 Cloudflare 가 자기 CA 4곳(comodoca·digicert·pki.goog·ssl.com)을 숨은 CAA 로 더해 꺼 둠(모든 레코드가 DNS only 라 쓰지 않음) → 네임서버·1.1.1.1·8.8.8.8 모두 letsencrypt.org 하나, 사이트 200·www 301 그대로. 인프라 보안 점검 항목 모두 끝 |
| 2026-11-19 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · npm 평일 중앙값 react 10/일 · korean-utils 5/일 · tokens 3/일 · icons 3/일. main CI 녹색, 버전 PR #30(react 2.2.0·korean-utils 0.5.0, 한국 키트 강화 포함) CI 녹색·머지 가능. 확인 끝: `/components/` 200·sitemap 14개, TanStack Table·AgreementGroup 하위 항목 기준 이미지 자동 생성됨 |
| 2026-11-19 | 첫 정기 배포(PR #30 머지): react 2.2.0·tokens 2.2.0·korean-utils 0.5.0·icons 0.2.1, provenance 있음, Release·Pages 배포 녹색. 새 폴더 설치로 `MultiCombobox`·`matchesKorean` export 확인. next-starter `create-next-app --example` 설치·build 통과(react 2.2.0·next 16.4.6). npm 검색 순위(korean-utils): 전화번호 1·주민등록번호 1·사업자등록번호 4·초성 11, kwcag 는 react 4 |
| 2026-11-19 | StackBlitz 예제 점검: headless Chrome 으로 링크를 열면 shadcn·vite 둘 다 "Cloning repo from GitHub" 에서 3분 넘게 멈춤(자동화 브라우저 문제로 보임 — 사용자 브라우저 확인 남김). 대신 두 예제를 새 폴더에서 npm 배포본으로 설치(react 2.2.0)·build·preview → 한국 키트 입력 렌더링, 휴대폰 번호 `010-1234-5678` 서식, 콘솔 오류는 파비콘 404 뿐 |
| 2026-11-19 | 사용자: shadcn-starter·vite-starter StackBlitz 링크 둘 다 브라우저에서 정상 확인(25번 끝). 자동화 Chrome 으로는 StackBlitz 확인이 안 되니 다음부터 사용자에게 부탁 |
| 2026-11-19 | 스프린트(11/19~12/3) 계획을 "Claude 가 할 일" 에. ① AI 도구 문서에 2.2.0: `docs/ai/bestow-ui.md`(여러 개 고르기에 MultiCombobox), `llms.txt`(초성 검색 Combobox·MultiCombobox·`matchesKorean`, AmountInput 빠른 금액, AgreementGroup 하위 동의, 초성 검색 쪽 링크), `context7.json` 규칙 12 → 14(최장 214자). 빌드 이름 대조 통과, 검증 전부 통과(test 160+4+640+22·stories 678·E2E 89+53). 첫 실행의 korean-utils 실패는 두 패키지가 같은 vitest 캐시를 동시에 지우던 `ENOTEMPTY`(다시 돌리니 통과). Context7 은 push 뒤 Refresh 해야 반영 |
| 2026-11-20 | ② 초성 검색 알리기: 소개 사이트 첫 화면 데모에 `정산 은행` Combobox(`KOREAN_BANKS`, 도움말 "ㄱㅁ 을 입력해 보세요") + landing E2E(ㄱㅁ → KB국민은행 고르기, 5회 반복·포함 검색 필터로 바꾼 변이에서 실패 확인). korean-utils npm 설명에 초성 검색·README 문서 목록에 초성 검색 쪽 링크(patch changeset), 루트 README 패키지 표에 초성 검색 |
| 2026-11-20 | 네이버 서치어드바이저 웹마스터 가이드 54쪽 전체 검토 → bestow-ui.com 34쪽 점검: 정상(robots text/plain·http·www 301·404 상태·사이트맵 절대 주소·canonical·viewport·alt), 고칠 것 4(파비콘 상대 경로·playground 중복 제목·이동 경로 "홈"·Storybook 제목 55자)는 "Claude 가 할 일" 에. CLAUDE.md 작업 규칙에 사이트 검색 노출 기준 |
| 2026-11-20 | 네이버 가이드 점검 4건(naver-seo 스킬 기준): ① 소개 사이트 파비콘 절대 주소(app/icon.svg → public, layout `icons` 에 `siteOrigin`), Storybook 파비콘은 `assemble-pages.sh` 가 `./favicon.svg` 를 절대 주소로 바꿈(못 바꾸면 배포 실패) ② playground 5쪽을 사이트맵에서 빼고 `noindex, follow`(사이트맵 34 → 29) ③ JSON-LD·화면 이동 경로 첫 이름 "홈" → "BestOW UI" ④ Storybook 제목 55 → 29자("BestOW UI 컴포넌트 문서 - Storybook"). 조립한 배포 폴더로 태그 확인, 검증 전부 통과(test 160+4+640+22·stories 678·E2E 89+53). playground 파비콘은 noindex 라 그대로 |
| 2026-11-20 | 조직 루트 저장소 `dev-bestow.github.io`: index.html 의 canonical·meta refresh 를 옛 `/BestOW-UI/` 에서 `https://bestow-ui.com/` 으로(두 번 넘어가던 것을 한 번에), robots.txt 의 다른 호스트로 넘어가는 Sitemap 줄 삭제. 네이버 사이트 목록 4개 정리 계획: 옛 http 블로그·dev-bestow.github.io 등록은 12월 초 삭제 |
| 2026-11-20 | 구글 Search Central 핵심 44쪽 정독(나머지 훑음) → 개인 스킬에 구글 기준 추가, 이름 `naver-seo` → `korean-seo`(0.3.0). 스킬 없이/있이 비교 테스트(구글 파비콘 형식에 SVG 없음을 모델이 몰랐음 → 고쳐짐). 검사기로 bestow-ui.com 구글 기준 남은 3건 발견("Claude 가 할 일") |
| 2026-11-20 | 구글 기준 3건(korean-seo 스킬): ① 소개 사이트 파비콘 SVG → PNG 96×96(`link rel="icon"` 하나, 절대 주소) + 루트 `favicon.ico`(32·48px), `scripts/generate-favicons.mjs` 가 `public/icon.svg` 에서 만듦. Storybook `favicon.svg` 는 그대로(구글은 호스트마다 첫 화면 파비콘만 씀) ② 첫 화면 `WebSite` JSON-LD(name "BestOW UI"·url) — 단위 테스트·landing E2E ③ Storybook description 113 → 75자(manager-head.html) |
| 2026-11-20 | 브랜치 흐름을 GitHub Flow 로 결정(main 하나 + 짧은 작업 브랜치 → PR → squash, develop·release 없음 — 배포 시점은 changesets 버전 PR). `.github/rulesets/main.json`(PR 필수·squash 만·필수 검사 5개·우회는 관리자·release App) + `scripts/apply-repo-settings.sh`(병합 설정 포함, 사용자가 실행), PR 템플릿에 제목 = 커밋 제목·메인테이너 확인 목록, CLAUDE.md·CONTRIBUTING 작업 흐름 |
| 2026-11-20 | CI 시간 줄이기(브랜치 `ci/faster-ci`): 최근 성공 실행 기준 벽시계 약 7분(check 6.6분·WebKit 6.5분 한 줄 실행, Firefox 설치 2분 16초, 스크린샷 비교 3분 46초). ci.yml 을 check + stories×3 + e2e×3 + react18 로 나누고 브라우저 job 은 Playwright Docker 이미지(`--user 1001`, 설치 없음), visual workers 2 → 4. 필수 검사 5 → 9개(main.json) — 머지 전에 스크립트 재실행 필요 |
| 2026-11-20 | CI 나누기 PR #36 머지(CI 7분 → 4.3분, 필수 검사 9개 적용). 로그로 확인: Firefox 스토리는 원래 115~182초로 흔들림(컨테이너 탓 아님), 시각 회귀 workers 2 → 4 는 3.7 → 3.4분뿐(테스트당 0.68 → 1.25초, 4코어 CPU 포화). → 브랜치 `ci/visual-shard`: visual.yml 을 shard 2대 + 모아서 커밋하는 `Storybook screenshots` job 으로. 효과는 PR 에서 3회 측정 후 판단 |
| 2026-11-22 | `ci/visual-shard` 3회 측정(PR #37): 비교 단계 shard 최대 2.2·2.1·2.1분(이전 1대 3.7·3.7·3.7·3.4분), 시각 회귀 실행 전체 208·222·211초(이전 278·298·296·289초) — 편차보다 큰 개선. update 시험에서 버그 발견: 모은 폴더 `.visual-baselines` 가 점으로 시작해 upload-artifact 가 숨김 파일로 건너뜀(`No files were found`) → 마지막 job 이 기준 이미지 654개를 지운 커밋을 브랜치에 push. 폴더 이름을 바꾸고 update 는 업로드가 없으면 실패·받은 수가 절반 미만이면 커밋 안 함 |
| 2026-11-22 | 주석 근거 바로잡기(브랜치 `docs/ci-container-comment`): ci.yml 의 "root 면 Firefox 가 안 뜬다(Playwright 문서)" 는 문서에 없는 내용이라 "문서 예시를 따름, root 는 시험 안 함" 으로. visual 설정 주석의 기본 workers 50%(Playwright 소스)·러너 4 CPU(GitHub 문서)는 원문 확인, 측정값으로 고쳐 씀 |
| 2026-11-22 | ④ 소개 사이트 `/changelog/`(브랜치 `feat/site-changelog`): packages 4개의 CHANGELOG.md 를 빌드 때 읽어 배포 날짜별(최근 먼저)로 패키지 버전·종류(업그레이드할 때 확인할 변경·새 기능·고친 것)·항목. 날짜는 git 태그 커밋 날짜(태그 없는 icons·korean-utils 0.1.0 은 CHANGELOG 에 들어간 커밋), 얕은 기록이면 빌드 중단 → ci.yml e2e·storybook.yml checkout `fetch-depth: 0`. 커밋 해시·Updated dependencies 제거, 마크다운은 직접 그림(굵게 안 코드·링크 안 코드, 가림 예시 별표는 굵게 아님 — 단위 테스트 8개, 변이로 실패 확인). 첫 화면 "더 보기"·sitemap 에 연결, JSON-LD TechArticle(modified = 최근 배포일)+BreadcrumbList. E2E changelog.spec(제목·날짜 순서·최신 react 버전 id·해시 없음·axe 라이트·다크·320·390px) |
| 2026-11-23 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · npm 평일 중앙값(최근 28일, 배포일·다음날 제외) react 10/일 · korean-utils 5/일 · tokens 4/일 · icons 3/일. 버전 PR #35 열림(12/3 머지) |
| 2026-11-23 | ③ 방문 통계(Cloudflare GraphQL API, 11/14~23): 모든 행 sampleInterval 10 — 받은 기록 27건(대시보드 Visits 90 은 10배 추정). 한국 Mac Chrome 쪽 이동 17건은 11/14·11/17 배포 확인 시각과 겹쳐 우리 방문으로 봄(가설), 바깥 유입 google 1·bing 1·github 1·직접 7, 네이버·velog·블로그·AI 0, `/components/`·`/compare/` 바깥 유입 0. 쪽을 고를 근거가 못 돼 ⑥ 은 Search Console 실적으로. bestow-ui.com 방문 집계는 정상 |
| 2026-11-23 | Search Console 실적(11/12~20, 웹): 노출 16·클릭 1(11/16 `/storybook/` 1위 — 이름 검색으로 봄), 한국만, 데스크톱 11·모바일 5. 노출 쪽: `/korean-utils/bank-account/` 9(평균 29.6위)·`resident-number/` 5(17위)·첫 화면 2·`/compare/`·`/components/` 1. 드러난 검색어 3개 모두 정보 검색("토스뱅크 은행 코드" 55위·"토스뱅크 코드번호" 61위·"여자 주민등록번호 앞자리" 47위) — 개발자 검색어(React·컴포넌트)는 아직 0 |
| 2026-11-23 | Search Console 색인(11/16 기준, 11/20 수정 전): 색인 9 · 안 됨 18 — 발견됨·미색인 9(새 도메인, 기다림)·리디렉션 3(http·www·옛 주소, 정상)·크롤링됨·미색인 3(`/components/`·`/compare/`·`/korean-utils/resident-number/`, 11/17 크롤링)·표준 없는 중복 3(모두 `/storybook/iframe.html?id=…`·`?path=…`). 브랜치 `fix/storybook-iframe-noindex`: `.storybook/preview-head.html` 에 `noindex, indexifembedded`(구글 robots meta 문서 — indexifembedded 는 noindex 와 함께일 때만), assemble-pages.sh 가 배포 폴더에서 확인 |
| 2026-11-23 | ⑥ (브랜치 `feat/site-korean-utils-tables`, Search Console 노출 14/16 이 함수 문서 두 쪽): `/korean-utils/resident-number/` 에 뒷자리 첫 숫자 표(1~8·9·0 → 세기·성별·내외국인, `parseResidentNumber` 로 만듦 — "앞자리는 생년월일" 안내), `/korean-utils/bank-account/` 칸 제목 "은행 코드표"·기준 달(`bankCodesCheckedAt`, bank.ts 주석과 같은지 단위 테스트). 함수 문서 날짜를 쪽별 `modified` 로 — 고친 두 쪽만 11/23. 제목·설명은 그대로. 배포 뒤 Search Console 에서 resident-number 색인 생성 요청(사용자) |
| 2026-11-23 | ⑤ Figma 정리 2건(MCP 한도 풀려 있음): Checkbox `icon` 프레임 12개의 숨김 흰 채우기 삭제(스크린샷 확인), Korean Kit 페이지 변수 연결 감사 — 인스턴스 밖 연결 안 된 값은 세트 테두리 상자 모서리 하나뿐(모든 세트 공통 장식, 둠). 코드 변화 없음 |
| 2026-11-23 | 문서 쪽 화면 날짜(브랜치 `feat/site-visible-dates`): 구글 "Influence your byline dates" 원문 확인 — 보이는 날짜를 두고 구조화 데이터와 맞추라고 권함(필수는 아님). 머리에 `DocDates`(게시·마지막 수정, `<time dateTime>`, 같으면 게시만) — 한국 키트·함수 문서·비교·변경 기록이 JSON-LD 와 같은 dates 값을 씀. E2E `expectVisibleDates`(변이: 수정일 자리에 게시일 → 3종 실패). 한국 키트 13쪽은 아직 날짜 하나를 함께 씀(쪽별 `modified` 는 선택) |
| 2026-11-24 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · Discussions ?(GITHUB_TOKEN 없음) · npm 평일 중앙값(최근 28일, 배포일·다음날 제외) react 9/일(15일) · korean-utils 4/일(15일) · tokens 3/일(16일) · icons 2/일(17일) |
| 2026-11-24 | 한국 키트 쪽별 고친 날(브랜치 `feat/kit-page-modified`): `KitPage.modified`·`kitDatesFor` — guides.ts 와 같은 방식. 11/18 에 실제로 바뀐 쪽은 AmountInput(빠른 금액)·AgreementGroup(하위 항목)뿐이라 공통 날짜를 11/17 로 바로잡고 두 쪽만 11/18(git 기록으로 확인, Calendar 11/18 수정은 CSS 라 글 변화 없음). `kit.test.ts`(망가뜨려 실패 확인), CLAUDE.md 날짜 규칙에 키트 쪽 추가 |
| 2026-11-24 | IndexNow(브랜치 `feat/indexnow`): `scripts/indexnow.mjs` — build job 이 배포 전 떠 있는 sitemap 과 비교해 바뀐 주소만 고르고, deploy 뒤 네이버(`searchadvisor.naver.com/indexnow`)·`api.indexnow.org` 에 POST(실패는 경고만, 키 파일이 보일 때까지 최대 5분 대기). sitemap 에 문서 쪽 `lastmod`(쪽 머리·JSON-LD 와 같은 날짜 — compare·changelog 날짜를 데이터 파일로 옮겨 한 곳에서). 옛 sitemap 에 lastmod 가 없으면 보내지 않음(도입 첫 배포에 30쪽을 한꺼번에 보내지 않게). 키 파일 `apps/site/public/6326583d….txt` + assemble-pages·uptime-check·E2E 확인, 단위 테스트 6개(변이 확인). 네이버 IndexNow 문서는 자동 접근이 막혀 korean-seo 스킬 참고 자료(11/20 원문)·indexnow.org 문서 기준 |
| 2026-11-24 | 문서 쪽별 OG 이미지(브랜치 `feat/site-page-og-images`): 28쪽(함수 11·한국 키트 13·목록 2·비교·변경 기록)에 `public/og/<경로>.png`(1200×630, 장당 약 35 KB) — `scripts/og-page.html` 에 빌드된 쪽의 h1(" — " 뒤는 부제)·이동 경로·패키지/컴포넌트 이름을 넣어 시스템 Chrome 으로 찍음(`generate-og.mjs pages`, 칸을 넘치면 실패). og:image·JSON-LD image 를 `ogImagePath(path)` 로. 찍은 제목은 `og-manifest.json` — landing E2E 가 모든 쪽의 h1·이미지 200·5,000바이트 초과·이미지 서로 다름을 확인. 첫 화면은 그대로 og.png |
| 2026-11-24 | Search Console(사용자): 4쪽 색인 생성 요청, "표준 없는 중복 페이지" 수정사항 확인 접수(Storybook `iframe.html?id=…` — PR #40 noindex), 사이트맵은 다시 제출하지 않음(lastmod 는 구글이 다시 읽음) |
| 2026-11-25 | IndexNow 첫 전송을 겸한 문서 보강(브랜치 `docs/site-page-refresh`): `/korean-utils/business-number/` 에 "번호 구성과 가운데 두 자리 표"(개인 과세 01~79·면세 90~99·80·89·영리법인 본점 81·86·87·88·지점 85·비영리 82·국가 83·외국법인 84 — korean-utils 에 없는 참고 자료라 Tables.tsx 에 값으로, 국세청 원문(사업자등록 사무처리규정)은 law.go.kr 에서 못 읽어 안내 자료 여러 곳이 같은 값인 것으로 확인), 알아 둘 점 한 줄, 그 쪽만 `modified` 11/25, E2E 1. 제목·설명은 그대로. Search Console 신호가 있는 두 쪽은 11/23 에 고쳐 결과를 기다리는 중이라 건드리지 않음 |
| 2026-11-26 | 검색 콘솔 점검(korean-seo `check-site.py`, Yeti UA): bestow-ui.com 30쪽·jiwon-seok.com 57쪽 robots·301·404·파비콘·메타 오류 0 — `/storybook/` 본문 0자·h1 없음(JS 로 그림, 검색용은 `/components/`·`/korean-utils/`)과 og.png 2쪽 공유는 그대로. `/korean-utils/business-number/` 네이버 수집 요청·Search Console 색인 생성 요청(사용자, 11/26). 블로그 쪽 결과는 astro-blog 에 |
| 2026-11-26 | Search Console "발견됨 - 현재 색인이 생성되지 않음"(사용자 내보내기, 차트는 11/16 까지): 9쪽 모두 크롤링 전(최종 크롤링 1970-01-01) — `/korean-utils/` 목록·business-number·extra-address·korean-date·phone-number 와 playground 4쪽(`/playground/`·interactive·navigation·signup). playground 는 이미 `noindex, follow`(데모라 사이트맵 밖) → 크롤링되면 noindex 제외로 옮겨 가는 게 정상, 할 일 없음. 함수 문서 4쪽 색인 생성 요청 + 아직 안 한 쪽 네이버 수집 요청 21쪽(사용자, 11/26 끝). 11/17 이후 만든 쪽은 보고서 기간 밖 |
| 2026-12-01 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · Discussions ?(GITHUB_TOKEN 없음) · npm 평일 중앙값(최근 28일, 배포일·다음날 제외) react 6/일(15일) · korean-utils 4/일(15일) · tokens 4/일(16일) · icons 4/일(17일). main CI 녹색, 버전 PR #35 열림(12/3 머지) |
| 2026-12-01 | ⑦ GEO 첫 기록(`GEO-CHECK.md`, Search Console 칸만 남음): ChatGPT 0/4(Q5 안 물음)·Gemini 0/5·Perplexity 3/5 인용(Q3~Q5 — 첫 화면·GitHub·Context7 llms.txt·GeekNews, Q3 "일반 민간 서비스는 BestOW UI"). 문서 쪽 인용 0, 틀린 설명 1(AgreementGroup 항목 키 `id` — 우리 문서는 `value` 로 맞음). Gemini Q4 는 HANUI 1순위. Cloudflare(11/14~12/1, sampleInterval 10 — 받은 기록 47건): AI 유입 0, 바깥 유입 google 2(11/17 `/storybook/`·11/25 `/components/`)·github 1·bing 1. 공유 링크는 시스템 Chrome 으로 읽음(정적 가져오기는 빈 쪽), 다음 달부터 질문마다 새 대화 |
| 2026-12-01 | Search Console(사용자 내보내기): 실적 지난 28일 노출 160·클릭 3(11/23 의 16·1 에서 늘어남, 11/26 하루 56) — 노출 쪽 bank-account 48(22.5위)·`/components/resident-number-input/` 43(5.1위)·resident-number 32. 검색어는 이름 `bestow` 5(처음)·"○○은행 계좌번호 형식" 묶음 11(부산·경남·새마을금고·전북, 10위 안팎 — 쪽에 은행별 형식이 없음)·주민번호 정보 검색. 색인(11/27) 30·안 됨 15(중복 5·대체 4·리디렉션 3·발견됨 2·크롤링됨 1). ⑦ 끝 |
| 2026-12-01 | 사용자: 네이버 서치어드바이저의 옛 `https://dev-bestow.github.io` 등록 삭제, 조직 루트 저장소 `dev-bestow.github.io` 삭제(보관은 Pages 가 남아 확인 파일도 남으므로). 확인: 저장소 API 404·확인 파일 404, 옛 `/BestOW-UI/`·`?path=` 는 bestow-ui.com 으로 301 그대로(루트는 CDN 캐시 10분 뒤 404). landing E2E 주석 갱신 |
| 2026-12-03 | 12/3 정기 배포: 버전 PR #35·cross-spawn #50 머지(사용자). Dependabot 보안 경고 ws 8.22.0(GHSA-37g9-w4hg-h9qr, high — pong 응답 메모리 DoS, 12/1 공개)는 자동 업데이트가 실패(로그 못 읽음, `pnpm update` 도 @vitest/browser 쪽은 그대로) → `pnpm-workspace.yaml` overrides `ws@8: ^8.23.0`(lockfile 모두 8.23.1, 브랜치 `fix/ws-security`). 개발 도구만이라 changeset 없음. 검증 전부 통과(test 850·stories 678·E2E 89+64) |
| 2026-12-03 | 배포 확인: korean-utils 0.5.1(설명·README patch 만 — react·tokens·icons 는 그대로) npm·태그·GitHub Release·사이트 `/changelog/` 반영. bank-account 쪽 보강(브랜치 `docs/bank-account-formats`): Search Console 의 "○○은행 계좌번호 형식" 검색어(부산·경남·새마을금고·전북)에 답하려 했으나 은행 공식 형식 안내가 없고 자료(2006·2019 정리글 — 서로 같은 표, 2017 이데일리, 나무위키는 자동 접근 403)가 오래되고 어긋나서(전북 자료 없음, 경남 2016 나무위키뿐) 사용자 결정으로 표 대신 "은행마다 계좌번호 형식이 다른 이유" 절 — 지점·상품 코드, 같은 은행도 시기별로 다름(신한 11→12·국민 12→14, 자료 셋이 일치), 평생계좌번호, 확인 방법(통장·앱, 예금주 조회·1원 인증), 숫자만 받는 이유. 그 쪽만 `modified` 12/3, 제목·설명 그대로, E2E 1. 참고: 블로그 글 하나가 경남은행 평생계좌번호를 8~11자리로 적음 — 사실이면 `isValidAccountNumber`(10~16)가 거절한다, 공식 확인 전이라 코드는 그대로 |
| 2026-12-03 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · Discussions ?(GITHUB_TOKEN 없음) · npm 평일 중앙값(최근 28일, 배포일·다음날 제외) react 5/일(16일) · korean-utils 5/일(16일) · tokens 3/일(17일) · icons 3/일(17일). 스프린트 12/3~12/17 정함(① 첫 사용 점검 ② 통계 ③ 통계로 고르는 작업 ④ good first issue) — 11/19~12/3 스프린트 ①~⑦ 은 ROADMAP-HISTORY 로. 평생계좌번호 자릿수 재확인: 신한 10~14·우리 10~11·IBK 8자리 지정 + 은행 2자리(기사·공지) → `isValidAccountNumber`(10~16) 그대로 |
| 2026-12-04 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · Discussions ?(GITHUB_TOKEN 없음) · npm 평일 중앙값(최근 28일, 배포일·다음날 제외) react 4/일(17일) · korean-utils 5/일(16일) · tokens 3/일(18일) · icons 3/일(17일). main CI 녹색, 열린 PR 없음 |
| 2026-12-04 | ① 첫 사용 점검(브랜치 `docs/first-use-setup`): 빈 `create-next-app`(기본값 — Next 16.5.0·React 19.3·Tailwind 4·Cache Components 켬)·`create-vite` react-ts 에 npm 배포본 react 2.2.0 을 README 만 보고 설치 → 첫 화면(서버 컴포넌트 Card·Typography + PhoneNumberInput·AgreementGroup·Toast)까지 각 1분 안팎(사람 기준이 아닌 Claude 실행 시간), 빌드·콘솔 오류 0. 막힌 곳은 모두 **템플릿 전역 CSS**: (1) create-next-app `globals.css` 를 `styles.css` 보다 먼저 불러오면 Tailwind 클래스가 컴포넌트에 안 먹음(`bestow` 가 마지막 레이어 — Guides 에만 있던 `@layer theme, base, bestow, components, utilities;` 로 해결 확인), (2) 템플릿 `body` 다크 배경 + README `theme="light"` → OS 다크에서 검은 페이지에 흰 카드(README 예시에 `minHeight: '100vh'`·`body margin 0` 이 없었음 — Storybook·예제엔 있음), (3) Vite `index.css` 의 `h1`·`#root` 가운데 정렬이 Typography·라벨·Toast 를 덮음. README 두 개·Storybook 시작하기에 "기본 템플릿이라면" 안내 + react patch changeset(npm README). 예제: vite·shadcn·next-starter 와 README 의 `create-next-app --example` 모두 배포본으로 설치·빌드·라이트/다크 콘솔 오류 0, StackBlitz 링크 2곳 파일 있음. 남은 소음: Vite 예제 두 개 `favicon.ico` 404(첫 방문 콘솔) |
| 2026-12-04 | 예제 favicon(브랜치 `fix/example-favicons`): ① 에서 남은 vite-starter·shadcn-starter 첫 방문 콘솔 `favicon.ico` 404 — next-starter 와 같은 아이콘을 `public/favicon.svg` + `<link rel="icon">` 로. 배포본으로 다시 빌드해 라이트·다크 콘솔 기록 0·`/favicon.svg` 200 확인. 예제만이라 changeset 없음 |
| 2026-12-04 | 벤치마크 컴포넌트 비교(npm 배포본 Vapor UI 1.7.1·HANUI 0.3.1·SEED 3.6.0·MUI 9.6.0 + lab 9.0.0-beta.11, shadcn 레지스트리 65종 + 토스 TDS Mobile 2.5.1(공개 이름 126개) vs 우리 61종): 없는 것(6곳 중) — AlertDialog(5)·List(5)·토글/ToggleGroup(5)·바텀시트(4, Drawer bottom 은 있음)·TimePicker(3, 시간 전용은 MUI X 뿐 — 한국 키트 빈 자리)·하단 고정 버튼(3)·내비게이션 틀(6)·Rating(2)·결과 화면(1)·RadioCard(1). 사용자 결정: 외부 요청을 기다리는 것은 한국 키트만, 기본 컴포넌트는 요청 없이 추가 가능 → 다음 스프린트 12/17~12/31 AlertDialog·TimePicker, 1/7~1/21 바텀시트·List·(ToggleGroup) — 같은 날 한 스프린트씩 당김(이번 ⑤⑥, 12/17~ 바텀시트·List) |
| 2026-12-04 | ④ good first issue #31~#34 점검: 네 개 모두 유효 — 이슈에 적힌 커버리지 명령을 그대로 실행해 빈 곳이 남아 있음(presets.ts 분기 66.66·빈 줄 28-29, en.ts 75·88.88 — 빈 줄 110 → **112** 로 밀려 #32 본문 고칠 것, Tag 81.13·TagGroup 77.77), 적힌 기대값 5개는 임시 테스트로 모두 맞음, #33 의 `LocaleProvider`·`en` 은 배포본 2.2.0 에 있음. 설명은 이미 구체적이라(파일·코드·명령·완료 기준) 참여 0 의 원인은 **노출**로 봄. 모음 사이트 조건(12/4 확인): goodfirstissue.dev 는 기여자 10명 이상·좋은 첫 이슈 3개 이상 — 사람 기여자 1명이라 아직 못 냄, Up For Grabs 는 수치 조건 없음(유지보수자가 새 기여자를 돕고 작은 일 목록이 있으면 됨, `_data/projects/<이름>.yml` PR) → 등록은 사람. #33 은 직접 처리하지 않고 남김(유일한 문서·예제 이슈) |
| 2026-12-04 | ⑤ AlertDialog(브랜치 `feat/alert-dialog`, react minor): 방법 B — `@radix-ui/react-dialog` 위에 직접(실측 Modal 대비 +157 B vs Radix AlertDialog +465 B, alert-dialog 는 react-dialog 를 정확한 버전으로 고정해 두 벌 위험). `role="alertdialog"`·처음 포커스 취소·바깥 클릭/포커스로 안 닫힘(`onInteractOutside`)·Esc=취소·포커스 복귀, `onConfirm` Promise 면 로딩·닫기 막음·거절 시 유지, 요청 번호로 부모가 닫은 뒤 늦은 결과 무시(리뷰어가 찾음 — 테스트로 재현 후 수정), 타입 `(() => void) \| (() => PromiseLike)` (playground 빌드가 `() => ok && run()` 타입 오류로 찾음). 새 선택 문구 키 `confirm`·`cancel`. 단위 17(변이 6개 + playground 포커스 1개 모두 잡힘 — 테스트 둘은 처음에 거짓 통과: Radix 가 링크를 처음 포커스에서 건너뜀, 바깥 클릭은 pointerdown 뒤 click 이 와야 함), 스토리 5(라이트·다크 axe), SSR, playground `/orders` 행 메뉴·일괄 취소가 확인을 거침(닫는 버튼 "닫기", 일괄 취소 뒤 포커스는 "이 페이지 모두 선택" — 카드가 사라져 body 로 가던 것, 변이 확인) + E2E(Chromium·WebKit 5회 반복). 크기: 전체 77.06 → 77.36 kB, 오버레이 세트에 AlertDialog 를 넣어 34.99 → 35.38 kB(+0.39, 한도 38 — 이 조합에 없던 Button·Spinner 포함)(이름이 바뀌어 PR 크기 보고에선 새 항목), CSS 그대로. 문서: componentA11y·choosing·kwcag·README 표 2·AI 규칙·context7 규칙 |
| 2026-12-04 | ⑦ 성능 측정(브랜치 `ci/perf-measurement`, 패키지 변화 없음): playground `/perf`(Combobox·MultiCombobox 5,000개·Table 500행·DatePicker·AmountInput, 메뉴 밖), `apps/playground/perf/measure.mjs`(Playwright + CDP CPU 4배, 412×823, 로딩은 150ms·1.6 Mbps — 상호작용은 Event Timing 의 입력→다음 화면, 로딩은 LCP·CLS·TBT(load 뒤 조용해질 때까지)), `report.mjs`(⚠️ 구글 "좋음" 넘음·🔺 base 보다 20%+최소 차이 넘게 나빠짐), `perf.yml`(Playwright 이미지에서 PR·base 를 번갈아 5회 → 코멘트, 필수 검사 아님·보고만). 로컬 5회: 상호작용 회차 차이 ±5% 안쪽, TBT 는 가끔 한 회차 튐(중앙값). 200ms 넘는 것 — Combobox 열기 608·입력 416, MultiCombobox 입력 408, Table 모두 선택 464, DatePicker 열기 296 ms, 사이트 LCP 2.7~3.0초 → ⑧. 기록 `apps/playground/perf/README.md` |
| 2026-12-04 | ⑧ 느린 것 고치기(브랜치 `fix/combobox-search-speed`, korean-utils·react patch): CDP 지표로 스크립트·스타일·레이아웃을 나누고 표를 지운 쪽과 비교해 원인 확인. ① `matchesKorean` 한글 없는 검색어는 `includes`(5,000개 "1" 31 → 0.7 ms) — 이전 구현을 테스트에 두고 이름 10 × 검색어 31 조합 비교 + 사례 9개(변이 3개 모두 잡힘). ② Combobox·MultiCombobox 한 글자 입력에 거르기 두 번 → 한 번(목록 배열별 WeakMap 캐시, 호출 횟수 테스트 — 고치기 전 10회로 실패 확인). main 과 번갈아 5회: 입력 424 → 280·288 ms, 나머지 같음. ③ 사이트 LCP 2.7~3.0초는 `serve.mjs` 가 압축하지 않아 CSS 104 KB(실제 14 KB)를 받은 탓 → gzip 추가로 0.86~1.0초, 측정은 PR 쪽 서버로 base out 도 띄움. 남은 것은 알려진 동작으로(열기 ~600 ms 는 그리는 항목 수 — `content-visibility` 시험은 레이아웃만 절반·전체 효과 작아 안 씀, DatePicker 는 모달 오버레이 + 큰 쪽, Table 모두 선택). Guides 선택 기준·JSDoc 에 "수천 개면 앞 칸으로 좁히기". 3회 측정은 TBT 튄 값이 중앙값이 됨(`/orders` 520·230·96) — CI 는 5회 |
| 2026-12-04 | ⑧ 머지 뒤 PR #58 CI 성능 보고 확인(main 에 측정 도구가 생긴 뒤 첫 base 비교): Combobox·MultiCombobox 한 글자 입력 280 → 216 ms, 나머지 상호작용 ±8 ms 안, 사이트·playground LCP 0.66~0.71초(base 도 PR 쪽 gzip 서버로 재서 같음)·CLS 0·TBT 39~83 ms. CI 는 로컬보다 빠름(열기 432 vs 608 ms) — ⑨ 한도는 CI 값 기준으로. 아직 200 ms 넘는 것: Combobox 열기 432·입력 216·Table 모두 선택 368(알려진 동작). 세션 마무리 — 다음은 ⑥ TimePicker 설계 |
| 2026-12-06 | 문서 쪽 → 블로그 "만든 과정" 링크(브랜치 `docs/site-blog-links`, 블로그 세션에서 정한 반대 방향 링크, 패키지 변화 없음): 데이터 `apps/site/app/blog.ts`(8쪽 → 글 7개, 제목은 프론트매터 그대로), 절 `BlogPosts.tsx`(일반 `<a href>`, nofollow·새 창 없음) — 키트 5쪽·함수 2쪽·`/changelog/`. 그 쪽들 `modified` 12/6(변경 기록은 `changelogDates` 가 `linkedAt` 과 최근 배포일 중 늦은 날), 단위 테스트(링크 건 날 ≤ 쪽 수정일)·E2E(링크 문구·주소·rel 없음, 글 주소 넘겨주기 없이 200 — chromium 만 바깥 요청). 배포 뒤 IndexNow 가 8쪽을 보냄 |
| 2026-12-08 | ⑥ TimeSlotPicker(브랜치 `feat/time-slot-picker`, react minor — 설계 `archive/2026-12-08-time-slot-picker-design.md`): 이름은 TimePicker 대신 TimeSlotPicker(시각 입력이 아니라 정해진 칸 고르기 — `TimePicker` 자리는 비워 둠), 방식은 슬롯 격자(휠·입력+팝오버 기각). 네이티브 radio 를 칸 전체에 투명하게 덮음(1px 숨김은 Playwright `check()` 가 label 에 막힘), 이름 "오전 9:30 마감" 은 숨긴 글자 하나 + 화면 글자 aria-hidden(조각 숨김은 끝 공백이 잘려 "오전9:30"), `min`·`max`·`step`·`times`·`isTimeDisabled`·`hourCycle`·`groupByPeriod`·`unavailableLabel`, 새 선택 문구 키 `am`·`pm`·`timeUnavailable`·`timeWithPeriod`. 단위 24(변이 3개 잡힘 — 제어 reset 은 form-contract 가), 스토리 9(라이트·다크 axe), SSR·form-contract·disabled-opacity, playground `/interactive` "방문 예약" + E2E(키보드·마감 건너뛰기 Chromium·WebKit 5회, 고대비), 사이트 `/components/time-slot-picker/` 14번째 쪽(쪽별 `published` 추가, OG, 목록·첫 화면·비교 "14종" — compare modified 12/8), choosing·Patterns·componentA11y·kwcag·README 2·AI 규칙·context7·llms.txt. `/perf` 에 288칸 + measure.mjs 가 base 에 없는 조작은 건너뜀. 크기: 전체 77.62 → 78.65 kB, **CSS 11.62 → 11.85 kB(한도 12 — 여유 0.15)**. 성능: 로컬 부하(load 33~41)로 절대값 무효, 칸 memo 전/후 A/B 도 구분 불가 → PR CI 보고로 확인 |
| 2026-12-08 | PR #60 머지(auto-merge). CI 성능 보고(base 와 번갈아 5회 중앙값): TimeSlotPicker 288칸 칸 고르기 144 ms(새 항목), 나머지 조작 base 대비 ±32 ms 안(이 PR 이 건드리지 않은 조작 — 흔들림), 사이트 LCP 652~668 ms. 시각 회귀 새 기준 이미지는 봇 커밋 2010e48 |
| 2026-12-09 | CSS 크기 한도 12 → 13 kB(브랜치 `ci/css-size-limit-13kb`, 사용자 결정 — dist/index.css 11.85 kB 로 다음 컴포넌트(바텀시트·List·ToggleGroup) 자리가 없었음). `.size-limit.json`·CLAUDE.md 함정 절. 패키지 변화 없음(changeset 없음) |
| 2026-12-11 | PR #61(CSS 크기 한도 13 kB) 머지 확인 — main CI 15개 통과, 버전 PR #54 열림(12/17 머지), npm react 2.2.0. 사용자 결정: 스프린트 날짜는 당기지 않는다(12/4 처럼 다음 스프린트를 미리 시작하지 않음) |
| 2026-12-11 | 기준값: 스타 4 · 포크 0 · 이슈 열림 4/닫힘 0 · Discussions ?(GITHUB_TOKEN 없음) · npm 평일 중앙값(최근 28일, 배포일·다음날 제외) react 3/일(18일) · korean-utils 4/일(16일) · tokens 3/일(18일) · icons 2/일(18일) |
| 2026-12-11 | 전체 점검(조사·보고만 — 보고서 `archive/2026-12-11-system-audit.md`): 번들 한도 여유(전체 JS 1.7%·앱 기본 2.7%), CSS 미압축(minify 하면 brotli −1.02 kB), Firefox E2E 실패 2회의 원인은 운영 사이트 파비콘 외부 요청(OpaqueResponseBlocking — 로그로 확인), css-what 경고 3건(런타임 미사용, 상위 대기), 막힘 풀림 2(jsdom 30·31 — CI Node 22.23.5, Ubuntu 26 — Playwright resolute 이미지), CI 벽시계 3.9분·재실행 0, 커버리지 react 줄 98.35·분기 91.43. 후속 W1~W10 을 "남은 일" 에 |
| 2026-12-11 | 점검 W1: react 전체 JS 한도 80 → 87 kB(브랜치 `ci/size-limit-total`, 패키지 변화 없음 — changeset 없음). 근거: 78.65 kB 로 여유 1.35 kB(1.7%), 기능 하나에 0.3~1.03 kB(11/5 72.35 → 12/11 78.65, 5주 +6.3 kB) → 다음 스프린트 3개가 들어가면 넘음. 값은 대표 조합과 같은 규칙(현재 크기 +10% = 86.5 → 87, 여유 8.35 kB ≈ 지금 속도로 6주). 이 항목은 "큰 회귀만"(새 의존성이 통째로 딸려 오는 것) 감시 — 작은 회귀는 Button 하나·조합 항목이 잡는다. `.size-limit.json`·CLAUDE.md 명령어 절 |
| 2026-12-11 | 점검 W2: E2E 가 인터넷에 요청하지 않게(브랜치 `fix/e2e-offline-favicon`, 패키지 변화 없음). 원인(CI 로그): 사이트 쪽마다 파비콘을 운영 절대 주소로 받다가 CI Firefox 가 `OpaqueResponseBlocking` 경고 → 콘솔 0 검사 실패(12/1·12/4, 재시도도 실패). 기준값: 사이트 32쪽에서 바깥 요청 32번(전부 `icon-96.png`), playground 0. 고침: 바깥 요청 감시(`page.on('request')`, site·playground — 있으면 실패, 사이트 파비콘만 예외), Firefox 는 파비콘 불러오기 끔, Chromium 은 `--host-resolver-rules` 로 운영 주소를 못 찾게(그 콘솔 실패만 뺌), WebKit 은 파비콘을 받지 않음. 처음엔 `page.route` 로 운영 주소를 테스트 서버로 돌렸으나 route 가 HTTP 캐시를 꺼 쪽 순회 테스트가 병렬 실행에서 30초를 넘김(함수 판별 2/2·정규식 2/3 실패, 고치기 전 0/6) → 버림. 확인: 변이 2개(파비콘 예외 지움 → 실패, playground 바깥 fetch → 실패), Chromium 파비콘은 `ERR_NAME_NOT_RESOLVED`(인터넷 안 나감). 사이트 E2E 전체 소요(로컬, 부하 load 14~33에서 번갈아): 고치기 전 66·67·84·65·72 s(중앙값 67) vs 후 66·106·113·54·70 s(중앙값 70), 실패 0 — 흔들림 안. CI 전후는 PR 의 E2E 단계 시간으로(고치기 전 중앙값 chromium 70·firefox 116·webkit 134 s). 로컬 부하의 주원인은 GitHub Desktop(9일째 CPU ~180%) |
