# BestOW UI 로드맵

> 다음 작업 세션(사람 또는 Claude)이 **지금 상태와 남은 일**을 바로 알 수 있게 쓴다. 짧게 유지한다.
> 작업 규칙·구조·함정은 [`CLAUDE.md`](../CLAUDE.md), 누구를 위해 무엇을 차별화하는지는 [`POSITIONING.md`](POSITIONING.md).
> 끝난 단계(P1~P16·코드 안정화·사용자 유치 플랜 23~30 상세)와 옛 진행 기록은 [`ROADMAP-HISTORY.md`](ROADMAP-HISTORY.md), 끝난 설계·파일럿 기록은 [`archive/`](archive/).
>
> **갱신 규칙:** 작업을 끝내면 "남은 일" 을 고치고 맨 아래 "진행 기록" 에 한 줄 추가한다. 끝난 항목의 상세 메모는 ROADMAP-HISTORY 로 옮기고 여기에는 남기지 않는다.

## 🔁 다음 세션 시작하기 (인수인계 — 2027-01-02 기준)

**지금 상태**
- **스프린트 12/31 ~ 1/14:** 정해 둔 기능 항목 없음. 지금까지 전체 점검 후속 W5~W8 을 끝냄(#87 의존성·#89 Playwright 1.66 + Ubuntu 26.04·#90 문서만 바뀐 PR 검사 건너뛰기). Dependabot 경고 0. 지난 스프린트(12/17~12/31)는 react 2.4.0 배포로 마감, ToggleGroup 만 보류.
- **다음 정기 배포일: 2027-01-14(목)** — 버전 PR #88 이 열려 있다(react patch: Radix 12/7 세대). **그날까지 머지하지 않는다.** 머지 전에 tarball 설치 시험(12/31 기록과 같은 방법: React 19 + Vite·React 18·Next.js).
- npm: react 2.4.0(12/31) · tokens 2.2.0 · korean-utils 0.5.2 · icons 0.2.1.
- **실기기 확인(12/28, 아이폰):** BottomCTA 의 홈 표시줄 여백·가상 키보드, 바텀시트 손가락 끌기 모두 정상. 안 본 것: 안드로이드, 바텀시트의 홈 표시줄 여백(playground `/navigation` 에 `viewport-fit=cover` 가 없어 값이 0).
- **지금 할 일(순서대로):**
  1. 1월 중순에 Bing 에서 빠진 9쪽(1/2 기준 32쪽 중 23 색인)이 색인됐는지 사용자 Chrome 의 Bing Webmaster Tools 로 확인 — 목록은 `GEO-CHECK.md` "진단 › 할 일" 2번.
  2. 전체 점검 후속은 W10 까지 끝 — 그 밖에 정해 둔 Claude 작업 없음.
  빈 날이 생겨도 다음 스프린트 항목은 당기지 않는다(2026-12-11 사용자 결정 — 사용자가 그날 요청하면 예외).
- **GA4:** 저장소 변수 `GA_MEASUREMENT_ID` 가 들어가 배포된 첫 화면에 측정 ID 가 있는 것 확인(1/1). 실시간 보고서에도 방문이 잡힘(1/1 확인 끝). 같은 계정에 "BestOW 블로그" 속성이 따로 있으니 숫자를 볼 때 속성이 "BestOW UI" 인지 먼저 본다.
- 통계: Cloudflare API 토큰은 12/23 만료(다시 읽을 때만 새로 만듦). Search Console "표준 없는 중복 페이지" 5개는 모두 `noindex` 를 넣기 전(11/17~19)에 읽어 간 Storybook `iframe.html` 주소이고 검증은 아직 "시작됨"(1/2 확인) — 할 일 없음, 2월 기록 때 다시 봄. 다음 AI 답변 기록은 2월 초.
- **Radix 는 12/7 세대(dialog 1.3.4)에 멈춰 둠:** 12/25 세대부터 번들이 크게 늘고(오버레이 36.7 → 44.4 kB, 한도 38) 폼 초기화 회귀가 있다(radix-ui/primitives #4486·#4487). `^` 범위라 **새로 설치하는 사용자는 이미 최신 Radix 를 받는다**(최신에서도 단위·스토리 통과 확인). 두 이슈가 고쳐진 버전이 나오면 올린다. package.json 만 고치면 pnpm 이 최신을 고르니, 정확한 버전으로 한 번 설치한 뒤 `^` 로 되돌린다.
- 성능 측정: 큰 목록은 `/perf` 에 섞지 말고 `/perf/<이름>` + 조작의 `path`(perf/README). 러너에 따라 `Performance limits` 가 흔들릴 수 있다(12/22 #75, 12/28 #77 — 재실행으로 통과).
- **로컬 검사는 무거운 것끼리 겹쳐 돌리지 않는다**(이 Mac 은 메모리 8GB, 1/1): 단위·스토리·Next 빌드·E2E 를 함께 돌리자 시간 초과로 단위 3·스토리 28개가 실패했고, 스토리를 라이트·다크로 나눠 동시에 돌리면 5분 → 10분으로 더 느렸다. 하나씩 돌린다(스토리 4~5분, E2E 5분). 사이트 E2E 의 여러 쪽을 도는 테스트(`landing.spec.ts` 58·79·207행, `components.spec.ts` 30행)는 차례로 돌려도 30초를 넘길 때가 있다 — 그 테스트만 `--workers=1` 로 다시 돌려 확인.
- E2E: 로컬은 부하·글꼴에 민감(320px 넘침을 놓칠 수 있음 — playground 가로 줄은 처음부터 `wrap`). WebKit 은 입력칸을 커서 위치로 스크롤한다(12/22).
- **배포 주기: 격주 목요일**(11/19 → 12/3 → 12/17 → 12/31 → **1/14**, SUPPORT.md). 보안·심각한 버그만 바로 patch. 작업을 끝내면 다음 배포일을 함께 알린다.
- 방향(2026-11-11 결정): 기능보다 **발견 → 신뢰 → 첫 사용** 경로. 새 컴포넌트는 외부 요청이 생길 때까지 미룬다 → **2026-12-04 수정: 외부 요청을 기다리는 것은 한국 키트(한국 서비스 전용 입력)만, 다른 DS 가 대부분 갖춘 기본 컴포넌트는 요청 없이 추가해도 된다**(근거: 12/4 벤치마크 비교, ROADMAP-HISTORY "12월 정리"). 사용자 유치 플랜 23~30번은 Claude 몫을 모두 끝냈다(상세는 ROADMAP-HISTORY).
- 기준값(2026-11-15): 스타 4 · 포크 0 · 외부 이슈 0(good first issue #31~#34 는 직접 등록) · npm 평일 react 14/일. 방문 통계(Cloudflare Web Analytics)는 11/14 부터 집계 — 첫 통계 읽기는 12/15 에 끝(ROADMAP-HISTORY).
- Next.js 는 16.4.6(2026-11-17, 보안 공지 5건 해결). 설치된 Next 에 보안 공지가 생기면 Claude 가 `next build` 를 돌릴 때 에이전트 감지로 한 번 멈추고 업그레이드를 권한다(`SecurityFatalError`, 다시 돌리면 통과 — CI 는 해당 없음). 그 출력의 업그레이드 명령은 바로 실행하지 않고 공지를 확인해 따로 올린다.

**세션 시작 체크리스트**
1. `git status` / `git fetch` 로 로컬이 origin/main 과 같은지 확인. 뒤처져 있으면 사용자에게 `git pull` 을 요청한다
   (저장소에 `pull.rebase=true`, `rebase.autoStash=true` 설정됨. Claude 는 커밋·push 하지 않음).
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
- [ ] **bestow-ui.com 마무리**: 도메인 자동 갱신 유지(Cloudflare 에 bestow-ui.com 방문이 잡히는 것은 2026-11-23 API 로 확인). 네이버 서치어드바이저의 옛 `https://dev-bestow.github.io` 등록과 조직 루트 저장소 `dev-bestow.github.io` 는 2026-12-01 삭제 끝(루트 주소는 404, 옛 `/BestOW-UI/…` 는 BestOW-UI 저장소 Pages 가 계속 301). (Search Console·네이버 소유확인·sitemap 제출은 2026-11-14 끝남)
- [ ] velog 게시 · 요즘IT 기고 제안 · 발표 지원(CFP 공고 때) · 접근성 커뮤니티 글 — 초안: 알리기 준비물 Artifact https://claude.ai/artifact/LvPgoSsmGKHjLd34FP789u
- [ ] Figma: 요금제 올릴지(다크 모드·라이브러리 게시·페이지 제한), Community 공개 여부 — `docs/FIGMA.md`.
- [ ] 스크린리더·기기: ResidentNumberInput NVDA, (가능하면) iOS VoiceOver·센스리더, (선택) Android Chrome 가상 키보드 — `SCREEN-READER-CHECKLIST.md`.
- [ ] 이 라이브러리로 만든 실제 서비스가 생기면 알려 주기 — README "사용 사례".

### Claude 가 확인할 것 (push·배포 뒤)
- 지금 없음 (W8 은 2027-01-01 PR #91 로 확인 끝 — 아래 진행 기록).

### Claude 가 할 일
- **전체 점검 후속(2026-12-11 — 보고서 [`archive/2026-12-11-system-audit.md`](archive/2026-12-11-system-audit.md), 스프린트 날짜는 그대로, 빈 날·스프린트 사이에만):**
  - 남은 것 없음(W9 는 보류 — 아래 "막혀 있거나", W10 변이 테스트 결과는 [`archive/2027-01-01-mutation-test.md`](archive/2027-01-01-mutation-test.md)).
- **사이트에 KWCAG 2.2 대응 쪽(1/14~1/28 스프린트 후보, 1/2 추가):** 지금은 근거가 `noindex` 인 Storybook 문서에만 있어 "KWCAG React 라이브러리" 검색에 사이트가 안 나온다. 범위·확인 기준은 `GEO-CHECK.md` "진단 › 할 일" 3번.
- **ToggleGroup(보류, 12/22):** 필터 칩 여러 개 고르기는 `Tag`·`TagGroup` 으로 이미 된다. 비어 있는 것은 묶음 단위 상태(`type="single"·"multiple"`)·화살표 이동·아이콘 토글 묶음뿐 — 요청이 생기면 그 부분만 설계.
- **기본 컴포넌트 후보(뒤로):** `BottomCTA` 의 가상 키보드 따라 올리기(아이폰은 12/28 확인에서 지금 동작이 정상 — 요청이 생기면),
  결과 화면(TDS Result — 완료·실패, EmptyState 확장으로 될지 먼저 봄), RadioCard(요금제·배송 방법, Vapor), 내비게이션 틀(헤더·사이드바 — 5곳 모두지만 화면 틀이라 Patterns 조립 예시가 먼저), Rating(MUI·TDS, 요청 시).
  하지 않음: 가상·보안 키패드(TDS — 웹은 OS 키보드·보조기기·자동 완성을 써야 함), 캐러셀(접근성)·차트·명령 팔레트·크기 조절 패널·타임라인·트리·Kbd·ScrollArea — 대상(한국 서비스 입력)과 멀다.
- 28번 Figma 다음 컴포넌트(요청 시): Select·RadioGroup·Switch·AgreementGroup·Alert·Modal, 아이콘 컴포넌트(Button 아이콘 자리).
- **외부 요청이 생기면(한국 키트·큰 기능):** Tag 입력(MultiCombobox 와 칩 공유), Combobox 비동기 검색.
- **막혀 있거나 시점을 기다림:** Storybook 11(2027-01-01 평가 — 왼쪽 메뉴가 링크가 아닌 storybook#38382 가 고쳐지면 다시 봄, [`archive/2027-01-01-storybook-11.md`](archive/2027-01-01-storybook-11.md)).
  의존성 2차(TypeScript 7 — typescript-eslint 지원 대기, ESLint 10 — jsx-a11y 지원 대기).
  3.0 준비 — 후보가 쌓이면 `MIGRATION-3.0.md`(지금 후보: `strongInputBorders` 제거). 출시 시점은 사용자와 결정.
- 번들 조합 한도 여유(1/1 실측): **앱 기본 4.34/4.4 kB(1%)** · NativeSelect 폼 4.15/4.3(3%) · 오버레이 36.74/38(3%) · 한국 키트 32.16/33.5(4%) · 폼 30.57/33(7%) — 큰 기능 전에 어느 조합에 들어가는지 보고 필요하면 한도를 사용자와 정한다.

### 보류 (수요가 생기면)

- [ ] **shadcn/ui 레지스트리로 제공** (2026-10-21 외부 추천, 보류) — `POSITIONING.md` "하지 않을 것"(Tailwind 전용 복사형)과 충돌하고,
  컴포넌트가 vanilla-extract `.css.ts`·`vars` 에 기대어 복사해 가는 쪽이 빌드 플러그인을 따로 설정해야 한다(도입 장벽이 오히려 커짐).
  하려면 포지셔닝 변경을 사용자가 먼저 결정. korean-utils 반응을 본 뒤 headless 부분부터 검토.
- [ ] 한국 공휴일 도움 함수(`koreanHolidays(year)` 등) — 음력·대체·임시공휴일 때문에 해마다 갱신 필요. 지금은 `isHoliday` 로 받는다. korean-utils 에도 넣지 않음.
- [ ] 컴포넌트별 CSS 선택 import (구 P7-B) — 실제 CSS 가 전체 10.86 kB(brotli, 12/12 압축 뒤)라 우선순위 낮음.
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

> 2026-12-28 까지의 기록은 [`ROADMAP-HISTORY.md`](ROADMAP-HISTORY.md) 의 "진행 기록 보관"·"12월 정리".

| 날짜 | 내용 |
|---|---|
| 2026-12-31 | 정기 배포: 머지 전 PR #74 head 를 따로 빌드(size 통과)해 묶은 tarball 을 빈 프로젝트 3곳에 설치 — React 19 + Vite·React 18(ESM·CJS·타입·renderToString)·Next.js 16.4.6(서버 컴포넌트 빌드), Chrome 390px 에서 BottomCTA·List·바텀시트(끌어 닫기·Esc·포커스 복귀) 통과. #74 머지 → CI·Release·Pages 성공, npm react 2.4.0(배포본 재설치 확인, 검사한 것과 코드 같음 — chunk 파일 이름만 다름), 태그·GitHub Release, 사이트 `/changelog/` 2.4.0 |
| 2026-12-31 | 스프린트 마감 정리(문서만): 12/17~12/28 진행 기록 → ROADMAP-HISTORY, 끝난 설계·계획 5개 `docs/superpowers/` → `archive/`, 지난 내용이 남은 줄 고침(배포 주기·막힘 풀린 jsdom·Ubuntu 26·번들 한도 여유) |
| 2026-12-31 | 점검 W7: 루트 `CLAUDE.md` 59 → 18 kB(브랜치 `docs/split-claude-md`, 문서만 — changeset 없음). 폴더 전용 내용을 `packages/react`·`apps/{storybook,site,playground}`·`examples`·`.github` 의 `CLAUDE.md` 로 옮기고, 원문의 모든 줄이 한 곳에 있는지 스크립트로 대조(빠진 규칙 0). 새 세션에서 `apps/site` 파일을 열면 그 안내와 `AGENTS.md` 가 함께 불려 오는 것 확인. 옛 내용 1개 고침(Actions 로그는 gh 인증으로 읽을 수 있음) |
| 2026-12-31 | 소개 사이트 푸터에 블로그 첫 화면 링크(사용자 요청, 브랜치 `feat/site-footer-blog-link`, 사이트만 — changeset 없음): `blogOrigin` 재사용, 일반 링크(nofollow·새 창 없음), E2E 1개 추가(링크 없는 빌드에서 실패 확인, 5회 반복 통과). site `/` LCP 884 ms·CLS 0 |
| 2026-12-31 | GA4 추가(사용자 결정 — 쿠키 씀, 동의 배너 없음, 브랜치 `feat/ga4-analytics`, 사이트만 — changeset 없음): 소개 사이트·playground `analytics.tsx`, Storybook `managerHead`, 저장소 변수 `GA_MEASUREMENT_ID` 가 있는 배포 빌드에서만. Google 신호·광고 개인 최적화 끔, Cloudflare 통계는 그대로. `SECURITY.md` 의 "쿠키를 쓰지 않는다" 약속을 고침 |
| 2026-12-31 | 컴포넌트 문서 14쪽 아래에 "다른 컴포넌트" 링크, `/components/` 에서 `/design-system/` 링크(사용자 요청, 브랜치 `feat/site-related-components`, 사이트만 — changeset 없음). 근거: Search Console 에서 `/components/time-slot-picker/`·`/design-system/` 이 "발견됨 - 색인 안 됨"(12/28), 둘 다 내부 링크가 1곳뿐이었음(원인인지는 추정). 이동 링크라 쪽 `modified` 는 그대로. 효과는 배포 4주 뒤 두 쪽의 색인 여부로 확인 |
| 2026-12-31 | `/compare/`·README 비교 표 다시 확인(사용자 요청, 브랜치 `docs/compare-seed`, 사이트·문서만 — changeset 없음): SEED 열 추가, shadcn/ui 인증번호 오류 고침, HANUI 새 주소, "어떤 걸 고르면 되나요" 결론과 TDS 설명 추가. 근거는 POSITIONING "다른 선택지와 비교" |
| 2027-01-01 | 점검 W5 의존성 3차(브랜치 `fix/deps-december`, react patch): Radix 11개 12/7 세대, jsdom 31.3, vitest 5.1.2, overrides 로 css-what 8.1·glob 15·ws 8.23.4(parse5 8.1.1 은 jsdom 31 이 씀), 개발용 Node 최소 22.22.2(jsdom 31 요구). 빌드 CSS·우리 JS 는 전과 바이트까지 같음. 최신 Radix(12/27)는 오버레이 44.36 kB 로 한도 38 초과 + 폼 초기화 회귀라 보류(세대별 측정: 12/25 에서 가장 크게 뜀). 단위 949·스토리 730·E2E playground 103·site 75 통과 — 8GB 맥에서 무거운 검사를 겹쳐 돌리면 시간 초과가 나서(단위 3·스토리 28·site 4) 따로 다시 돌려 통과 |
| 2027-01-01 | 점검 W6(브랜치 `ci/playwright-1.66-ubuntu-26`, CI·개발 도구만 — changeset 없음): Playwright 1.64.1 → 1.66.1, 모든 workflow 러너 `ubuntu-26.04`·Docker 이미지 `-resolute`. 로컬(시스템 Chrome) 단위 949·스토리 730·E2E playground 103·site 75 통과(site 2개는 부하로 시간 초과 → 따로 다시 돌려 통과). W5 머지 뒤 Dependabot 경고 10 → 0. Linux 기준 이미지를 다시 찍어야 하는지는 PR 의 Screenshots 결과로 확인 |
| 2027-01-01 | 점검 W6 마무리: PR #89 에서 시각 회귀 704장 중 14장(고정폭 글꼴을 쓰는 토큰·테마 문서 스토리 7개)만 달라짐 — Ubuntu 26.04 이미지의 기본 고정폭 글꼴이 바뀐 것을 이미지로 확인하고 기준 이미지 갱신, 머지. Release·Pages 배포도 새 러너에서 통과 |
| 2027-01-01 | 점검 W8(브랜치 `ci/skip-docs-only`, 워크플로만 — changeset 없음): 내부 문서만 바뀐 PR 은 검사 이름은 그대로 두고 무거운 단계를 건너뜀(`.github/actions/docs-only`), main push 는 시작하지 않음. 근거: #89 기준 PR 한 번에 기계 시간 37분·가장 긴 성능 측정 8분 50초, 최근 main 커밋 40개 중 10개가 문서만. 가짜 저장소로 12가지 경우(문서+코드·코드를 문서로 옮김·빈 PR·push 등)와 저장소 파일 전체의 목록 일치 확인 |
| 2027-01-01 | 점검 W8 확인 끝: 문서만 바뀐 PR #91 에서 필수 검사 10개가 모두 통과로 뜨고(가장 긴 것 35초, `Performance measure` 는 #90 8분 27초 → 28초) 만든 지 57초 만에 자동 머지. 그 main push 에서는 Release 만 실행되고 CI·Visual regression·Pages 배포는 시작하지 않음 |
| 2027-01-01 | 점검 W9 Storybook 11 평가(문서만): 임시 복사본에서 10.6.2 와 11.1.2 비교 — 고칠 설정은 `storySort` 하나, 스토리 730·시각 704장 통과, props 표는 좋아짐. 왼쪽 메뉴가 링크가 아니고(storybook#38382) 지원 브라우저가 Safari 18.3 → 26.5 로 올라 **보류**. 상세·다시 볼 조건은 [`archive/2027-01-01-storybook-11.md`](archive/2027-01-01-storybook-11.md) |
| 2027-01-01 | 점검 W10 변이 테스트 시범(브랜치 `ci/mutation-test-trial`, korean-utils 테스트만 — changeset 없음): Stryker 로 못 잡는 변이 64 → 16(남은 것은 바꿔도 결과가 같은 것), 점수 88.1 → 97.0%. 은행 이름 20개·자릿수 초과·미완성 번호 마스킹 등 빈틈 48개를 테스트로 막음, 코드 버그는 없었음. 도구는 넣지 않음. 상세는 [`archive/2027-01-01-mutation-test.md`](archive/2027-01-01-mutation-test.md) |
| 2027-01-01 | GA4 수집 확인: `/components/` 를 열어 `page_view` 전송(응답 204)과 "BestOW UI" 속성 실시간 보고서(사용자 1, 첫 화면·`/components/` 조회)를 봄. Storybook·playground 는 측정 ID 가 들어 있는 것만 확인. 확인하느라 생긴 방문이 1/1 통계에 조금 섞임. |
| 2027-01-01 | 1월 GEO 기록(AI 답변 15개, Claude 가 사용자 Chrome 의 임시 대화로 물음): Perplexity 5/5 인용(12/1 은 3/5, 문서 쪽 첫 인용), ChatGPT·Gemini 0/5. 상세는 `GEO-CHECK.md`. Search Console·Cloudflare 칸은 숫자를 기다림. |
| 2027-01-02 | ChatGPT·Gemini 가 인용하지 않는 원인 진단(문서만): 크롤러 차단 없음, Google 첫 쪽에는 Q1 1위·Q2 2위·Q3 4위·Q5 5위로 나오고 Q4 만 없음(KWCAG 근거가 `noindex` 인 Storybook 에만 있음), Bing 색인은 확인 못 함. 할 일 5개는 `GEO-CHECK.md` "진단". 같은 날 사용자가 Bing Webmaster Tools 에 사이트맵 등록. |
| 2027-01-02 | 1월 GEO 기록 마무리(Claude 가 사용자 Chrome 으로 읽음): Search Console 28일 노출 686·클릭 9(12/15 기록 458·9), sitemap 32쪽 중 30쪽 색인, Google 생성형 AI 노출 66·클릭 0(새 베타 보고서). Cloudflare AI 유입 0. 상세는 `GEO-CHECK.md`. |
| 2027-01-02 | Bing 색인 확인(Claude 가 사용자 Chrome 으로 32쪽을 하나씩 봄): 23쪽 색인, 8쪽은 주소만 알고 안 읽음, `/korean-utils/masking/` 은 이유 모르게 제외. IndexNow 전체 전송 대신 빠진 쪽만 URL 제출하기로. 상세는 `GEO-CHECK.md` "진단". |
