# BestOW UI 포지셔닝

> 왜 BestOW UI 를 써야 하는가 — 누구를 위해, 무엇을 약속하고, 다른 선택지와 무엇이 다른가.
> 로드맵의 "P6. 차별화" 는 이 문서를 근거로 한다. 사실(경쟁 제품·표준)은 확인한 출처를 함께 적고, 확인하지 못한 것은 **(확인 필요)** 로 표시한다.
> 작성 2026-10-15 · 기준 버전 react·tokens 0.9.0 (2026-10-19 갱신: 1.0.0 출시 반영)

## 한 줄 정의

**한국 서비스를 만들 때 바로 쓰는, 접근성이 검증된 React 디자인 시스템.**

브랜드 색 하나만 넣으면 라이트·다크 모두 접근성 기준을 지키는 테마가 만들어지고,
약관 동의·인증번호·전화번호·금액처럼 한국 서비스에 늘 필요한 부품이 기본으로 들어 있다.

## 누구를 위한가

| 대상 | 지금 겪는 문제 | BestOW UI 가 주는 것 |
|---|---|---|
| **한국 서비스를 만드는 스타트업·사이드 프로젝트 개발자** (1순위) | 글로벌 DS 에는 약관 동의·인증번호 입력 같은 부품이 없어 매번 직접 만든다. 회사 DS(SEED, Vapor 등)는 그 회사 브랜드에 맞춰져 있다 | 한국 서비스 부품 + 내 브랜드로 바꾸기 쉬운 테마 |
| **웹 접근성을 지켜야 하는 프로젝트** (공공·에이전시·대기업 외주) | 접근성 인증 심사를 앞두고 컴포넌트마다 근거를 따로 정리한다 | 컴포넌트별 KWCAG 2.2 대응 근거 문서 + 자동 검사 결과 |
| 디자이너 없이 만드는 1인 개발자 | 색을 고르면 대비가 깨지고, 다크 모드는 따로 손봐야 한다 | 대표색 하나 → 대비 보장 라이트·다크 테마 |

**하지 않을 것 (non-goals)**
- 특정 회사의 브랜드 표현(일러스트, 고유 모션 등) — 우리는 **브랜드 중립**이고 사용자가 입힌다.
- 모바일 네이티브(iOS·Android) — 웹(React)에 집중한다. 멀티 플랫폼이 필요하면 SEED 같은 선택지가 맞다.
- Tailwind 전용 복사형(shadcn/ui 방식) — 설치해서 쓰는 패키지로 버전 업데이트를 받게 한다.

## 핵심 약속 (차별화 축)

### 1. 한국 서비스 키트 — "한국 서비스에 늘 필요한 부품이 기본으로"

진행: 약관 동의(`AgreementGroup`)·인증번호(`VerificationCodeInput`)·전화번호·사업자등록번호·금액·주소·날짜 입력 완료 (2026-10-15, Storybook › Korean Kit). 키트 1·2차 완료. 3차(2026-10-23): 주민·외국인등록번호 입력(`ResidentNumberInput`) + korean-utils 마스킹 함수. 카드·계좌+은행은 런칭 반응을 보고(은행 목록 유지 부담).

글로벌 DS 에는 없고, 한국 서비스는 거의 매번 직접 만드는 것들. (다른 한국 DS 의 제공 여부는 **(확인 필요)**)

| 부품 | 핵심 동작 | 접근성 포인트 |
|---|---|---|
| 약관 동의 그룹 | 전체 동의 ↔ 개별 동기화, 필수·선택 표시, 약관 펼쳐 보기, 필수 미동의 시 안내 | 전체 동의의 부분 선택(indeterminate) 상태, 그룹 이름, 오류를 aria-describedby 로 |
| 인증번호 입력 | 6칸 입력, 붙여넣기·자동 이동, 남은 시간 타이머, 재전송, 문자 자동 채우기(`autocomplete="one-time-code"`) | 칸마다가 아닌 하나의 이름("인증번호 6자리"), 시간 만료 안내를 스크린리더에 |
| 전화번호·사업자등록번호 입력 | 하이픈 자동 삽입, 사업자번호 검증 공식 | 서식 안내를 레이블과 분리해 describedby 로 |
| 금액 입력 | 천 단위 쉼표, 원/만원 단위, 한글 금액 읽기("12만 5천원") | 화면 표기와 별개로 읽기 쉬운 값(aria-valuetext 등) |
| 주소 검색 | Daum 우편번호 서비스 연동, 기본·상세 주소 분리 | 검색 팝업·레이어의 포커스 이동 |
| 날짜 선택 | 한국어 요일·날짜 표기, (선택) 공휴일 표시 | 달력 격자 키보드 이동 |

### 2. 검증된 접근성 — "주장하지 않고 증명한다"

이미 있는 것:
- 모든 스토리를 **라이트·다크 두 테마에서 axe 로 검사**하고 위반이 있으면 CI 실패 (스토리 312개, 열린 목록·팝업은 `play` 로 연 상태까지).
- 핵심 동작 테스트는 구현을 일부러 망가뜨려 실제로 잡아내는지 확인(변이 확인).
- 색은 계산해서 고른다: 글자 4.5:1, 막대·테두리 3:1. hover 상태까지 테스트로 보장.

더한 것 (2026-10-15): [Storybook › Accessibility › KWCAG 2.2 대응](https://bestow-ui.com/storybook/?path=/docs/accessibility-kwcag-2-2-%EB%8C%80%EC%9D%91--docs)
— 33항목별 "해 둔 것 / 사용하는 쪽이 할 일 / 확인 방법" + 검사로 찾아 고친 문제 기록.

처음 계획:
- **KWCAG 2.2 대응 근거** — 국가표준 KS X OT0003:2022(4원칙·14지침·33검사항목)의 항목별로 각 컴포넌트가 무엇을 해 두었고
  사용하는 쪽이 무엇을 해야 하는지(예: 대체 텍스트 내용은 사용자 몫) 표로 정리한다.
  **"인증을 보장한다" 가 아니라 "대응 근거를 제공한다"** 로만 표현한다.
- 컴포넌트 문서마다 키보드 조작표·스크린리더 동작 메모.

### 3. 대표색 하나로 끝나는 테마 — "브랜드 색을 넣어도 접근성이 깨지지 않는다"

이미 있는 것: `createIntentColors(intent, hex)` 가 대표색 하나로 라이트·다크의 solid·hover·subtle·text·contrast 를 만들고
대비 4.5:1(hover 포함)을 테스트로 보장한다. CSS 변수 이름(`--bestow-*`)이 고정이라 CSS 만으로도 덮어쓸 수 있다.

더한 것 (2026-10-15):
- **테마 빌더 페이지** ([Storybook › Foundations › Theme Builder](https://bestow-ui.com/storybook/?path=/story/foundations-theme-builder--builder))
  — 색을 고르면 라이트·다크 미리보기 + 대비 리포트(intent 별 글자·hover·subtle·막대·포커스 링) + `createTheme(...)` 코드 복사.
  만들면서 밝은 브랜드 색의 포커스 링 대비 미달을 찾아 고쳤다 — "보장" 이 실제로 검사로 지켜진다는 사례.

### 4. 한글 타이포그래피 기본값 — "한국어로 만들면 확실히 다르다"

있는 것: Pretendard 기본 글꼴, 한국어 기본 문구("닫기", "(새 창)", "이동 경로", "결과가 없어요").

더한 것 (2026-10-16): ThemeProvider 전역 한글 줄바꿈(`word-break: keep-all`, 긴 URL 은 `overflow-wrap: break-word`),
`LocaleProvider` 로 기본 문구를 한곳에서 바꾸기(영어 묶음 `en` 포함), 숫자가 정렬되는 곳(표·진행 막대·금액·인증번호)은 tabular 숫자.
줄 간격 토큰은 Pretendard 기준 무리가 없어 유지.

## 다른 선택지와 비교

> 경쟁 제품 정보는 아래 출처에서 확인한 것만 적었다. 세부 기능 비교는 README·랜딩에 올리기 전에 각 문서에서 다시 확인한다.
> 2026-10-21: 루트 README 의 "다른 선택지와 비교" 표(shadcn/ui·Radix Themes·MUI)는 각 공식 문서로 다시 확인한 것만 실었다 —
> shadcn 은 코드 복사 + Tailwind 필요(설치 문서), Radix Themes 는 CSS 파일 import(시작하기), MUI 는 기본 Emotion·`koKR` 로캘(스타일 엔진·로캘 문서).
> 2026-11-04(2.0 배포 뒤): 표를 Vapor UI·HANUI·shadcn/ui·MUI 로 바꿨다(Radix Themes 는 한국 맥락에서 덜 비교돼 뺌). 확인한 출처 —
> Vapor UI: 원칙 문서(Base UI 기반, WCAG 2.2 AA, CSS cascade layer, Color Generator), npm `@vapor-ui/core` 1.7.0(MIT, 의존성에 vanilla-extract).
> **Vapor 도 vanilla-extract·CSS 레이어라 "런타임 CSS 0"·"레이어" 는 Vapor 대비 차별점이 아니다** — 차별점은 한국 서비스 입력·한국어 기본 문구·KWCAG 항목별 근거·대표색 하나 브랜드.
> HANUI: GitHub README(KRDS 기반 공공 웹, Radix + Tailwind, 코드 복사 CLI, "KWCAG 2.2 / WCAG 2.1 AA", 55+ 컴포넌트), npm `@hanui/react` 0.3.1(2026-03, MIT).
> 둘 다 한국 서비스 입력(약관 동의·인증번호·전화·사업자번호·금액·주소)은 문서에서 찾지 못했다.
> 2026-11-17(소개 사이트 `/compare/` 를 만들며 다시 확인): MUI 접근성 문서에 "WCAG 2.2 A·AA" 대응 보고서(초안, 12개 컴포넌트, 자체 평가)가 생겼고, palette 의 `contrastThreshold`(기본 3, 4.5 권장 안내)로 글자색을 고른다 → README 표의 MUI 접근성·대비 칸을 고침. Vapor `@vapor-ui/core` 1.7.1(Base UI·vanilla-extract 그대로), HANUI·shadcn/ui 는 그대로. 비교 표 데이터는 `apps/site/app/compare/data.ts`(README 와 함께 고친다).
> 2026-12-31(다시 확인): **SEED(당근) 열 추가** — 주민등록번호·카드번호 입력 스니펫(`segmented-text-input`)이 있고 Date Picker 기본 언어가 ko-KR 이라 우리와 가장 많이 겹친다. "한국 서비스 입력은 우리만" 이라고 쓰지 않는다 — 차별점은 14종 폭·대표색 하나 브랜드·KWCAG 항목별 근거.
> shadcn/ui 는 인증번호(Input OTP)가 있는데 "직접 구현" 으로 잘못 적었던 것을 고쳤고, 2026-07 부터 Base UI 가 기본이다. HANUI 저장소는 `hanui-io/hanui-io` 로 옮겨졌다. TDS(토스)는 약관 동의(Agreement)가 있지만 앱인토스 서비스 범위에서만 허가해 표에 넣지 않고 글로만 적었다. Vapor UI·MUI 칸은 그대로 맞음(MUI 보고서는 13개 컴포넌트).

| | BestOW UI | 글로벌 DS (MUI·Chakra·Mantine 등) | shadcn/ui | 한국 회사 DS |
|---|---|---|---|---|
| 한국 서비스 부품 | **기본 제공 (P6 목표)** | 없음 → 직접 구현 | 없음 → 직접 구현 | **(확인 필요)** |
| 브랜드 | 중립 — 대표색 하나로 교체, 대비 보장 | 테마 시스템 있음, 대비 확인은 사용자 몫 **(제품별 확인 필요)** | 직접 수정 | 해당 회사 브랜드 중심 |
| 접근성 근거 | 라이트·다크 axe CI + KWCAG 대응 문서(예정) | 제품마다 다름 | Radix 기반, 검사는 사용자 몫 | 제품마다 다름 |
| 스타일 방식 | vanilla-extract(런타임 0), RSC 사용 가능 | 제품마다 다름 | Tailwind | 제품마다 다름 |
| 문서 언어 | 한국어 우선 (npm README 는 영·한) | 영어 | 영어 | 한국어 |

참고한 한국 오픈소스 DS:
- **SEED (당근)** — Apache 2.0, 하나의 토큰 소스로 React·iOS·Android 등 멀티 플랫폼, Figma 연동, llms.txt·MCP 등 AI 연동 제공
  ([GitHub](https://github.com/daangn/seed-design), [소개 글](https://discuss.pytorch.kr/t/seed-llms-txt-mcp-ai/11462)).
- **Vapor UI (구름)** — `@vapor-ui/core`, MIT, 접근성·CSS cascade layer 를 원칙으로 함
  ([문서](https://vapor-ui.goorm.io/docs/getting-started/principles), [jsDelivr](https://www.jsdelivr.com/package/npm/@vapor-ui/core)).
- **HANUI** — KRDS(정부 디자인 시스템) 기반 공공 웹사이트용, Radix + Tailwind, 코드 복사(CLI)·npm `@hanui/react`, MIT
  ([GitHub](https://github.com/oddodd-io/hanui)). 공공은 KRDS 를 따라야 해 겹치지 않는다 — README 에서 공공이면 HANUI 를 안내한다.
- **TDS Mobile (토스)** — 앱인토스 미니앱용 `@toss/tds-mobile`(2026-12-04 확인 2.5.1, Emotion, peer React 16.8~18, npm 에 라이선스 표기 없음 — 코드는 참고하지 않고 공개 이름 목록만 비교)
  ([문서](https://tossmini-docs.toss.im/tds-mobile/)). 약관 동의 모듈·인증번호·바텀시트·하단 고정 버튼(BottomCTA)·휠 선택 등 한국 모바일 서비스 부품이 많다 — 토스 앱 안에서만 쓰는 것이라 겹치지 않는다.
- **Bezier (채널톡)** — `bezier-react`, 채널톡 전용으로 만들어져 확장성 한계로 재설계 진행 중이라는 이슈
  ([GitHub](https://github.com/channel-io/bezier-react), [이슈 #1578](https://github.com/channel-io/bezier-react/issues/1578)).

→ 이들과 **정면으로 겨루지 않는다.** 멀티 플랫폼·대규모 조직(SEED), 특정 서비스 브랜드(Bezier)와 달리
"내 서비스 브랜드로 바로 입혀 쓰는 한국 서비스 부품 + 검증된 접근성" 에 집중한다.

KWCAG 2.2 출처: [국가표준 KS X OT0003:2022 PDF 발췌](https://www.websoul.co.kr/accessibility/PDF/%ED%95%9C%EA%B5%AD%ED%98%95%EC%9B%B9%EC%BD%98%ED%85%90%EC%B8%A0%EC%A0%91%EA%B7%BC%EC%84%B1%EC%A7%80%EC%B9%A82.2.pdf),
[해설](https://www.codeslog.com/posts/kwcag-22-guide/), [a11ykr 정리](https://a11ykr.github.io/kwcag22/). 검사항목 번호는 인용 전에 원문 PDF 로 확인한다.

## 메시지 (README·Storybook 첫 화면용 초안)

- 제목: **한국 서비스를 위한 접근성 검증 디자인 시스템**
- 부제: 대표색 하나로 내 브랜드 테마를. 약관 동의부터 인증번호까지, 한국 서비스에 늘 필요한 부품을 기본으로.
- 근거 3줄:
  1. 모든 컴포넌트를 라이트·다크에서 자동 접근성 검사 (CI)
  2. 브랜드 색을 바꿔도 글자 대비 4.5:1 자동 보장
  3. 런타임 CSS 0, Next.js 서버 컴포넌트 지원, Button 하나 1.7 kB

## 성공을 어떻게 볼 것인가

- 한국 서비스 키트 각 부품: "직접 만들면 하루" 걸리는 것을 설치 후 10분 안에 쓸 수 있다(문서 예제 기준).
- npm 주간 다운로드, GitHub 스타·이슈(외부 사용자 질문이 생기는가).
- 접근성: 스토리 axe 위반 0 유지, KWCAG 대응 표가 모든 컴포넌트를 덮는다.

## 위험과 대응

| 위험 | 대응 |
|---|---|
| 한국 키트 부품이 서비스마다 요구가 달라 쓰기 어렵다 | 동작(headless)과 모양을 나누고, 흔한 옵션만 props 로. 직접 조합할 수 있게 하위 부품도 export |
| 접근성 문구가 과장으로 읽힌다 | "인증 보장" 금지, "대응 근거·자동 검사" 로만 표현. 수동 검사가 필요한 항목을 문서에 명시 |
| 외부 서비스 의존(우편번호 API 등) | 선택적 패키지/어댑터로 분리해 코어 번들에 넣지 않는다 |
| 작은 팀·개인 프로젝트라 "계속 관리될까" 신뢰를 얻기 어렵다 | 1.0 출시(2026-10-16)로 API 안정화 + semver, deprecated 단계를 거친 이름 변경, 변경 기록·[마이그레이션 가이드](MIGRATION-1.0.md), 자동 검사 공개, 프로덕션 권장 기준 6개 충족(2026-10-23 — 세 브라우저·모바일·React 18/19·스크린리더 VoiceOver·NVDA·파일럿·지원 정책) |
