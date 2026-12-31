# packages/react — 내부 구조·컴포넌트 작성 규칙

> 루트 [`CLAUDE.md`](../../CLAUDE.md) 의 작업 규칙·검증·배포가 함께 적용된다. 여기에는 이 폴더에서만 필요한 것을 둔다.

## 내부 구조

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

## 함정 (실제로 겪은 문제)

### 스타일·토큰

- Radix 의 portal 콘텐츠는 ThemeProvider div 밖(body)에 렌더링된다 → `usePortalProps()` 를 안 붙이면 다크모드·브랜드 테마가 깨진다.
- `vars` 의 CSS 변수 이름(`--bestow-*`)은 사용자가 CSS 로 덮어쓰는 공개 API 다. 토큰 키 이름을 바꾸면 breaking change.
  `src/theme/contract.test.ts` 가 이름 목록을 고정한다 — 토큰을 **추가**하면 그 목록에도 더한다.
- esbuild 는 압축하지 않은 CSS 에 파일마다 vanilla-extract 이름(`vanilla-extract-css-ns:…?source=<원본 base64>`)을 주석으로 남긴다 —
  styles.css 의 3/4 이 이것이었다. `tsup.config.ts` 의 `shortenCssSourceNames` 가 경로만 남기고(남으면 빌드 실패), size-limit 한도는 13 kB(2026-12-09 12 → 13, 사용자 결정).
  CSS 크기를 잴 때는 이 처리 뒤의 dist/index.css 로 잰다. 그 뒤 `minifyCss` 가 esbuild 로 CSS 만 압축한다(2026-12-12 — JS 는 압축하지 않음, 앞 단계 소스맵을 inline 입력 소스맵으로
  넘겨 결과 소스맵이 원본 `.css.ts` 를 가리킴, `@layer` 선언·소스맵이 빠지면 빌드 실패). esbuild 가 같은 규칙을 선택자 목록으로, `padding-*` 를 `padding` 으로 합친다.

### 스토리

- 열린 상태(목록·대화상자) 스토리는 `defaultOpen` 이 아니라 **`play` 로 연다** — defaultOpen 은 자동 문서 페이지에서도 열려 문서를 가린다.
  시각 회귀는 play 가 끝난 뒤(`__STORYBOOK_PREVIEW__.currentRender.phase === 'finished'`, Storybook 10 기준) 찍는다.
  play 안에서 열린 요소는 `toBeVisible()` 이 아니라 `toBeInTheDocument()` 로 확인한다(여는 애니메이션 중 opacity 0).
  모달형 Select·DropdownMenu 를 연 스토리는 axe `aria-hidden-focus` 를 그 스토리에서만 끈다 — Radix 가 바깥(트리거 포함)을
  aria-hidden 으로 숨기고 포커스를 가두는 정상 패턴이라 실제로는 닿지 않는다(Modal·Drawer 는 걸리지 않음).
- **Storybook 태그 `'!이름'` 은 "그 태그 빼기" 명령**이라 index.json 에 남지 않는다(`'!test'`·`'!autodocs'` 는 그래서 동작). 우리 스크립트가 읽는 표시는
  평범한 이름(`no-visual`)으로 단다 — `'!visual'` 로 달았던 11개 스토리가 2026-11-06 까지 계속 스크린샷에 찍혔다. 스토리를 빼면 그 기준 이미지(라이트·다크)도 지운다.
- 스토리 `play` 에서 Modal 이 닫힌 뒤 바깥 요소를 role 로 찾으려면 대화상자가 사라질 때까지 먼저 기다린다(닫힘 애니메이션 동안 바깥이 aria-hidden).
- Storybook 의 react-docgen 은 `Omit<ButtonProps, …>` 처럼 **다른 컴포넌트 props 를 물려받은 타입을 풀지 못한다** → 자동 문서에 타입이 비고,
  `color` 같은 이름은 색상 선택기로 잘못 잡혀 "Control of type color only supports string" 경고가 난다. 주요 prop 은 직접 선언한다(IconButton·TextField·
  PhoneNumberInput 참고). 유니온 타입이라 다시 선언할 수 없으면(Accordion) 스토리 meta 의 `argTypes` 에 설명·타입을 적는다.

### 동작·테스트

- **jsdom 은 커서(selection)를 실제 브라우저와 다르게 다룬다** — 커서 위치 테스트는 스토리 `play`(실제 Chromium)로 한다.
  이때 서식 적용 전후 문자열이 **달라지는** 입력을 골라야 한다(같으면 React 가 값을 다시 쓰지 않아 복원 코드 없이도 통과한다).
- Radix RadioGroup 은 "포커스가 옮겨질 때 화살표 키가 아직 눌려 있는지(document keydown/keyup)" 로 선택을 정한다 →
  키를 바로 떼는 입력(user-event·Playwright press·일부 보조기기)에서는 포커스만 옮겨지고 선택이 빠질 수 있다(jsdom 은 항상 빠짐).
  그래서 SegmentedControl 은 button 으로 직접 구현했고, RadioGroup 은 1.2.0 에서 **네이티브 `<input type="radio">`** 로 바꿨다(E2E 20회 중 19회 실패 → 0).
  네이티브 radio 는 `aria-checked` 가 없다 — 테스트는 `.checked`(jsdom)·`toBeChecked()`(Playwright)로. name 이 없을 때는 만든 name + 존재하지 않는
  `form` id 로 폼 제출에서 뗀다. 선택 점은 `appearance: none` + inset box-shadow, 고대비 모드에서는 `appearance: auto` 로 되돌린다.
- `useRef<T>(undefined)` 는 React 19 타입에서만 된다 — @types/react 18 에는 그 오버로드가 없어 CI react18 job 이 실패했다(FileUpload 타이머).
  `useRef<T | undefined>(undefined)` 로 쓴다. 로컬 확인은 ci.yml react18 job 처럼 overrides 를 붙여 install → typecheck(끝나면 원래대로).
- Radix Popover Content 는 기본 `role="dialog"` — 목록 팝업(Combobox)으로 쓸 때는 `role="presentation"` 으로 덮어쓴다(props 가 뒤에 적용됨).
- 외부 서비스(카카오 우편번호 등)는 공급자(provider)로 주입하고, 테스트·기본 스토리는 가짜 공급자로 네트워크 없이 돌린다.
