# List · ListItem 설계

2026-12-21 · 브랜치 `feat/list` · ROADMAP 다음 스프린트 ② · 규모: 새 컴포넌트 2개(minor)

## 왜
설정·내 정보·알림 화면은 "아이콘 + 제목(+설명) + 오른쪽 값·화살표·스위치" 행이 줄지어 있는 목록이다. 지금은 `DescriptionList`(이름–값, 누를 수 없음)나
Stack + 직접 만든 div 로 만들어서 행 높이·구분선·눌렀을 때 모양·키보드 포커스가 화면마다 다르다. HANUI·SEED·TDS(ListRow)·MUI·shadcn 5곳이 갖춘 기본 컴포넌트다(2026-12-04 벤치마크).

## 목표
- `<List>`(ul) 안에 `<ListItem>`(li) 행을 쌓는다. 한 행 = leading · title · description · trailing.
- 행이 **링크·버튼**일 수 있다(눌림·hover·포커스 모양, 터치 높이 확보). 행 안에 **Switch·값·Badge**를 얹을 수 있다.
- 서버 컴포넌트(Next.js)에서 라우터 링크를 쓸 수 있다(`asChild`).

## 하지 않음 / 안티 목표
- 가상화·드래그 정렬·스와이프 동작·선택(다중 선택은 Table·CheckboxGroup)·섹션 머리글 컴포넌트(Typography 로 충분) — 요청이 생기면.
- 눌리는 행 **안에** 눌리는 요소(링크 안 버튼)를 만들게 두지 않는다 — 문서로 막고, 행 전체가 눌리는 모드에서는 trailing 에 표시만 둔다.
- 새 CSS 토큰·`vars` 변경 없음(contract 목록 불변). 새 번역 문구 없음.

## 접근 방식
1. **(추천) props 로 채우는 `ListItem`** — `leading`·`title`·`description`·`trailing`·`chevron`. 행 모양이 한 가지로 굳고, 접근성(구조·이름)이 컴포넌트 안에서 정해진다. 번들 작음.
2. 조각 조립(`ListItemLeading`·`ListItemContent`…) — 자유롭지만 API 가 크고 화면마다 다시 달라진다(지금의 문제로 되돌아감).
3. DescriptionList·Table 확장 — 의미가 달라서(이름–값 / 표) 안 맞는다.

→ 1번.

## 설계
```tsx
<List aria-label="설정">
  <ListItem leading={<UserIcon />} title="내 정보" description="이름·연락처" chevron asChild>
    <a href="/me" />
  </ListItem>
  <ListItem title="알림" trailing={<Switch aria-label="알림" defaultChecked />} />
  <ListItem title="앱 버전" trailing="2.3.1" />
</List>
```
- `List` — `ul`, `role` 은 그대로(list). props: `divided?: boolean`(기본 true, 행 사이 구분선), `className`, 나머지 HTML 속성.
- `ListItem` — `li` 안에 **행 요소** 하나. 행 요소는 기본 `div`(눌리지 않음). 눌리는 행은 `as`(ElementType: 'a'·'button'·NextLink — 클라이언트에서) 또는 `asChild`(자식 요소를 행으로 — 서버 컴포넌트용, `Link` 와 같은 방식).
  `as="button"` 이면 `type="button"` 기본.
  props: `leading`(아이콘·Avatar), `title`(필수), `description`, `trailing`(값·Badge·Switch), `chevron`(오른쪽 `ChevronRightIcon`, 장식 `aria-hidden`), `className`, 나머지 HTML 속성(행 요소로 간다).
- 모양: 행 `minHeight` 3.5rem(rem — 글자 크기를 따름, 터치 44px 이상), 안쪽 여백 `vars.space`, 제목 `body-md`·설명 `body-sm`(`fg.muted`), trailing 은 `fg.muted` 로 오른쪽 정렬·줄바꿈 안 함, 긴 제목은 줄바꿈(말줄임 없음 — 가려지는 글자가 없어야 함).
  눌리는 행만 hover·active 배경과 `:focus-visible` 링을 갖는다(`vars.color.*` 토큰만). 고대비 모드에서도 포커스 링이 보이게 한다.
- **스위치 행**: 행은 눌리지 않는 `div` 이고 Switch 에 `aria-label`(제목과 같게)을 준다. 행 어디를 눌러도 토글되게 하려면 `as="label"` 로 감싼다 — 구현 시 `as="label"` 에서 Switch 의 접근 가능한 이름이 제목이 되는지 테스트로 확인하고, 안 되면 문서에서 이 방법을 뺀다.
- **번들**: `Slot` 을 쓰므로 `client.ts` 에서 export(Link 와 같은 이유 — shared 는 Radix 없는 컴포넌트만). `/* @__PURE__ */` 필수.
- 눌리는 행의 `trailing` 에 버튼·링크·Switch 를 넣는 실수는 코드로 검사하지 않고 문서·스토리·접근성 항목으로 안내한다(내 판단 — 검사 코드는 번들·복잡도 대비 가치가 낮음).

## 접근성
- 구조: `ul > li`(스크린리더가 "목록, N개 항목"). 눌리는 행은 `a`/`button` 그대로라 링크·버튼으로 읽힌다. 이름은 title + description + trailing 텍스트(화면 글자를 포함 — KWCAG 6.5.3).
- `chevron`·leading 아이콘은 장식(`aria-hidden`). Avatar 처럼 의미 있는 leading 은 사용자가 `alt`/이름을 준다.
- 키보드: 눌리는 행은 Tab 으로 하나씩 이동, Enter(링크)·Space/Enter(버튼). 눌리지 않는 행은 포커스를 받지 않는다. 포커스 링은 hover 와 무관하게 항상.
- `componentA11y.ts` 에 항목 추가("List · ListItem"). `kwcag.ts` 는 새 기준이 없으면 그대로.

## 함께 고칠 곳 (CLAUDE.md 체크리스트)
`src/client.ts` export · 스토리(Playground·링크 행·버튼 행·스위치 행·값 행·긴 제목, 눌림 상태는 play 가 아니라 hover 가 어려우니 정적 스토리만) · 단위 테스트 · `ssr.test.tsx` ·
`componentA11y.ts` · README 컴포넌트 표(루트·`packages/react`) · `choosing.ts`(DescriptionList 와 구분: "이름–값 보기 / 누르거나 켜는 행") · Patterns("설정 화면") · `docs/ai/bestow-ui.md`(이름 목록 — 빌드가 dist export 와 대조) · `context7.json` 규칙 ·
playground 사용 예 + E2E(키보드 Tab/Enter, 링크 이동, Switch 토글, axe 라이트·다크, 320px 리플로) · **`/perf` 에 행 1,000개 목록 추가 + `measure.mjs` INTERACTIONS**(완료 보고에 값) · changeset `@bestow-ui/react` minor · `pnpm size`(앱 기본·오버레이 조합 변화).
시각 회귀: 새 스토리라 기준 이미지는 봇이 만든다(기존 화면 불변).

## 빌더에게 남기는 판단
- 구분선: 마지막 행 아래는 없음, 행 사이는 `border.default` 1px.
- `trailing` 이 문자열이면 `fg.muted`, 노드(Badge·Switch)면 그대로 — 감싸는 요소는 스타일만 준다.
- 눌리는 행의 active 색은 기존 hover 토큰 중 가장 가까운 것을 고른다(새 토큰 만들지 않음).
