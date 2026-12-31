# BestOW UI 로드맵

> 다음 작업 세션(사람 또는 Claude)이 **지금 상태와 남은 일**을 바로 알 수 있게 쓴다. 짧게 유지한다.
> 작업 규칙·구조·함정은 [`CLAUDE.md`](../CLAUDE.md), 누구를 위해 무엇을 차별화하는지는 [`POSITIONING.md`](POSITIONING.md).
> 끝난 단계(P1~P16·코드 안정화·사용자 유치 플랜 23~30 상세)와 옛 진행 기록은 [`ROADMAP-HISTORY.md`](ROADMAP-HISTORY.md), 끝난 설계·파일럿 기록은 [`archive/`](archive/).
>
> **갱신 규칙:** 작업을 끝내면 "남은 일" 을 고치고 맨 아래 "진행 기록" 에 한 줄 추가한다. 끝난 항목의 상세 메모는 ROADMAP-HISTORY 로 옮기고 여기에는 남기지 않는다.

## 🔁 다음 세션 시작하기 (인수인계 — 2026-12-31 기준)

**지금 상태**
- **스프린트 12/17 ~ 12/31:** 목표(① 바텀시트 ② List ④ 성능 한도)는 모두 끝, ③ ToggleGroup 은 보류. 목표 밖으로 `BottomCTA` 를 당겨 함께 끝냄. 12/31 배포로 마감.
- **react 2.4.0 배포 끝(12/31, 버전 PR #74)** — 바텀시트 #72·List #73·BottomCTA #75. **다음 정기 배포일: 2027-01-14(목).**
- npm: react 2.4.0(12/31) · tokens 2.2.0 · korean-utils 0.5.2 · icons 0.2.1.
- 번들 "앱 기본" 조합이 4.34 kB 로 한도 4.4 kB 에 거의 참(12/31) — 다음 기능 전에 확인.
- **실기기 확인(12/28, 아이폰):** BottomCTA 의 홈 표시줄 여백·가상 키보드, 바텀시트 손가락 끌기 모두 정상. 안 본 것: 안드로이드, 바텀시트의 홈 표시줄 여백(playground `/navigation` 에 `viewport-fit=cover` 가 없어 값이 0).
- **지금 할 일:** 전체 점검 후속 W5~W10(아래 "남은 일"). 빈 날이 생겨도 다음 스프린트 항목은 당기지 않는다(2026-12-11 사용자 결정 — 사용자가 그날 요청하면 예외).
- 통계: Cloudflare API 토큰은 12/23 만료(다시 읽을 때만 새로 만듦). Search Console "표준 없는 중복 페이지"·다음 GEO 기록은 1월 초.
- Dependabot css-what 업데이트가 main push 마다 실패로 남는다 — 상위(`@vanilla-extract/css`)가 고치기 전엔 못 고침, W5 에서 overrides 시도(그 전까지 무시). parse5(high, 고친 버전 8.1.1)도 12/23 부터 같은 실패 — 테스트용 jsdom 27 이 물고 있어 패키지 사용자에게는 영향 없음, W5 에서 함께. ws(고친 버전 8.23.4)도 12/31 부터 같은 실패 — 배포 패키지의 dependencies 에는 없음(`pnpm why --prod`), W5 에서 함께.
- Dependabot PR #79(js-yaml)·#80(glob)·#81(minimatch) 12/31 열림 — `pnpm-lock.yaml` 만 바뀌고 배포 패키지의 dependencies 에 없어 changeset 불필요. CI 통과 뒤 머지.
- 성능 측정: 큰 목록은 `/perf` 에 섞지 말고 `/perf/<이름>` + 조작의 `path`(perf/README). 러너에 따라 `Performance limits` 가 흔들릴 수 있다(12/22 #75, 12/28 #77 — 재실행으로 통과).
- E2E: 로컬은 부하·글꼴에 민감(320px 넘침을 놓칠 수 있음 — playground 가로 줄은 처음부터 `wrap`). WebKit 은 입력칸을 커서 위치로 스크롤한다(12/22).
- **배포 주기: 격주 목요일**(11/19 → 12/3 → 12/17, SUPPORT.md). 보안·심각한 버그만 바로 patch. 작업을 끝내면 다음 배포일을 함께 알린다.
- 방향(2026-11-11 결정): 기능보다 **발견 → 신뢰 → 첫 사용** 경로. 새 컴포넌트는 외부 요청이 생길 때까지 미룬다 → **2026-12-04 수정: 외부 요청을 기다리는 것은 한국 키트(한국 서비스 전용 입력)만, 다른 DS 가 대부분 갖춘 기본 컴포넌트는 요청 없이 추가해도 된다**(근거: 12/4 벤치마크 비교, 아래 다음 스프린트). 사용자 유치 플랜 23~30번은 Claude 몫을 모두 끝냈다(상세는 ROADMAP-HISTORY).
- 기준값(2026-11-15): 스타 4 · 포크 0 · 외부 이슈 0(good first issue #31~#34 는 직접 등록) · npm 평일 react 14/일. 방문 통계(Cloudflare Web Analytics)는 11/14 부터 집계 — **일주일 쌓이면 읽히는 문서·유입 경로를 보고 다음 작업을 고른다.**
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
- [ ] **bestow-ui.com 마무리**: 도메인 자동 갱신 유지(Cloudflare 에 bestow-ui.com 방문이 잡히는 것은 2026-11-23 API 로 확인). 네이버 서치어드바이저의 옛 `https://dev-bestow.github.io` 등록과 조직 루트 저장소 `dev-bestow.github.io` 는 2026-12-01 삭제 끝(루트 주소는 404, 옛 `/BestOW-UI/…` 는 BestOW-UI 저장소 Pages 가 계속 301). (Search Console·네이버 소유확인·sitemap 제출은 2026-11-14 끝남)
- [ ] velog 게시 · 요즘IT 기고 제안 · 발표 지원(CFP 공고 때) · 접근성 커뮤니티 글 — 초안: 알리기 준비물 Artifact https://claude.ai/artifact/LvPgoSsmGKHjLd34FP789u
- [ ] 1월 초 GEO 기록: 질문 5개를 ChatGPT·Perplexity·Gemini 에 넣고 결과·Search Console·Cloudflare AI 유입을 알려 주기(Claude 가 `docs/GEO-CHECK.md` 표에 적음).
- [ ] Figma: 요금제 올릴지(다크 모드·라이브러리 게시·페이지 제한), Community 공개 여부 — `docs/FIGMA.md`.
- [ ] 스크린리더·기기: ResidentNumberInput NVDA, (가능하면) iOS VoiceOver·센스리더, (선택) Android Chrome 가상 키보드 — `SCREEN-READER-CHECKLIST.md`.
- [ ] 이 라이브러리로 만든 실제 서비스가 생기면 알려 주기 — README "사용 사례".

### Claude 가 확인할 것 (push·배포 뒤)
- 없음 (W2 E2E 점검은 2026-12-28 끝 — 진행 기록).

### Claude 가 할 일
- **전체 점검 후속(2026-12-11 — 보고서 [`archive/2026-12-11-system-audit.md`](archive/2026-12-11-system-audit.md), 스프린트 날짜는 그대로, 빈 날·스프린트 사이에만):**
  - 스프린트 사이(12/31 배포 끝 — 지금): [ ] W5 의존성 3차(Radix patch·jsdom 31 — 막힘 풀림·css-what·parse5·ws 경고) · [ ] W6 Playwright 1.65 + Ubuntu 26(막힘 풀림) · [ ] W7 CLAUDE.md 하위 폴더로 나누기(57 kB)
  - 여유 있을 때: W8 문서만 바뀐 경우 검사 건너뛰기 · W9 Storybook 11 평가 · W10 변이 테스트 시범.
- **ToggleGroup(보류, 12/22):** 필터 칩 여러 개 고르기는 `Tag`·`TagGroup` 으로 이미 된다. 비어 있는 것은 묶음 단위 상태(`type="single"·"multiple"`)·화살표 이동·아이콘 토글 묶음뿐 — 요청이 생기면 그 부분만 설계.
- **기본 컴포넌트 후보(뒤로):** `BottomCTA` 의 가상 키보드 따라 올리기(실기기 확인 뒤),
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

> 2026-12-15 까지의 기록은 [`ROADMAP-HISTORY.md`](ROADMAP-HISTORY.md) 의 "진행 기록 보관"·"12월 정리".

| 날짜 | 내용 |
|---|---|
| 2026-12-17 | 정기 배포: 머지 전 PR #54 head 를 따로 빌드해 확인(size 통과, pack 한 tarball 을 빈 프로젝트에 설치 — AlertDialog·TimeSlotPicker ESM·CJS·타입·renderToString, styles.css `@layer base,bestow;` 압축본 103 kB, react 의 korean-utils `^0.5.2`). #54 머지 → Release 성공, npm react 2.3.0·korean-utils 0.5.2, 태그·GitHub Release, 사이트 `/changelog/` 2.3.0. Release 끝난 뒤 #67(vite 8.3.7, devDependencies 만) 머지 — main CI·배포 통과. Dependabot css-what 보안 업데이트 실행이 두 번 실패(상위 vanilla-extract 가 css-what 6 을 물어 못 고침, 점검 #4 — W5 에서 overrides 시도) |
| 2026-12-19 | ④ 성능 한도(브랜치 `ci/perf-limits`, 패키지 변화 없음): CI 실행 11회의 회차별 값으로 흔들림을 봄 — 절대값은 러너마다 1.7배, 코드가 같아도 중앙값 +48ms(22%) 튄 실행 1회. 절대 한도 없이 base 대비(중앙값 차이가 절대·비율 한도를 넘고 회차 범위가 겹치지 않을 때)만 실패, `Performance limits` 를 필수 검사로(auto-merge 가 필수 아닌 검사는 기다리지 않음 — PR 머지까지 약 4분 → 9분). 지난 10회에 적용하면 실패 0, 단위 테스트 6(`node --test`). 점검 #8(`/perf` 구성 변화)은 라벨 `perf-regression-ok` 로 허용 |
| 2026-12-20 | `Button`·`IconButton` `asChild` 지연 참조 수정(브랜치 `fix/button-aschild-lazy`, react patch). #69 머지 뒤 Pages 배포가 `React.Children.only` 로 실패 — React Flight 가 서버 데이터 3,200바이트 뒤 요소를 지연 참조로 보냄. 배포 빌드에만 있는 방문 통계 토큰이 있을 때 재현(가짜 토큰 2/2 실패). CI·로컬은 토큰 없이 빌드해 못 잡음. `utils/resolveLazy`, 테스트 2(실패 확인 후 통과), 전체 검증 + 가짜 토큰 사이트 빌드 통과 |
| 2026-12-21 | ① 바텀시트(브랜치 `feat/bottom-sheet`, react minor). Drawer 에 `handle`(손잡이 + 손잡이·머리글 끌어 닫기, 높이 30% 또는 0.5px/ms 이상이면 닫고 아니면 제자리 — `useSheetDrag`)와 `size="auto"`(내용 높이, 최대 90dvh) 추가, bottom 은 safe-area 아래 여백. 기본값 불변(`handle` false) → 기존 스토리 기준 이미지 변화 없음. 끌기는 포인터 보조 동작 — X·Esc·바깥 클릭 유지(접근성 문서에 명시). 테스트 10(변이 5개 모두 잡음), 스토리 2(새 기준 이미지는 봇), E2E 모바일 2(5회 반복 통과, 마우스 이벤트로 끎 — 실제 손가락은 기기에서 확인 필요). `pnpm size`: styles.css 10.99 kB(한도 13), 오버레이 세트 35.83 kB(한도 38). 설계·계획 `docs/superpowers/` |
| 2026-12-21 | ② List·ListItem(브랜치 `feat/list`, react minor, PR #73). `List`(ul, `divided`)·`ListItem`(li > 행 — leading·title·description·trailing·chevron, `as`·`asChild` 로 링크·버튼·`label` 행, 기본은 눌리지 않는 `div`). 설정 행 패턴·접근성 문서·선택 기준(DescriptionList 와 구분)·AI 규칙. 테스트 12(변이 4개 모두 잡음), 스토리 7, E2E 키보드 1(5회 반복), `/perf/list` 행 1,000개 한 행 누르기 CI 96 ms. CI 에서 두 번 실패: ① 바텀시트 PR(#72)의 playground 버튼 줄이 320px 에서 10px 넘침(`wrap` 빠짐 — 로컬 글꼴이 좁아 못 잡음) ② List 1,000행을 `/perf` 에 섞어 Combobox·DatePicker·AmountInput·TimeSlotPicker 가 base 보다 +88~224 ms — 별도 쪽(`/perf/list`)으로 분리해 해결(로컬: Combobox 열기 832 → 464 ms). 머지 충돌(Patterns·context7·ai 규칙 — 같은 목록에 항목 추가)은 양쪽을 합침 |
| 2026-12-22 | ROADMAP 정리: #70·#71(react 2.3.1 npm 확인)·#72·#73 머지·배포 확인, 버전 PR #74 열림(12/31). ③ ToggleGroup 설계 시작 |
| 2026-12-22 | `BottomCTA`(하단 고정 버튼, 브랜치 `feat/bottom-cta`, react minor — 사용자 요청으로 스프린트 목표 밖에서 당김). `position: sticky` + `margin-top: auto`, 버튼 같은 너비(좁으면 줄바꿈), safe-area, `html:has([data-bottom-cta])` scroll-padding-bottom(8rem + safe-area)로 Tab 포커스 가림 방지(CI WebKit 에서 7rem 이 부족해 올림 — WebKit 은 커서 위치로 스크롤), hook 없어 `shared.ts`. 가상 키보드 위로 올리기는 안 함(안드로이드는 `interactive-widget` 안내). 단위 3, E2E 2(scroll-padding·sticky 를 빼는 변이 모두 잡음), playground `/bottom-cta`. `pnpm size` styles.css 11.27 kB(한도 13). 실기기(홈 표시줄·키보드)는 사람 확인 필요 |
| 2026-12-22 | #75 `BottomCTA` 머지(squash). CI 에서 고친 것: WebKit 이 입력칸을 커서 위치로 스크롤해 버튼에 가려짐 → scroll-padding 8rem + safe-area. `Performance limits` 1회 실패는 흔들림(로컬 A/B 로 새 CSS 영향 없음 확인 → 재실행 통과). 버전 PR #74 에 react 2.4.0 으로 함께 실림. ROADMAP 정리 |
| 2026-12-23 | SEO·AEO·GEO 점검 후속(브랜치 `feat/site-software-sameas`): 첫 화면 `SoftwareSourceCode` JSON-LD 에 `sameAs`(GitHub 저장소·npm) — 이름이 비슷한 Bestow Inc 와 가르기 위한 것, 효과는 1월 GEO 기록에서 확인(입증된 것 아님). 남은 제안(질문형 소제목·일반 컴포넌트 정적 문서·계좌번호 형식 답 문단)은 하지 않음 |
| 2026-12-28 | 확인: ① 아이폰 실기기 — BottomCTA·바텀시트 끌기 정상(사용자 확인) ② W2 뒤 CI Firefox E2E(12/11~12/28) 65회 중 성공 62·취소 2·실패 1(#72 의 320px 넘침, 세 브라우저 모두 실패한 실제 버그), 재시도 끝에 통과한 기록 0. E2E 단계 중앙값 chromium 72.5·firefox 120·webkit 142 s(전 70·116·134) ③ #77(계좌번호 체계 문서 안내) `Performance limits` 재실행 통과 → 머지·배포 확인(Combobox 한 글자 입력 1차 264 → 320 ms, 2차 328 → 312 ms — 사이트 문서만 바꾼 PR 이라 흔들림) |
| 2026-12-31 | 정기 배포: 머지 전 PR #74 head 를 따로 빌드(size 통과)해 묶은 tarball 을 빈 프로젝트 3곳에 설치 — React 19 + Vite·React 18(ESM·CJS·타입·renderToString)·Next.js 16.4.6(서버 컴포넌트 빌드), Chrome 390px 에서 BottomCTA·List·바텀시트(끌어 닫기·Esc·포커스 복귀) 통과. #74 머지 → CI·Release·Pages 성공, npm react 2.4.0(배포본 재설치 확인, 검사한 것과 코드 같음 — chunk 파일 이름만 다름), 태그·GitHub Release, 사이트 `/changelog/` 2.4.0 |
