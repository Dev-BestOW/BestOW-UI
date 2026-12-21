# 바텀시트 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. 체크박스로 진행을 표시한다.

**Goal:** Drawer 에 `handle`(손잡이 + 끌어 닫기)과 `size="auto"`(내용 높이)를 더한다.
**Architecture:** 기존 Radix Dialog 기반 Drawer 확장. 끌기는 손잡이·머리글 영역의 pointer 이벤트 → CSS 변수 `--bestow-sheet-drag` → `translateY`.
**Tech Stack:** React, vanilla-extract recipes, Vitest(jsdom), Storybook play, Playwright E2E(playground).
**Spec:** `docs/superpowers/specs/2026-12-21-bottom-sheet-design.md`

## Global Constraints
- 기본값·기존 화면 불변(`handle` 기본 false, `size` 기본 `md`) — 기존 스토리 기준 이미지 변화 0.
- 스타일은 `vars` 토큰만. 끌기 임계값: 높이의 30% 또는 0.5px/ms. 최대 높이 `90dvh`(앞에 `vh` 대체값).
- 새 의존성 없음. 공개 문구 새로 없음(손잡이는 `aria-hidden`).
- changeset `@bestow-ui/react` minor. 커밋·push 는 사용자 몫.

## Review Focus
- 위로 끌기는 무시(시트가 위로 안 뜸). 놓은 뒤 임계값 미만이면 원위치.
- 제어 모드(`open`)에서 끌어 닫으면 `onOpenChange(false)` 만 부르고 부모가 안 닫으면 원위치.
- `side` 가 bottom 이 아닐 때 `handle` 은 무시.
- `hideCloseButton` + `handle` 에서도 Esc 로 닫힘.

### Task 1: 끌기 훅 `useSheetDrag`
**Files:** Create `packages/react/src/components/Drawer/useSheetDrag.ts`, Test `Drawer.test.tsx`(Drawer 통합으로 검증)
**Produces:** `useSheetDrag({ enabled: boolean, onDismiss: () => void }): { dragProps: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel }, contentRef: RefObject<HTMLDivElement> }` — 끄는 동안 `contentRef.current.style` 에 `--bestow-sheet-drag`(px) 설정, 놓으면 제거.
- [ ] 테스트(Drawer.test.tsx): handle 켜고 pointerDown→move(+200)→up 에서 시트 높이를 300 으로 흉내 → `onOpenChange(false)` 호출 / +50 이면 호출 안 함 / -100(위로)이면 변수가 0 / enabled false 면 무시
- [ ] 구현: pointer capture, 시작 y·시간 기록, 아래쪽만(Math.max(0,dy)), 놓을 때 `dy > height*0.3 || dy/dt > 0.5` 이면 `onDismiss`

### Task 2: Drawer 에 `handle`·`size="auto"`
**Files:** Modify `Drawer.tsx`, `Drawer.css.ts`
**Interfaces:** `DrawerProps.handle?: boolean`, `size?: 'sm'|'md'|'lg'|'auto'`
- [ ] 테스트: handle 이면 `aria-hidden` 손잡이 요소 존재·닫기 버튼 그대로, side≠bottom 이면 손잡이 없음, 제어 모드 부모가 안 닫으면 열린 채 변수 제거
- [ ] 구현: `open ?? 내부 상태`로 열림 관리, 끌기 영역(손잡이+머리글)에 `dragProps`+`touch-action:none`, 닫는 keyframes `from: translateY(var(--bestow-sheet-drag, 0px))`, `auto` 는 `height:auto; maxHeight: 90vh→90dvh`, bottom 의 footer/body 아래 `env(safe-area-inset-bottom)`, `forcedColors` 에서 손잡이 `GrayText`
- [ ] `pnpm --filter @bestow-ui/react test Drawer`, 변이(임계값·방향 제거)로 실패 확인

### Task 3: 스토리·E2E
**Files:** Modify `Drawer.stories.tsx`; playground 사용 예 + `apps/playground/e2e` 터치 테스트
- [ ] 스토리 `BottomSheet`(handle, 필터 본문)·`BottomSheetAuto`(size auto) — play 로 열기, 기존 스토리 불변
- [ ] E2E(모바일 프로젝트): 손잡이 끌어 닫힘 / 조금 끌면 되돌아옴 / X·Esc 로 닫힘 / 가로 넘침 없음, `--repeat-each 5`

### Task 4: 문서·changeset·검증
**Files:** `apps/storybook/stories/accessibility/componentA11y.ts`, `guides/choosing.ts`, Patterns.mdx, `docs/ai/bestow-ui.md`, `context7.json`, README 표(루트·packages/react), `.changeset/bottom-sheet.md`, ROADMAP
- [ ] 위 문서에 바텀시트(손잡이·끌어 닫기는 보조, 대체 수단 X·Esc·바깥) 반영
- [ ] CLAUDE.md "검증" 명령 전체 실행, `pnpm size` 오버레이 조합 변화 기록
