# TimeSlotPicker (로드맵 스프린트 12/3~12/17 ⑥ TimePicker) 설계

2026-12-08. 사용자 지시 "묻지 말고 추천대로"에 따라 방식·이름·API 는 Claude 가 정했다(아래 "Claude 가 정한 것").

## 왜 만드나

- 12/4 벤치마크(6곳)에서 시간 고르기는 SEED WheelPicker·TDS Wheel·MUI X TimePicker 3곳에 있고, 우리는 DatePicker 는 있는데 시간이 빈다.
- 한국 서비스의 시간 입력은 대부분 **예약·배송·방문처럼 "정해진 시간 중 하나 고르기"** 이고, 마감된 칸이 섞여 있다
  (병원·미용실·식당 예약, 택배 방문 시간). 지금 가이드는 RadioGroup·Select 로 만들라고 안내하지만 그러면 매번
  시간 목록 만들기·오전/오후 표기·마감 표시·격자 배치를 직접 해야 한다.
- "아무 시각 입력"(알림 시각·영업시간)은 네이티브 `<input type="time">` 이 이미 잘한다(모바일 OS 선택기, min·max·step) — 그대로 안내한다.

성공 기준: 다른 폼 컴포넌트와 같다 — 키보드·스크린리더로 쓸 수 있고 폼 계약(reset·fieldset disabled·name 제출·required)·SSR·
라이트/다크 axe·고대비 모드·320px 리플로·200% 글자 통과, `/perf` 에서 288칸(5분 간격 24시간) 고르기가 200ms 안쪽.

## 하지 않을 것

- 휠(스크롤 돌리기) UI, 시·분을 따로 입력하는 칸, 입력 + 목록 팝오버 — 아래 "방식" 참고.
- 날짜와 시간을 한 컴포넌트로(DateTimePicker) — DatePicker 와 나란히 쓰는 패턴 예시로 대신.
- 시간 범위(시작~끝) 고르기, 칸마다 남은 자리 수 같은 보조 글 — 요청이 생기면.
- korean-utils 에 시간 서식 함수 추가 — 컴포넌트 안 내부 함수로 두고, 서버에서 필요하다는 요청이 생기면 옮긴다.
- "지금보다 이전 시각 막기" 를 컴포넌트가 하는 것 — 오늘 여부는 앱이 안다. `isTimeDisabled` 로 받는다(패턴 예시에 코드).

## 방식 (검토한 것)

| | 방식 | 장점 | 단점 |
|---|---|---|---|
| **A (고름)** | **슬롯 격자** — 시간 칸을 버튼 모양 격자로, 네이티브 `<input type="radio">` | 한눈에 비교·마감 칸이 보임, 한 번 눌러 끝, 화살표·Tab·폼 제출·required·fieldset disabled 를 브라우저가 처리(RadioGroup 1.2.0 과 같은 이유), 오버레이 없음(번들 작음) | 칸이 아주 많으면(5분 간격 하루) 길어짐 — 그럴 땐 `<input type="time">` 안내 |
| B | 휠 | 모바일 앱 느낌 | 스크린리더는 spinbutton 셋을 따로 다뤄야 하고 Safari 는 aria-valuetext 를 안 읽음(NumberInput 에서 겪음), 마감 칸을 보이기 어려움, 데스크톱 마우스 조작이 나쁨, 네이티브 time 입력과 겹침 |
| C | 입력칸 + 목록 팝오버(Combobox 식) | 아무 시각·정해진 시각 둘 다 | 오버레이 번들, 목록을 열어야 마감 칸이 보임, "오후 2:30" 같은 한글 시각 입력 해석이 필요 — 들인 품에 비해 얻는 것이 적음 |

## Claude 가 정한 것

- **이름 `TimeSlotPicker`** — 로드맵의 가칭은 TimePicker 였지만 이 컴포넌트는 "아무 시각 입력"이 아니라 "정해진 칸 고르기"다.
  `TimePicker` 라는 이름이면 사람·AI 도구가 MUI 처럼 시각 입력칸을 기대한다. 공개 이름은 나중에 바꾸기 어렵고(deprecated 절차),
  `TimePicker` 자리는 시각 입력이 필요해질 때를 위해 비워 둔다. 문서·검색 문구에는 "시간 선택(TimePicker)" 을 함께 쓴다.
- 한국 키트로 분류(Storybook `Korean Kit/TimeSlotPicker`, 사이트 `/components/time-slot-picker/` 14번째 쪽) — 오전/오후 표기·마감 칸이 한국 예약 화면의 관습.

## API

```tsx
<TimeSlotPicker
  label="방문 시간"
  min="09:00" max="18:00" step={30}          // 칸 만들기 (기본 09:00 ~ 18:00, 30분)
  // 또는 times={['10:00', '11:30', '14:00']}  // 칸을 직접 (min·max·step 무시)
  isTimeDisabled={(t) => booked.has(t)}       // 마감 칸
  value={time} onValueChange={setTime}        // 'HH:mm' 24시간, 고르지 않았으면 ''
  helperText="마감된 시간은 고를 수 없어요"
  name="visitTime" required
/>
```

| prop | 타입 | 기본 | 설명 |
|---|---|---|---|
| `value` / `defaultValue` | `string` | — / `''` | `'HH:mm'`(24시간). `'value' in props` 면 제어(RadioGroup 과 같은 규칙). 목록에 없는 값이면 아무 칸도 선택되지 않음 |
| `onValueChange` | `(value: string) => void` | | 칸을 고를 때 |
| `min` / `max` | `string` | `'09:00'` / `'18:00'` | 첫 칸·마지막 칸(둘 다 포함). `max` 가 칸 간격에 맞지 않으면 그 앞 칸까지 |
| `step` | `number` | `30` | 분 단위. 1 이상 정수 |
| `times` | `string[]` | | 칸을 직접. 주면 min·max·step 무시, 준 순서 그대로 |
| `isTimeDisabled` | `(time: string) => boolean` | | 마감 칸(`'HH:mm'` 을 받음 — DatePicker 의 `isDateDisabled` 와 이름 맞춤) |
| `hourCycle` | `12 \| 24` | `12` | 12: 칸에 `9:00`·`2:30`, 오전/오후 묶음 제목. 24: 칸에 `09:00`·`14:30` |
| `groupByPeriod` | `boolean` | `hourCycle === 12` | 오전/오후 두 묶음으로 나눠 그림(칸이 한쪽뿐이면 그 묶음만) |
| `unavailableLabel` | `string` | `m.timeUnavailable ?? '마감'` | 마감 칸의 화면·스크린리더 표시 |
| `label`·`helperText`·`error`·`required`·`disabled`·`name`·`id`·`aria-label`·`className`·`size`(`sm`/`md`) | | | RadioGroup 과 같음 |

- ref 는 `role="radiogroup"` div(RadioGroup 과 같음).
- 잘못된 `min`·`max`·`step`·`times` 항목(형식이 아님, min > max, step < 1)은 개발 모드 `warnOnce` + 그 칸을 빼고 그린다(오류로 화면을 깨지 않음).
- 새 문구 키(모두 선택 `?`): `am`('오전'/'AM'), `pm`('오후'/'PM'), `timeUnavailable`('마감'/'Unavailable'),
  `timeWithPeriod?: (period: string, time: string) => string`(기본 `` `${period} ${time}` `` → "오후 2:30", `en` 은 `` `${time} ${period}` `` → "2:30 PM").
  묶음 제목이 있으면 칸 글자는 숫자만이고, 묶음이 없을 때의 칸 글자와 묶음이 있을 때의 접근 가능한 이름을 `timeWithPeriod` 로 만든다.

## 화면·접근성

```
방문 시간 *
오전
[ 9:00 ][ 9:30 ][10:00 ][10:30 ][11:00 ][11:30 ]
오후
[12:00 ][12:30 ][ 1:00 ][ 1:30 ][ 2:00 ][2:30 마감]
[ 3:00 ][ 3:30 ] …
마감된 시간은 고를 수 없어요
```

- 구조: 바깥 `role="radiogroup"`(label·helperText·error·required 연결 — RadioGroup 과 같음) 안에 묶음마다 `role="group"` + `aria-labelledby`(제목 "오전"/"오후").
  모든 칸이 같은 `name` 이라 화살표가 묶음을 넘어 이어진다(브라우저가 name 으로 묶음). name 이 없으면 RadioGroup 처럼 만든 이름 + 없는 form id 로 제출에서 뗌.
- 칸: 칸 전체를 덮는 투명한 네이티브 radio + 버튼 모양 `<label>`(구현 때 바꿈 — 1px 로 숨기면 Playwright `check()` 가 label 에 가로막혔다).
  접근 가능한 이름 = **"오전 9:30"**(`timeWithPeriod(묶음 제목, 칸 글자)` — 칸 글자 "9:30" 을 그대로 포함, label-content-name-mismatch 통과).
  이름 전체를 label 안 VisuallyHidden 글자 하나로 넣고 화면 글자는 `aria-hidden`(구현 때 바꿈 — 조각으로 숨기면 조각 끝 공백이 잘려 "오전9:30").
  둘 다 같은 렌더에서 만들어 따로 놀지 않는다. 칸은 `memo` — 고를 때 두 칸만 다시 그린다.
  묶음 없이(`groupByPeriod={false}`, 12시간) 그리면 칸 글자에 "오후 2:30" 을 그대로 쓴다. 24시간이면 "14:30".
  12:00 은 "오후 12:00"(정오), 00:00 은 "오전 12:00".
- 마감 칸: 네이티브 `disabled`(화살표·Tab 이 건너뜀) + 칸 안에 작은 글자 "마감"(이름에 포함 → "오후 2:30 마감"). 색만이 아니라 글자로 알린다(KWCAG 색 의존 금지).
  투명도는 `vars.opacity.disabled`.
- 선택 칸: primary solid 배경 + 글자색(Calendar 선택일과 같은 토큰). 고대비 모드는 `forcedColors` 에서 `systemHighlight`, `:hover` 도 함께 덮는다.
  포커스: `input:focus-visible + label` 에 기존 포커스 고리.
- 배치: CSS grid `repeat(auto-fill, minmax(<칸 최소폭 rem>, 1fr))` — 320px 에서 세 칸 안팎, 리플로 시 가로 스크롤 없음. 칸은 `minHeight`(글자 확대 대응), md 는 터치 44px 이상.
- 키보드: Tab 으로 들어오면 선택된 칸(없으면 첫 칸), 화살표 ←→↑↓ 모두 다음/이전 칸(네이티브 radio — 격자 위아래 이동은 아님, 문서에 적음), Space 로 고름.
  Safari 는 끝에서 처음으로 돌지 않는다(네이티브 차이, E2E 가 기대지 않음).
- 폼: `name` 이면 `'HH:mm'` 제출, `required` 네이티브 검증, `useFormReset`(비제어는 처음 값, 제어는 건드리지 않음), `fieldset disabled` 는 네이티브.

## 구조

- `components/TimeSlotPicker/` — `TimeSlotPicker.tsx`·`.css.ts`·`.stories.tsx`·`.test.tsx`·`index.ts`, 내부 `timeSlots.ts`(칸 만들기·검증·오전/오후 나누기·칸 글자, 순수 함수 + 단위 테스트).
- `client.ts` 에서 export(state 가 있음). RadioGroup 의 필드 스타일(`Input.css` field·label·helperText)을 같이 쓴다.
- 번들: "폼 세트"·"한국 키트" 조합에 넣지 않고(기존 조합 크기 보존) 전체 80 kB 한도 안에서 크기를 보고한다.

## 함께 고칠 곳 (CLAUDE.md 체크리스트)

changeset(react minor) · 스토리(Playground·마감 칸·24시간·직접 times·묶음 없음·오류·비활성·DatePicker 와 함께) · 단위 테스트 · `ssr.test.tsx` · `form-contract.test.tsx` ·
`componentA11y.ts` · `kwcag.ts`(필요하면) · `choosing.ts`("시간 (전용 컴포넌트 없음)" → TimeSlotPicker + `<input type="time">` 구분) · `Patterns.mdx` "시간 고르기" ·
README 컴포넌트 표 2곳 · `docs/ai/bestow-ui.md` + `context7.json` rules(한국 서비스 입력 목록) · 사이트 `kit.ts` 14번째 쪽(+ `pnpm build-site && node scripts/generate-og.mjs pages`) ·
playground 사용 예(가입 흐름이 아닌 예약 화면 — `/orders` 상세 Drawer 의 "방문 시간 변경" 등) + E2E(키보드 고르기·마감 건너뛰기·폼 제출) ·
`/perf` + `measure.mjs` INTERACTIONS(288칸 고르기) · 시각 회귀 새 스토리 기준 이미지(봇이 자동 생성).

## 빌더에게 남긴 것

- 칸 최소폭·간격 값(토큰 안에서), 스토리 이름, playground 의 정확한 위치, 마감 글자 배치(칸 아래 줄 vs 옆).
