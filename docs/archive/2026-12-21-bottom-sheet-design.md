# 바텀시트 설계 (Drawer `side="bottom"` 확장)

2026-12-21 · 브랜치 `feat/bottom-sheet` · ROADMAP 다음 스프린트 ① · 규모: 작은 변경(minor, 새 컴포넌트 아님)

## 왜
모바일 옵션·필터·선택 화면은 "아래에서 올라오고, 손잡이를 끌어 내려 닫는" 바텀시트가 표준이다(SEED·TDS·shadcn·MUI 4곳). 지금 Drawer 는 `side="bottom"` 이 있어도
**손잡이·끌어 닫기가 없고 높이가 30/50/80vh 고정**이라 내용이 적으면 빈 칸이 크고, 모바일에서 "시트처럼" 느껴지지 않는다.

## 목표
- 손잡이(위쪽 짧은 막대) + 손잡이·머리글을 아래로 끌어 닫기(터치·마우스·펜).
- 내용에 맞는 높이(`size="auto"`, 최대 화면의 90%).
- 주소창이 접히는 모바일 화면과 아이폰 아래쪽 안전 영역(safe-area)에서 잘리지 않기.

## 하지 않음 / 안티 목표
- 여러 높이에 멈추는 snap point, 위로 끌어 키우기 — 요청이 생기면 따로.
- 본문을 끌어 닫기(본문 스크롤과 충돌) — 손잡이·머리글만.
- 새 의존성(vaul 등) — 번들 크기·유지 부담. 기존 기본 모양·기본값이 바뀌어서는 안 된다(시각 회귀 0).

## 접근 방식
1. **(추천) Drawer 에 prop 추가** — `handle`, `size="auto"`. 이미 Radix Dialog 위에 포커스·Esc·복귀가 갖춰져 있고 번들이 늘지 않는다.
   검색용 이름은 문서·choosing 의 "바텀시트" 표기로 보완한다.
2. 별도 `BottomSheet` 컴포넌트(Drawer 를 감쌈) — 이름은 찾기 쉽지만 API 가 둘로 갈라진다.
3. vaul 같은 라이브러리 — 제스처가 풍부하지만 의존성·크기 비용이 크고 테마·`@layer` 와 맞추는 일이 든다.

→ 1번으로 간다.

## 설계
- `handle?: boolean`(기본 false, `side="bottom"` 에서만 의미). 켜면 머리글 위에 막대를 그리고 끌어 닫기를 켠다.
  기본 false 인 이유: 기존 화면이 안 바뀌어야 한다(minor). 기본값을 true 로 바꾸는 것은 3.0 후보(MIGRATION 에 기록하지 않고 ROADMAP 에만 메모).
- `size` 에 `'auto'` 추가(모든 side 에서 안전하게 — 위아래는 내용 높이 `max-height: 90dvh`, 좌우는 지금 너비 `md` 로 물러남). 기존 값·기본값 그대로.
- 끌기: 손잡이 영역(손잡이 + 머리글)의 pointer 이벤트. 아래 방향만, 위로는 0. 움직이는 동안 `--bestow-sheet-drag` CSS 변수(px)로 `translateY`.
  놓을 때 시트 높이의 30% 이상 끌었거나 속도 0.5px/ms 이상이면 닫고, 아니면 제자리로 되돌린다. 닫는 애니메이션은 현재 끈 위치에서 시작한다(keyframes 가 변수를 읽음).
  끄는 영역에 `touch-action: none`(그 영역만 — 본문 세로 스크롤은 그대로).
- 열림 상태: 제어·비제어 모두 지원하려고 Drawer 가 `open ?? 내부 상태` 로 직접 들고 닫을 때 `onOpenChange(false)` 를 부른다.
- 안전 영역: bottom 의 footer·본문 아래에 `env(safe-area-inset-bottom)`, 높이는 `vh` 를 먼저 쓰고 `dvh` 를 덮어쓴다(미지원 브라우저는 vh).
- 모션: `reducedMotion` 에서 전환·애니메이션은 끄되 끌기 자체는 동작.
- 고대비: 손잡이는 배경색뿐이라 `forcedColors` 에서 시스템 색(`GrayText`)으로 다시 그린다.

## 접근성
- 끌기는 포인터 전용 **보조** 동작이다. 같은 일을 하는 단일 포인터·키보드 수단이 그대로 있다: 닫기(X) 버튼, Esc, 바깥 눌러 닫기(KWCAG 2.5.1·2.1.1).
  `hideCloseButton` 과 `closeOnOverlayClick={false}` 를 함께 쓰면 Esc 만 남는다 — 문서에 적는다.
- 손잡이는 장식(`aria-hidden`, 포커스 안 받음). 대화상자 이름·설명·포커스 가두기·복귀는 지금 Drawer 와 같다.

## 확인할 것
- 단위 테스트: `handle` 렌더링, 임계값 위·아래로 놓았을 때 닫힘/복귀, 위로 끌기 무시, `size="auto"` 클래스, 제어 모드 `onOpenChange`.
  (jsdom 은 포인터 위치·크기를 몰라 `getBoundingClientRect` 를 흉내 낸다. 구현을 망가뜨려 실패하는지 확인.)
- 스토리: `BottomSheet`(handle)·`BottomSheetAuto`(auto) — 라이트·다크 axe, 새 스토리라 기준 이미지는 봇이 만든다. 기존 Drawer 스토리 이미지는 그대로여야 한다.
- E2E(playground, 터치 프로젝트 Pixel 7·iPhone 15): 손잡이를 끌어 닫힘/되돌아옴, X·Esc 로도 닫힘, 가로 넘침 없음.
- 문서: `componentA11y.ts` Drawer 항목, `choosing.ts`(모바일 옵션·필터 → 바텀시트), Patterns 에 "모바일 필터 시트" 예, `docs/ai/bestow-ui.md`·`context7.json` 규칙, README 표의 Drawer 설명.
- 크기: `pnpm size` 의 "오버레이" 조합 변화 확인(한도 +10%). 새 컴포넌트가 아니라 /perf 항목은 추가하지 않는다.
- changeset: `@bestow-ui/react` minor.

## 빌더에게 남기는 판단
- 임계값 30%·0.5px/ms 는 시작값 — 스토리에서 손으로 확인해 조정해도 된다.
- 막대 크기·색은 토큰(`vars.radius.full`, `vars.color.border.*`)에서 고른다.
