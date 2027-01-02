# @bestow-ui/react

## 2.4.1

### Patch Changes

- 6e5e1ae: Radix 를 2026-12-07 버전으로 올렸어요. 아이폰 Safari 에서 Modal·Drawer 바깥을 눌러도 닫히지 않을 때가 있던 문제와, 화면 끝에서 반대쪽으로 열린 DropdownMenu 하위 메뉴가 누르기 전에 닫히던 문제가 고쳐져요. 공개 API 와 모양은 그대로예요.

## 2.4.0

### Minor Changes

- d61cb66: 모바일 화면 아래에 붙는 버튼 영역 `BottomCTA` 를 추가했어요. 버튼 1~2개를 같은 너비로 놓고 설명 한 줄(`description`)을 더할 수 있어요. 본문 뒤에 두면 sticky 로 붙고 마지막 내용을 영구히 덮지 않으며, 아이폰 안전 영역 여백과 Tab 포커스가 가려지지 않게 하는 페이지 여백을 넣어요. 서버 컴포넌트에서도 쓸 수 있어요. 가상 키보드 위로 따라 올리지는 않아요.
- fe2f6ff: Drawer 가 바텀시트로 쓰기 좋아졌어요. `side="bottom"` 에 `handle` 을 주면 손잡이 막대가 생기고, 손잡이·머리글을 아래로 끌어 닫을 수 있어요(끌기는 보조 동작 — 닫기 버튼·Esc·바깥 클릭은 그대로예요). `size="auto"` 는 내용 높이(최대 화면의 90%)로 열고, 아이폰 아래쪽 안전 영역과 주소창이 접히는 화면(`dvh`)을 반영해요. 기존 화면은 바뀌지 않아요(`handle` 기본값 false).
- 3035ba7: 설정·내 정보 화면을 위한 `List`·`ListItem` 을 추가했어요. 한 행은 왼쪽 아이콘(`leading`)·제목·설명·오른쪽 값이나 Switch(`trailing`)·화살표(`chevron`)로 채워요. `as`(`a`·`button`·`label`·라우터 링크) 또는 `asChild`(서버 컴포넌트용)를 주면 행 전체가 링크·버튼처럼 눌리고, 주지 않으면 눌리지 않는 행이에요. `divided={false}` 로 구분선을 끌 수 있어요.

## 2.3.1

### Patch Changes

- 04799a3: Button·IconButton 의 `asChild` 를 서버 컴포넌트에서 쓸 때 가끔 `React.Children.only` 오류로 빌드·렌더링이 실패하던 문제를 고쳤어요(서버 데이터가 커지면 React 가 자식을 지연 참조로 보내는데 이를 풀지 못했어요).

## 2.3.0

### Minor Changes

- a28dbec: AlertDialog(확인 대화상자)를 추가했어요. "주문을 삭제할까요?" 처럼 되돌리기 어려운 일 앞에서 한 번 더 묻고, 처음 포커스는 "취소", 바깥을 눌러도 닫히지 않아요(`role="alertdialog"`). `onConfirm` 이 Promise 를 돌려주면 끝날 때까지 확인 버튼이 로딩으로 바뀌고, 실패하면 열린 채로 남아 다시 시도할 수 있어요. 기본 문구 키 `confirm`·`cancel` 도 더했어요.
- afb0c02: `TimeSlotPicker` 추가 — 예약·방문·배송처럼 정해진 시간 칸 중 하나를 고르는 격자예요. `min`~`max` 를 `step` 분 간격으로 칸을 만들거나 `times` 로 직접 주고, 오전/오후로 묶고, 마감 칸은 `isTimeDisabled` 로 막아요("마감" 을 화면과 스크린리더에 함께 알림). 값은 `'HH:mm'`(24시간) 문자열이고, 칸은 네이티브 라디오라 화살표 이동·`name` 제출·`required`·`form.reset` 이 다른 폼 컴포넌트와 같아요. 새 선택 문구 키 `am`·`pm`·`timeUnavailable`·`timeWithPeriod`(`en` 에도).

### Patch Changes

- 80145f7: 큰 목록 검색이 빨라졌어요. `matchesKorean` 은 한글이 없는 검색어(숫자·영문)를 글자 그대로 찾아 5,000개에서 31 ms → 0.7 ms 가 됐고, Combobox·MultiCombobox 는 한 글자 입력에 거르기를 두 번 돌던 것을 한 번으로 줄였어요(성능 측정에서 입력 반응 시간 약 30% 감소). 검색 결과는 그대로예요.
- 4d44baf: README 시작하기에 `create-next-app`·Vite 기본 템플릿에서 시작할 때 할 일(Tailwind 레이어 순서 한 줄, 템플릿 전역 스타일 정리, 배경이 화면을 채우는 설정)을 더했어요.
- 3e369a0: `@bestow-ui/react/styles.css`(dist/index.css)를 압축해서 배포해요. 원본 122 → 103 kB, brotli 11.85 → 10.86 kB예요. 규칙·클래스·`@layer bestow` 는 그대로이고, 소스맵도 계속 원본 `.css.ts` 를 가리켜요. Next.js·Vite 처럼 빌드 때 CSS 를 다시 압축하는 환경에서는 결과 번들이 거의 같고, CDN 등으로 CSS 를 바로 불러오는 경우에 작아져요.
- Updated dependencies [80145f7]
  - @bestow-ui/korean-utils@0.5.2

## 2.2.0

### Minor Changes

- c28dc18: AgreementGroup 에 하위 항목(`children`)을 추가했어요 — 마케팅 수신 동의를 문자·이메일·푸시로 나눠 받을 수 있어요. 부모는 하위 항목이 모두 켜지면 체크, 일부면 부분 선택이고, 동의 값에는 하위 항목 value 만 들어가요. `hasAllRequiredAgreements` 는 필수 부모의 하위 항목이 모두 동의해야 충족으로 봐요. 타입 `AgreementSubItem` 도 export 해요.
- 7bb7ac8: AmountInput 에 빠른 금액 버튼을 추가했어요 — `quickAmounts={[10000, 50000]}` 는 누를 때마다 더하는 "+1만"·"+5만" 버튼, `showMaxButton` 은 max 로 채우는 "전액" 버튼이에요. 누른 뒤 합계를 스크린리더에 알려요. 문구는 `quickAmountsLabel`·`maxButtonText` prop 이나 LocaleProvider 의 `quickAmounts`·`maxAmount` 로 바꿔요.
- b574862: 초성 검색 함수 `getChoseong`·`matchesKorean` 을 추가했어요(react 에서도 같은 이름으로 export). Combobox·MultiCombobox 의 기본 필터가 초성(`ㄱㅁ` → 국민은행)과 입력 중인 한글(`국미` → 국민, `한` → 하나)도 찾아요 — 한글을 치는 도중 목록이 사라졌다 나타나지 않아요. 예전 기본(대소문자 무시 포함 검색)이 찾던 항목은 그대로 찾아요.
- 198897f: `MultiCombobox` 추가 — 입력해서 거르며 여러 개를 고르는 선택 상자.
  
  - 고른 값은 입력창 안의 칩(Tag)으로, 고른 순서대로 보인다. `value`·`defaultValue`·`onValueChange` 는 `string[]`. `options` 에 없는 값도 값 그대로 칩이 된다.
  - Enter·클릭으로 고르기·풀기(목록은 열린 채 검색어만 지움, listbox `aria-multiselectable`). 빈 입력창에서 Backspace 로 마지막 칩을 지운다. 칩 삭제 버튼은 Tab 순서에 있고, 지우면 포커스가 다음 칩 → 앞 칩 → 입력창으로 가며 0.5초 뒤 "<이름> 삭제됨" 을 알린다.
  - `maxSelected` — 다 고르면 나머지 항목이 비활성이 되고 "최대 n개까지 고를 수 있어요" 를 칸 설명으로 보여 주고 알린다. `removeLabel` 로 칩 삭제 버튼 이름을 바꾼다. `clearable` 은 모두 지우기.
  - `name` 이면 고른 값마다 hidden input 하나(`name=a&name=b`). `form.reset()`·`fieldset disabled` 계약을 따른다.
  - `BestowMessages` 에 선택 키 `selectedOptions`(칩 목록 이름 "고른 항목")·`maxSelected` 추가(`en` 포함).
  - `Combobox` 는 목록 로직을 MultiCombobox 와 함께 쓰도록 내부를 나눴다(동작 변화 없음).

### Patch Changes

- a1fb2bd: Calendar·DatePicker·DateRangePicker 에서 토요일을 선택하면 파란 배경에 파란 글자가 되어 거의 보이지 않던 문제 수정. 선택한 날짜는 요일과 상관없이 흰 글자로 보인다.
- 7a57c90: 홈페이지·문서 주소를 새 도메인 https://bestow-ui.com/ 으로 바꿨어요(package.json `homepage`·README 링크). 옛 주소(dev-bestow.github.io/BestOW-UI/)도 같은 쪽으로 넘어가요. 코드 변화는 없어요.
- a213e6c: README 의 한국 서비스 키트 링크를 소개 사이트의 컴포넌트 문서(https://bestow-ui.com/components/)로 바꿨어요.
- Updated dependencies [7a57c90]
- Updated dependencies [b574862]
- Updated dependencies [0026943]
- Updated dependencies [a213e6c]
  - @bestow-ui/tokens@2.2.0
  - @bestow-ui/icons@0.2.1
  - @bestow-ui/korean-utils@0.5.0

## 2.1.0

### Minor Changes

- 79f9813: 한국 키트 2차: 카드번호·법인등록번호·계좌번호와 은행 목록.
  
  - korean-utils: `formatCardNumber`·`isValidCardNumber`(자릿수 + Luhn, 아메리칸 익스프레스 15자리 4-6-5)·`cardNumberLength`, `formatCorporateNumber`·`isValidCorporateNumber`(검증 공식), `accountNumberDigits`·`isValidAccountNumber`(숫자만, 10~16자리), `KOREAN_BANKS`(국내 은행 26곳, 금융결제원 표준 코드 3자리 + 이름, 2026-11 기준)와 `KoreanBank` 타입.
  - react: `CardNumberInput`(autocomplete cc-number), `CorporateNumberInput`, `AccountNumberInput`(서식 없이 숫자만, 하이픈 붙여넣기 가능) 추가. 다 채운 순간의 검증 오류는 0.8초 뒤 알린다(BusinessNumberInput 과 같은 내부 구현으로 정리 — 동작 변화 없음). 위 함수와 `KOREAN_BANKS` 를 같은 이름으로 다시 export. `BestowMessages` 에 선택 키 `cardNumber`·`cardNumberInvalid`·`cardNumberIncomplete`·`corporateNumber`·`corporateNumberInvalid`·`corporateNumberIncomplete`·`accountNumber`·`accountNumberIncomplete` 추가(`en` 포함).
- c547fad: `PasswordInput`·`SearchInput` 추가.
  
  - `PasswordInput`: 입력창 끝의 보기 버튼(`aria-pressed`, Tab 으로 닿음, 마우스로 눌러도 입력창 포커스·커서 유지)으로 글자를 보이거나 가린다. `visible`·`defaultVisible`·`onVisibleChange`, 기본 `autoComplete="current-password"`(새 비밀번호는 `"new-password"`), form reset 이면 다시 가린다.
  - `SearchInput`: 돋보기 + 글자가 있을 때 지우기 버튼(지우면 입력창으로 포커스). `value`·`defaultValue`·`onValueChange`, Enter → `onSearch`(한글 조합을 끝내는 Enter 는 무시), Escape → 검색어 지우기. 레이블이 없으면 이름 "검색".
  - `BestowMessages` 에 선택 키 `password`·`showPassword`·`search`·`clearSearch` 추가(`en` 포함).
- bb65b5c: `Tag`·`TagGroup`·`EmptyState` 추가.
  
  - `Tag`: 짧은 글자 태그. 표시용, `onRemove` 로 삭제(삭제 버튼 "<글자> 삭제", 버튼 위에서 Delete·Backspace 도), `selected`·`defaultSelected`·`onSelectedChange` 로 고르는 칩(button, `aria-pressed` + 켜지면 체크 아이콘, 고대비 모드는 시스템 강조색). `color`·`variant`(soft/outline)·`size`(sm 24px/md 32px). 삭제 버튼은 24px 누를 자리.
  - `TagGroup`: Tag 목록(`role="list"`). 지우면 포커스를 다음 태그(없으면 앞 태그, 다 지우면 목록)로 옮기고 0.5초 뒤 "<글자> 삭제됨" 을 알린다.
  - `EmptyState`: 보여 줄 것이 없을 때의 안내(아이콘·제목·설명·행동 버튼, `titleAs` 기본 h3, `size` sm/md). hook 이 없어 서버 컴포넌트에서도 쓴다. `TableEmpty` 안에 넣어도 된다.
  - `BestowMessages` 에 선택 키 `removeTag`·`tagRemoved` 추가(`en` 포함).

### Patch Changes

- Updated dependencies [79f9813]
- Updated dependencies [2be6ce2]
  - @bestow-ui/korean-utils@0.4.0
  - @bestow-ui/icons@0.2.0

## 2.0.0

### Major Changes

- 43017fb: `styles.css` 의 모든 스타일을 CSS 레이어 `bestow` 안에 넣어요(`@layer base, bestow;` + `@layer bestow { … }`).
  
  - 레이어 밖에 쓴 CSS(`className`·CSS Modules·Tailwind)가 선택자 우선순위와 관계없이 컴포넌트 스타일을 이겨 덮어쓰기가 쉬워요.
  - **확인할 것:** 레이어 밖의 리셋 CSS(normalize.css, `button { … }`, Tailwind v3 preflight)도 컴포넌트를 덮어요. 리셋은 `@layer base { … }` 로 감싸세요.
    Tailwind v4 는 그대로 둬도 preflight 가 BestOW 를 덮지 않고, 전역 CSS 맨 위에 `@layer theme, base, bestow, components, utilities;` 를 적으면 유틸리티가 이겨요.
  
  자세한 내용은 `docs/MIGRATION-2.0.md` 와 Storybook Guides › Tailwind 와 함께 쓰기.
- 1cbbbe3: 비활성 투명도를 0.5 하나로 통일하고 `opacity.disabled` 토큰을 추가해요.
  
  - **화면이 바뀌어요(react major):** Input 을 쓰는 모든 칸·Textarea·인증번호 칸 0.6 → 0.5, Pagination 버튼·Calendar 의 고를 수 없는 날 0.4 → 0.5.
  - 새 토큰: tokens `opacity.disabled`(`'0.5'`), CSS 변수 `--bestow-opacity-disabled`, react `vars.opacity.disabled`. 모든 비활성 모양이 이 값을 써서
    `createTheme({ common: { opacity: { disabled: '0.6' } } })` 처럼 한 번에 바꿀 수 있어요.
- c213896: 입력 칸·체크 컨트롤 테두리 기본값을 배경과 3:1 이상으로 올려요 (WCAG 1.4.11 비텍스트 대비).
  
  - **화면이 바뀌어요(react major):** 입력 칸(TextField·Select·Combobox·DatePicker·서식 입력·Textarea·인증번호 칸) 테두리가 라이트 gray300 → gray600(흰 배경 1.3:1 → 5.18:1),
    다크 gray700 → gray500 으로, Checkbox·Radio 테두리·꺼진 Switch·Stepper 예정 단계가 라이트 gray500 → gray600 으로 진해져요. 카드·구분선 테두리(`border.default`)는 그대로예요.
  - 입력 칸은 더 이상 `border.default`·`border.strong` 을 따르지 않아요. 이 두 토큰을 덮어써 입력 칸 색을 바꾸던 경우 `border.input`·`inputHover`·`control` 을 함께 지정하세요.
  - `strongInputBorders` 는 기본값과 같아져 deprecated 예요(3.0 에서 제거).
  - tokens: `lightColors`·`darkColors` 의 `border` 에 `input`·`inputHover`·`control` 추가(`SemanticColors` 에서는 선택 키).
  
  1.x 처럼 되돌리는 방법은 `docs/MIGRATION-2.0.md` 에 있어요.

### Minor Changes

- cd037d6: Stack·Card·Grid·Typography·Container·VisuallyHidden 의 `as` 가 고른 요소·컴포넌트의 props 와 ref 타입을 따라요.
  
  `<Typography as="time" dateTime="2026-11-04">`, `<Card as="a" href="/orders">`, `<Card as={Link} href="/" prefetch>` 가 타입 오류 없이 되고,
  잘못된 값(`dateTime={20261104}`)은 잡아요. 맞지 않으면 기존 타입으로 한 번 더 확인해서, 지금 통과하는 코드는 그대로 통과해요.

### Patch Changes

- Updated dependencies [1cbbbe3]
- Updated dependencies [c213896]
  - @bestow-ui/tokens@2.0.0

## 1.8.0

### Minor Changes

- bf5426f: `Button`·`IconButton` 에 `asChild` 를 추가했어요. 서버 컴포넌트에서도 `<Button asChild><NextLink href="/signup">시작하기</NextLink></Button>` 처럼 라우터 링크를 버튼 모양으로 쓸 수 있어요.
- ee53ee1: `Stepper` 에 `loading` 을 추가했어요. 현재 단계 원에 스피너를 보여 주고 스크린리더에 "(진행 중)" 을 읽어 줘요(문구 키 `stepInProgress`).
  
  감싸는 `fieldset` 이 `disabled` 면 폼 컴포넌트가 비활성 모양으로 보여요. Slider 는 키보드로 값이 바뀌지 않고, FileUpload 는 끌어다 놓은 파일을 받지 않아요.

### Patch Changes

- bf4f77e: Combobox 에서 한글 조합 중 Enter 를 누르면 입력창 글자가 깨지던 문제(`국민은행국`)를 고쳤어요. 조합 중 누른 키는 조합을 끝내는 데만 쓰고, 이어지는 Enter 로 항목을 골라요.
- 1a91a65: 폼 컴포넌트가 `form.reset()` 에 네이티브 입력처럼 반응해요. 전화번호·사업자번호·금액·숫자·주민번호·인증번호·날짜·기간·주소 입력, Combobox, RadioGroup, CheckboxGroup, AgreementGroup, SegmentedControl, Slider, FileUpload, Textarea 글자 수가 처음 값으로 돌아가요. 제어 모드는 값을 바꾸지 않으며, Switch 도 제어 모드에서는 더 이상 `onCheckedChange` 를 부르지 않아요(react-hook-form `reset()` 의 새 값을 덮어쓰던 문제).
- babd4eb: 카카오 우편번호 스크립트를 받았지만 서비스를 찾지 못했을 때, 새로고침 없이 다시 시도할 수 있어요.
- ee53ee1: 마스킹 함수가 원본을 그대로 돌려주지 않게 바꿨어요. 한 글자 이름은 `*`, `maskDigits` 는 남길 자리가 전체를 덮으면 모두 가려요. `maskCardNumber` 는 13자리 미만, `maskPhoneNumber` 는 형식을 알 수 없는 번호를 모두 가려요(15xx 같은 대표번호는 그대로예요).
- 5c0b60d: 전화번호·사업자등록번호 처리를 고쳤어요.
  
  - 050 번호를 11자리(`0507-123-4567`)와 12자리(`0507-1234-5678`)로 나누고, 12자리의 마지막 숫자가 잘리던 문제를 고쳤어요. `phoneNumberMaxDigits` 는 050 번호에 12 를 돌려줘요.
  - `+82` 로 시작하는 번호를 국내 번호로 바꿔요. 새 함수 `phoneNumberDigits` 를 추가했고 `PhoneNumberInput` 붙여 넣기에도 적용돼요.
  - `isValidBusinessNumber('0000000000')` 이 `false` 를 돌려줘요.
- 5c0b60d: 세로 Stepper 에서 설명이 있는 단계와 없는 단계가 섞여도 원 사이 간격이 같아요. 숨어 있는 SkipLink 의 그림자가 화면 맨 위에 비치던 문제도 고쳤어요.
- Updated dependencies [ee53ee1]
- Updated dependencies [5c0b60d]
  - @bestow-ui/korean-utils@0.3.0

## 1.7.0

### Minor Changes

- 6e9a438: `FormField`·`CheckboxGroup` 추가
  
  - `FormField` — 직접 만든 입력이나 다른 라이브러리 입력에 TextField 와 같은 레이블·도움말·오류·필수 연결을 붙여요. 자식 함수가 받은 `id`·`aria-describedby`·`aria-invalid`·`aria-required` 를 입력에 펼쳐 넣고(react-hook-form `register` 와 함께 펼쳐도 돼요), label 로 이름을 받을 수 없는 요소는 둘째 인자의 `labelId` 를 `aria-labelledby` 에 넣어요. hook 이 없어 서버 컴포넌트에서도 써요.
  - `CheckboxGroup` — 여러 개를 고르는 체크박스 묶음(`options`·`value: string[]`·`onValueChange`, RadioGroup 과 같은 모양). 묶음 레이블·도움말·오류(체크박스마다 `aria-invalid`), `required` 는 * 와 스크린리더용 "필수", 고른 값은 같은 `name` 으로 폼에 제출돼요. ErrorSummary 링크는 선택된(없으면 첫) 체크박스로 가요.
- a26f4ff: 의미 색 `info`(일반 안내) 추가
  
  - tokens: `lightColors`·`darkColors` 에 `info`(기본 파랑 — 기본 primary 와 같은 값). `SemanticColors.info` 는 선택 키라 직접 만든 `SemanticColors` 객체는 그대로 동작해요. 모든 키가 있는 타입 `DefaultSemanticColors` 추가.
  - react: CSS 변수 `--bestow-color-info-*`, `Alert`·`Badge`·`Toast` 의 `color="info"`, `createIntentColors('info', 색)`.
  - 브랜드 색(primary)을 바꿔도 `info` 는 파랑으로 남아요. 주황·빨강 계열 브랜드에서도 공지·도움말이 경고처럼 보이지 않아요. Alert 의 기본 `color` 는 그대로 `primary` 예요(2.0 에서 `info` 로 바꾸는 것을 검토).
- 18f75b9: 주민등록번호 입력과 마스킹 함수 추가
  
  - korean-utils: `formatResidentNumber`·`parseResidentNumber`(생년월일·성별·외국인 여부)·`isValidResidentNumber`(생년월일·뒷자리 첫 숫자 — 2020년 10월 이후 번호는 뒤 6자리가 임의라 마지막 검증 숫자는 보지 않아요), 화면 표시용 마스킹 `maskName`(홍*동)·`maskPhoneNumber`(010-****-5678)·`maskResidentNumber`(900101-1******)·`maskCardNumber`·`maskDigits`.
  - react: 위 함수를 같은 이름으로 다시 내보내요. 새 컴포넌트 `ResidentNumberInput` — 앞 6자리와 뒷자리를 두 칸으로 받고 뒷자리는 가려요(password). 번호를 통째로 붙여 넣으면 두 칸에 나누고, 다 채우면 생년월일·뒷자리 첫 숫자로 오타를 걸러요. 앞칸을 채워도 포커스를 옮기지 않아요(KWCAG 7.2.1). 나이·성별만 필요하면 `digits={7}`.
  - 새 선택 문구 키 `residentNumber`·`residentNumberFront`·`residentNumberBack`·`residentNumberBackFirst`·`residentNumberInvalid`·`residentNumberIncomplete`(`en` 포함).
- 768dcab: 반응형 레이아웃 기반 추가
  
  - tokens: `breakpoint`(반응형 구간 시작 폭 — `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280px, 모바일 우선 min-width).
  - react: `media` — 같은 구간을 em 으로 바꾼 미디어쿼리 문자열이에요(브라우저 기본 글꼴 크기를 따라요). vanilla-extract 의 `@media` 에 넣어 써요. 타입 `Responsive<T>`·`Breakpoint`.
  - `Stack` 의 `direction`·`gap`·`align`·`justify` 에 구간별 값을 줄 수 있어요(`direction={{ base: 'column', md: 'row' }}`). 주지 않은 구간은 앞 구간 값을 이어받아요. 한 값만 주던 기존 코드는 그대로예요.
  - 새 컴포넌트 `Grid` — 같은 폭 칸을 여러 열로(`columns={{ base: 1, md: 2, lg: 3 }}` 또는 칸 최소 폭 `minItemWidth`), `gap` 도 구간별로 줄 수 있어요.
  - 새 컴포넌트 `Container` — 페이지 본문의 최대 폭(`size` sm~xl·full)과 좌우 여백(좁은 화면 16px · md 이상 24px).
  - 세 컴포넌트 모두 hook 이 없어 서버 컴포넌트에서 그대로 렌더링돼요(구간별 값은 CSS 변수 + 미디어쿼리, JS 없음).
- 1a2c56e: `ThemeProvider` 에 `theme="system"` 추가 — OS 의 라이트·다크 설정을 따르고, 쓰는 도중 설정을 바꾸면 바로 반영해요.
  서버 렌더링에서는 CSS 미디어쿼리(`prefers-color-scheme`)로 그려서 JS 가 실행되기 전 첫 화면부터 맞는 모드로 보여요(브랜드 테마 `overrides` 포함, 깜빡임 없음).
  `useTheme()` 은 실제 적용 중인 `'light' | 'dark'` 를 돌려줘요(서버·hydration 첫 렌더에서는 `'light'`). 새 타입 `ThemeMode`(`'light' | 'dark' | 'system'`) — 기존 `ThemeName` 은 그대로예요.
  테마 영역에 `color-scheme` 을 지정해 다크 모드에서 스크롤바·네이티브 컨트롤도 어둡게 그려요.

### Patch Changes

- Updated dependencies [a26f4ff]
- Updated dependencies [18f75b9]
- Updated dependencies [768dcab]
  - @bestow-ui/tokens@1.7.0
  - @bestow-ui/korean-utils@0.2.0

## 1.6.1

### Patch Changes

- 4d5a26b: BusinessNumberInput·DatePicker: 10자리(날짜는 8자리)를 채운 순간 생긴 자동 검증 오류를 스크린리더에 알려요.
  지금까지는 화면에만 나오고, 입력창을 벗어났다 다시 들어가야 설명으로 들렸어요. 항상 있는 숨은 `role="status"` 영역에
  입력이 0.8초 멈춘 뒤 오류 문구를 넣어요(입력한 글자를 읽는 순간에 넣으면 VoiceOver 가 알림을 버려요).
  README·Storybook 소개에 스크린리더 수동 점검(VoiceOver·NVDA) 결과와 프로덕션 권장 안내를 추가했어요.

## 1.6.0

### Minor Changes

- ec7705c: NativeSelect 추가 — 브라우저 기본 `<select>` 에 Select 와 같은 모양을 입힌 가벼운 선택 상자. Radix 를 쓰지 않아 폼 번들이 크게 줄고,
  모바일에서는 운영체제 선택 창이 열려요. `options`(또는 `<option>`·`<optgroup>` children), `placeholder`, `label`·`helperText`·`error`·`required`,
  `size`(sm/md/lg)·`fullWidth`, `onValueChange` 를 지원하고, 네이티브 select 라 react-hook-form 의 `register(...)` 를 그대로 펼쳐 쓸 수 있어요.

### Patch Changes

- e759716: 한국 서비스 서식·검증 함수(`formatPhoneNumber`·`formatBusinessNumber`·`isValidBusinessNumber`·`formatKoreanAmount`·`formatKoreanDate`·`composeExtraAddress`)를
  의존성 없는 새 패키지 [`@bestow-ui/korean-utils`](https://www.npmjs.com/package/@bestow-ui/korean-utils) 로 옮겼어요. React 없이도(Vue·Svelte·서버) 쓸 수 있어요.
  `@bestow-ui/react` 는 같은 함수를 같은 이름으로 다시 내보내므로 기존 코드는 바꿀 필요가 없어요.
- ec7705c: Switch 를 Radix 없이 네이티브 `<button role="switch">` 로 다시 구현 — `@radix-ui/react-switch` 의존성을 없애 번들을 줄였어요.
  API·키보드(Space·Enter)·스크린리더 동작은 같고, form 안에서는 전처럼 숨긴 checkbox 로 값 제출·`required` 검증·form reset 을 처리해요.

## 1.5.0

### Minor Changes

- 5eaf19c: `strongInputBorders` 가 Checkbox·RadioGroup 테두리, 꺼진 Switch, Stepper 의 예정 단계도 진하게 해요(선택 토큰 `color.border.control` 추가).
  
  - 이 컨트롤들이 쓰는 `border.strong`(gray500)은 라이트에서 흰 배경과 2.07:1 이라 WCAG 1.4.11(비텍스트 대비 3:1)에 못 미쳐요.
    `strongInputBorders` 를 쓰면 라이트 gray600(5.18:1)으로 바뀌어요. 다크는 이미 8.57:1 이라 그대로예요.
  - `color.border.control` 은 기본값이 없어서 **지금 화면은 바뀌지 않아요** — 지정하지 않으면 기존처럼 `border.strong` 을 따라요.
  - 이미 `strongInputBorders` 를 쓰고 있다면 체크 컨트롤도 함께 진해져요. 입력 칸만 바꾸려면 `color.border.input`·`inputHover` 만 지정해요.
  - 2.0 에서 기본값이 될 예정이에요(`docs/MIGRATION-2.0.md`).

### Patch Changes

- eb7535d: `Combobox` 에서 검색 결과가 없을 때 스크린리더가 "결과가 없어요" 를 읽지 않던 문제를 고쳤어요(VoiceOver + Safari 에서 확인).
  결과 없음 안내를 처음부터 있는 숨은 알림 영역(`role="status"`)에, **입력이 0.8초 멈춘 뒤** 넣어요 —
  글자를 칠 때 바로 바꾸면 VoiceOver 가 입력한 글자를 읽느라 알림을 버렸어요. 화면에 보이는 안내는 그대로 바로 보여요.
- eb7535d: `FileUpload` 의 스크린리더 안내를 고쳤어요(VoiceOver + Safari 에서 확인).
  
  - 파일을 지우면 "○○ 삭제됨" 이 들리지 않던 문제 — 다음 삭제 버튼으로 포커스를 옮긴 뒤 0.5초 있다가 알려요(같은 순간이면 새 포커스를 읽으며 알림이 버려졌어요).
  - Tab 으로는 삭제 버튼에만 가서 파일 크기를 들을 수 없었어요 — 삭제 버튼의 설명(`aria-describedby`)으로 크기를 이어요.
- eb7535d: `NumberInput` 을 ↑/↓·PageUp/PageDown·Home/End·−/+ 버튼으로 바꾸면 스크린리더가 단위를 붙인 값("2석")을 읽게 했어요.
  Safari+VoiceOver 는 값이 바뀌면 글자 편집("선택 항목 대치됨, 2")으로만 읽었어요. 키·버튼으로 바꾼 값을 숨은 알림 영역으로 알리고,
  직접 입력할 때는 입력한 글자를 그대로 읽으므로 알리지 않아요.

## 1.4.0

### Minor Changes

- c402156: `DateRangePicker` 를 추가했어요. 조회·예약 기간처럼 시작일~종료일을 고를 때 써요.
  
  - 시작일·종료일 DatePicker 두 개를 묶어 숫자 입력과 달력을 그대로 쓰고, 시작일이 종료일보다 늦을 수 없게 서로 제한해요
  - `presets` 로 빠른 선택(오늘·1주일·1개월·3개월 — `dateRangePresets`)을 붙이면, 현재 기간과 같은 버튼이 눌린 상태로 보여요
  - 값은 `{ start, end }`(`YYYY-MM-DD`). `presetRange(preset, today)` 함수도 함께 공개해요
- fe6ab93: 입력 칸 테두리를 진하게 하는 `strongInputBorders` 와 선택 토큰 `color.border.input`·`color.border.inputHover` 를 추가했어요.
  
  - 기본 테두리(`border.default`)는 흰 배경과 1.3:1 이라 칸의 경계가 잘 보이지 않아요(WCAG 1.4.11 비텍스트 대비 3:1 미만).
    `createTheme(strongInputBorders)` 를 테마에 더하면 Input·Select·Combobox·DatePicker·서식 입력·Textarea·인증번호 칸의 테두리가
    배경과 3:1 이상으로 진해져요(라이트 gray600, 다크 gray500 — hover 는 한 단계 더).
  - 새 토큰은 기본값이 없어서(CSS 변수를 정의하지 않음) **지금 화면은 바뀌지 않아요**. 지정하지 않으면 기존처럼 `border.default`·`border.strong` 을 따라요
    — `border.default` 를 덮어써 둔 설정도 그대로 적용돼요.
  - 2.0 에서 진한 테두리가 기본값이 될 예정이에요(`docs/MIGRATION-2.0.md`).

## 1.3.0

### Minor Changes

- a3ab8d1: `DescriptionList` 를 추가했어요. 상세 화면의 이름–값 목록(고객·연락처·금액 등)을 `<dl>` 로 그려 스크린리더가 쌍으로 읽어요.
  가로(이름 열 폭 `termWidth`)·세로 배치와 구분선(`divided`)을 지원하고, 서버 컴포넌트로도 렌더링돼요.
- c09280d: 폼 오류 처리를 위한 컴포넌트를 추가했어요.
  
  - `ErrorSummary` — 제출에 실패했을 때 고칠 곳을 모아 보여 주고 포커스를 받아요. 링크로 각 칸에 바로 가요(묶음은 선택된·첫 항목).
    `focusKey` 에 제출 횟수를 넘기면 다시 제출해도 오류가 남아 있을 때 다시 포커스해요. react-hook-form 과 함께 쓰는 방법을 문서에 담았어요.
  - `focusField(id)` — 칸 id 로 포커스를 옮기는 함수(서버 컴포넌트 파일에서도 import 가능).
  - `VisuallyHidden` — 화면에는 안 보이고 스크린리더만 읽는 글자.
  - `AgreementGroup` 에 `id` prop 을 추가했어요(ErrorSummary 링크가 가리킬 수 있게).
- c3793a1: FileUpload 를 추가했어요. 서류·사진 첨부처럼 파일을 고를 때 써요.
  
  - "파일 선택" 버튼 또는 끌어다 놓기로 고르고, 선택한 파일을 이름·크기·삭제 버튼 목록으로 보여 줘요
  - `accept`·`maxSize`·`maxFiles`·`multiple` — 조건에 맞지 않는 파일은 이유를 보여 주고 스크린리더에 알려요(`onReject`)
  - `name` 을 주면 일반 폼 제출에도 파일이 그대로 실려요. 서버 전송은 `onValueChange` 로 받은 File 로 직접 해요
  - 문구는 `LocaleProvider` 의 `fileSelect`·`fileRemove` 등으로 바꿀 수 있어요
- 5d62d21: 글자 크기가 브라우저 기본 글꼴 크기 설정을 따르도록 바꿨어요. 글자 크기 CSS 변수(`--bestow-font-size-*`)를 px 대신 rem 으로 내고
  (16px 기준이라 기본 설정에서는 화면이 같아요), 글자가 든 컨트롤(Button·Tabs·Badge·SegmentedControl·Pagination)은 글자가 커지면 함께 커져요.
  `@bestow-ui/tokens` 의 값은 그대로예요. 또 320px 처럼 좁은 화면에서 VerificationCodeInput 의 칸이 화면보다 넓어지던 문제를 고쳤어요.
- 3e1f581: Stepper 를 추가했어요. 가입·결제·신청처럼 여러 단계로 나뉜 흐름에서 지금 어디쯤인지 보여 줘요.
  
  - `steps`(이름·설명), `current`(0부터, 앞 단계는 완료로 표시), `orientation`(가로·세로)
  - 순서 목록이라 스크린리더가 "4개 중 2번째" 를 읽고, 현재 단계는 `aria-current="step"`, 완료한 단계는 "(완료)" 를 함께 읽어요
  - 문구는 `LocaleProvider` 의 `steps`·`stepCompleted` 로 바꿀 수 있어요
- 137eb20: 목록 화면을 위한 Table 보강이에요.
  
  - `TableEmpty` — 결과가 없을 때 표 전체 폭으로 안내·버튼을 보여 주는 행(`colSpan`)
  - `TableSkeleton` — 불러오는 동안의 자리 표시 행(보조기술에서는 숨김, 표에 `aria-busy` 를 함께 줘요)
  - `useTableSelection` — 행 선택 상태 hook. "이 페이지 모두 선택"(혼합 상태 포함)과 행 체크박스에 펼쳐 쓰는 prop 을 돌려주고, 페이지를 넘겨도 선택이 유지돼요

### Patch Changes

- 4e06b44: `styles.css` 크기를 줄였어요(minify + brotli 33 kB → 9 kB). 빌드 도구가 컴포넌트마다 남기던 디버그용 주석(원본 CSS 를 base64 로 담은 이름)을
  파일 경로만 남기게 바꿨어요. 스타일은 그대로이고, CSS 를 압축하지 않고 그대로 쓰는 환경에서 특히 가벼워져요.
- ae06afb: Modal·Drawer 안에서 연 Select·Combobox·DropdownMenu·Popover(DatePicker 달력 포함) 목록이 배경막 아래에 가려 고를 수 없던 문제를 고쳤어요.
  `zIndex.dropdown`(`--bestow-z-index-dropdown`)을 1000 → 1320 으로 올려 대화상자보다 위, 토스트보다 아래에 그려요.
  또 메뉴 항목에서 연 Modal·Drawer 를 닫으면 포커스가 메뉴 버튼으로 돌아가요(전에는 사라진 메뉴 항목을 찾다 body 로 갔어요).
- ec9ba2a: Windows 고대비(강제 색상) 모드에서 상태가 보이지 않던 문제를 고쳤어요. Switch, 선택된 탭, SegmentedControl, 메뉴·목록의 강조 항목,
  현재 페이지(Pagination), 선택한 날(Calendar), Progress 막대, Slider 범위, Stepper 를 시스템 강조색으로 그려요. 평소 화면은 그대로예요.
- 7746ede: npm README 를 한국어로 바꾸고(영어는 한 줄 소개만), 패키지 설명·검색 키워드를 정리했어요(`korean`·`kwcag`·`a11y` 등). 코드 변경은 없어요.
- Updated dependencies [ae06afb]
- Updated dependencies [7746ede]
  - @bestow-ui/tokens@1.3.0
  - @bestow-ui/icons@0.1.3

## 1.2.0

### Minor Changes

- 87537ab: DropdownMenu 에 체크·라디오 항목과 하위 메뉴를 추가했어요.
  
  - `DropdownMenuCheckboxItem` — 켜고 끄는 항목(`menuitemcheckbox`, `checked`/`onCheckedChange`, `'indeterminate'` 지원)
  - `DropdownMenuRadioGroup` + `DropdownMenuRadioItem` — 하나만 고르는 항목(`menuitemradio`, `value`/`onValueChange`)
  - `DropdownMenuSub` + `DropdownMenuSubTrigger`(`icon`) + `DropdownMenuSubContent` — 하위 메뉴(→ 로 열고 ← 로 닫기, portal 테마 적용)
- fcec29c: NumberInput 을 추가했어요. 수량·인원처럼 숫자를 입력할 때 써요.
  
  - −/+ 버튼, ↑/↓(`step`)·PageUp/PageDown(`largeStep`)·Home/End(`min`/`max`)로 값을 바꿔요
  - 천 단위 쉼표(`thousandSeparator`), 소수(`precision`, 기본은 `step` 의 자릿수), 단위(`unit`)
  - 입력 중에는 범위 밖 값도 받고, 포커스가 빠질 때 범위·자릿수에 맞춰요
  - 스크린리더에는 spinbutton 으로 값·최소·최대를 알려요. 버튼 문구는 `LocaleProvider` 의 `increment`·`decrement` 로 바꿀 수 있어요
- dee1891: hook 이 없는 표시용 컴포넌트 7개(Typography·Stack·Card·Badge·Divider·Progress·Skeleton)를 서버 컴포넌트로 렌더링해요.
  Next.js App Router 의 서버 컴포넌트에서 쓰면 클라이언트 JS 없이 그려지고, `as` 에 서버 컴포넌트도 넘길 수 있어요.
  import 방법은 그대로이고 클라이언트 컴포넌트에서도 똑같이 쓸 수 있어요.
- 8b38bef: Tabs 에 `orientation="vertical"` 을 추가했어요. 탭 목록이 왼쪽·내용이 오른쪽에 놓이고, ↑/↓ 로 이동해요(line·soft 모두 지원).

### Patch Changes

- 440209b: RadioGroup 을 네이티브 `<input type="radio">` 로 바꿨어요. 화살표 키를 바로 떼는 입력(자동화 도구·일부 보조기기)에서
  포커스만 옮겨지고 선택이 빠지던 문제를 고쳤어요. props·ref·모양은 그대로이고, `@radix-ui/react-radio-group` 의존성이 빠졌어요.
  
  참고: 각 항목이 `button role="radio"` 에서 `input type="radio"` 로 바뀌어 `aria-checked` 속성이 없어요(네이티브 `checked` 로 상태를 알려요).
  테스트에서 `getAttribute('aria-checked')` 를 읽었다면 `toBeChecked()`(jest-dom·Playwright)나 `.checked` 로 바꿔 주세요.
- 2ba8793: Slider·Progress 트랙에 `fg.subtle` 색의 1px 안쪽 테두리를 넣었어요. 트랙 바탕은 배경과 대비가 1.1~1.6:1 이라 끝이 잘 보이지 않았는데,
  이제 라이트 5.2:1·다크 8.6:1 로 "전체 중 어디까지인지" 가 보여요(WCAG 1.4.11 비텍스트 대비). 고대비 모드에서는 시스템 외곽선으로 그려요.

## 1.1.0

### Minor Changes

- e831b9c: `Combobox` 선택 지우기
  
  - 입력창 글자를 모두 지우고 닫으면(포커스 이동·Esc·Enter) 선택이 지워지고 `onValueChange('')` 가 호출된다.
    (지금까지는 한 번 고르면 빈 값으로 되돌릴 수 없었다.) 글자를 모두 지운 상태에서는 Enter 가 첫 항목을 고르지 않는다.
  - `clearable` prop — 값이 있을 때 "선택 지우기" 버튼을 보여 준다. 이름은 `clearLabel` 또는 `LocaleProvider` 의 `clearSelection`(선택 키, `en` 에 포함).
  - Storybook 자동 문서에 `PhoneNumberInput`·`BusinessNumberInput`·`AmountInput`·`TextField`·`Accordion` 의 주요 prop(label·error·size 등)이 보이도록 했다 (타입 변화 없음).
- 9ad5028: `SegmentedControl` 추가 — 여러 값 중 하나를 고르는 칸 묶음(기간 일/주/월, 정렬, 화면 모드 등).
  WAI-ARIA radiogroup 의미: Tab 으로 선택된 칸에 들어가고 ←/→ 로 옮기면 바로 선택된다.
  `options`(label·icon·disabled), `value`/`defaultValue`/`onValueChange`, `label` 또는 `aria-label`, `size`(sm/md/lg — 전체 높이가 Button 과 같음),
  `fullWidth`, `disabled`, `name`. 선택에 따라 패널이 바뀌면 Tabs 를 쓴다.
- 3e54d8c: `SkipLink`(본문 바로가기) 추가 — KWCAG 2.2 6.4.1 반복 영역 건너뛰기 / WCAG 2.4.1.
  페이지 맨 앞에 두면 평소에는 보이지 않다가 첫 Tab 에 왼쪽 위에 나타나고, 누르면 본문(기본 `#main`)으로 포커스를 옮긴다
  (본문이 포커스를 받지 못하면 `tabindex="-1"` 을 붙인다). 문구는 `LocaleProvider` 의 `skipToContent`(선택 키, `en` 에 포함).

## 1.0.0

### Major Changes

- 3fee2d5: **1.0.0 — 공개 API 안정화.** 이제부터 이름·타입을 바꾸는 변경은 major 에서만 해요. 0.12.0 에서 deprecated 로 안내한 옛 이름을 제거했어요
  (옮기는 방법: [MIGRATION-1.0.md](https://github.com/Dev-BestOW/BestOW-UI/blob/main/docs/MIGRATION-1.0.md)).
  
  - `toast()` 의 `variant` 제거 → `color` (`'default'` → `'neutral'`)
  - `DropdownMenuItem` 의 `color="default"` 제거 → `color="neutral"`(기본값)
  - `Spinner` 의 `color="current"` 제거 → `color="inherit"`(기본값)
  - `usePortalClassName()` 제거 → `usePortalProps()` 의 `className`·`style`
  
  CSS 변수 이름(`--bestow-*` 87개)도 1.0 에서 확정했어요. 바꾸거나 지우면 major 로 다뤄요.

### Patch Changes

- 5c05fee: 설치·서버 렌더링·색 대비 점검에서 찾은 문제 수정
  
  - CommonJS 프로젝트(`require`, TypeScript `module: node16/nodenext`)에서 타입을 ESM 용 `index.d.ts` 로 읽어
    TypeScript 5.7 이하에서 TS1479 오류가 나던 문제 — `exports` 의 `require` 조건이 `index.d.cts` 를 가리키게 했다. `./package.json` export 추가.
  - (react) React 18 에서 서버 렌더링하면 서식 입력(PhoneNumberInput·BusinessNumberInput·AmountInput·DatePicker)이
    "useLayoutEffect does nothing on the server" 경고를 남기던 문제.
  - (react) Next.js 서버 컴포넌트에서 `createTheme`·`createIntentColors`·`vars`·`themeClass`·서식 함수(`formatKoreanAmount` 등)·
    날짜 함수·`en`·`hasAllRequiredAgreements`·`composeExtraAddress` 를 부르면 "Attempted to call … from the server" 로 실패하던 문제.
    패키지 전체에 붙어 있던 `"use client"` 를 컴포넌트·hook 파일(`dist/client.js`)에만 붙이고, 함수·값은 지시어 없는 `dist/shared.js` 로 나눴다
    (import 경로는 그대로 `@bestow-ui/react`).
  - (react) `createIntentColors` 가 초록(#059669)·주황(#ea580c)처럼 흰 글자·짙은 글자 모두 대비 4.5:1 이 안 나오는 중간 밝기 색에서
    기준에 못 미치는 버튼 색을 만들던 문제 — 이때는 solid 의 밝기를 4.5 가 나올 만큼만 옮긴다(색 공간 표본 343색 테스트 추가).
  - (react) 인라인 `Calendar` 를 서버 렌더링할 때 서버(UTC 등)와 브라우저(KST)의 "오늘" 이 다르면 hydration 이 어긋나던 문제 —
    `today` 를 주지 않으면 오늘은 hydration 뒤 브라우저에서 정한다.
  - (react) `Pagination` 의 `getItemLabel` 에 쓰는 `PaginationItemType` 타입 export.
- Updated dependencies [5c05fee]
- Updated dependencies [3fee2d5]
  - @bestow-ui/tokens@1.0.0
  - @bestow-ui/icons@0.1.2

## 0.12.0

### Minor Changes

- 948ec39: 1.0 준비: 공개 API 이름 통일 (옛 이름은 deprecated — 그대로 동작하고 개발 모드에서 한 번 경고, 1.0 에서 제거)
  
  - `toast()` 의 `variant` → **`color`** (`'default'` → `'neutral'`, `'primary'` 추가). Alert·Badge 와 같은 이름.
  - `DropdownMenuItem` 의 `color="default"` → **`color="neutral"`**.
  - `Spinner` 의 `color="current"` → **`color="inherit"`** (Link·Typography 와 같은 이름).
  - `Checkbox` 에 **`onCheckedChange(checked)`** 추가 (Switch 와 같은 이름). `onChange` 도 그대로 쓸 수 있다.
  - 빠져 있던 타입 export: `AlertColor`, `ToastColor`, `ToastContextValue`, `TableSize`, `TableAlign`.
- 25da752: 한국 서비스 키트 — `Calendar`(달력)와 `DatePicker`(날짜 입력) 추가.
  
  - Calendar — WAI-ARIA grid. 일요일부터 시작, 일요일·공휴일(`isHoliday`) 빨강, 토요일 파랑. 날짜 이름은 "15, 2026년 10월 목요일"
    (보이는 숫자로 시작 — WCAG 2.5.3 / KWCAG 2.2 "레이블과 네임"), 오늘은 `aria-current="date"`. 키보드 ←→↑↓, Home/End,
    PageUp/PageDown(Shift 와 함께 1년), Enter/Space. `min`·`max`·`isDateDisabled`, `today`(고정용), `initialFocus`.
  - DatePicker — `YYYY-MM-DD` 직접 입력(하이픈 자동) + 달력 버튼(Popover). 열면 선택된 날짜(없으면 오늘)로 포커스, 고르면 버튼으로 복귀.
    없는 날짜·범위 밖 날짜는 자동 오류. 값은 시간대 문제가 없는 'YYYY-MM-DD' 문자열.
  - Popover `onOpenAutoFocus` 추가. 날짜 함수 `formatKoreanDate`, `parseISODate`, `toISODate` 공개.
- 3beb564: `LocaleProvider` 와 영어 문구 묶음 `en` 추가 — 컴포넌트 기본 문구(닫기, 결과 없음, 페이지·달력·날짜·주소·인증번호 문구 등)를
  한곳에서 바꾼다. 우선순위는 컴포넌트 prop > LocaleProvider > 한국어 기본값이고, 중첩하면 바깥 값을 이어받는다.
  ThemeProvider 안의 글자는 한글을 단어 단위로 줄바꿈한다(`word-break: keep-all`, 긴 URL 등은 `overflow-wrap: break-word`).

### Patch Changes

- c2dd829: Calendar 공휴일을 색만으로 알리지 않도록 숫자 아래에 점을 표시한다 (KWCAG 2.2 5.4.1 / WCAG 1.4.1).
- 9a3b294: npm README 를 포지셔닝("한국 서비스를 만들 때 바로 쓰는, 접근성이 검증된 React 디자인 시스템")에 맞게 고쳤다 — 한국 서비스 키트,
  검사로 증명하는 접근성(KWCAG 2.2 대응 근거), 테마 빌더, 다국어 안내. 번들 크기 안내를 현재 값(Button 하나 약 1.5 kB)으로 갱신.

## 0.11.0

### Minor Changes

- a1ad94b: 한국 서비스 키트 1차 — `AgreementGroup`(약관 동의)와 `VerificationCodeInput`(인증번호) 추가.
  
  - AgreementGroup — "전체 동의" ↔ 개별 항목 동기화(일부만 동의하면 부분 선택), 필수·선택 표시, 약관 내용 펼쳐 보기
    ("필수 서비스 이용약관 동의 보기" 처럼 어떤 약관인지 담은 버튼 이름, aria-expanded), 오류는 fieldset 의 aria-describedby,
    필수 확인 헬퍼 `hasAllRequiredAgreements(items, value)`, `name` 으로 form 제출.
  - VerificationCodeInput — 실제 입력창 하나 + 칸 모양 표시(문자 자동 채우기 `autocomplete="one-time-code"`, 숫자 키패드,
    "123-456" 붙여넣기 정리), `onComplete`, `expiresIn`(남은 시간, `role="timer"`)·`onExpire`(만료 안내를 알림 영역에)·`onResend`(재전송 버튼,
    입력·시간 초기화), `type="alphanumeric"`.
- e46f8cf: 한국 서비스 키트 2차 — `PhoneNumberInput`(전화번호), `BusinessNumberInput`(사업자등록번호), `AmountInput`(금액) 추가.
  
  - 입력하는 대로 하이픈·쉼표를 넣고 값은 서식 없이 넘긴다(전화·사업자번호는 숫자 문자열, 금액은 number).
    중간에 입력하거나 서식 문자 바로 뒤에서 지워도 커서가 제자리에 머문다(실제 브라우저 스토리 테스트로 확인).
  - 전화번호: 010-1234-5678 / 02-123-4567 / 1588-1234, `type="tel"`·`autocomplete="tel-national"`.
  - 사업자등록번호: 123-45-67890, 10자리를 채우면 검증 공식으로 확인해 자동 오류(`validate`, `invalidText`), `onValueChange(digits, valid)`.
  - 금액: 천 단위 쉼표, 단위("원"), "12만 5,000원" 읽기(`showKoreanAmount`), `max`.
  - 함수도 공개: `formatPhoneNumber`, `formatBusinessNumber`, `isValidBusinessNumber`, `formatKoreanAmount`.
- 56be911: 한국 서비스 키트 — `AddressInput`(주소 입력) 추가, Modal·Drawer 포커스 복귀 수정.
  
  - AddressInput — 우편번호·기본 주소·상세 주소를 "주소" 그룹으로. "주소 검색" 을 누르면 검색 창(Modal)에서 고르고, 고르면 상세 주소로 포커스 이동.
    `provider` 로 주소 서비스를 바꿔 끼운다(기본 `kakaoPostcodeProvider` — 카카오 우편번호 서비스, 검색할 때 스크립트를 불러와 코어 번들에 영향 없음).
    도로명 주소 참고 항목은 카카오 가이드 방식(`composeExtraAddress`). `name` 으로 form 제출.
  - Modal `onCloseAutoFocus` 추가 — 닫힐 때 포커스를 보낼 곳을 정한다.
  - 수정: `trigger` 없이 `open` 으로 제어하는 Modal·Drawer 가 닫히면 포커스가 body 로 사라지던 문제 — 열 때 포커스가 있던 요소로 돌아간다.

### Patch Changes

- 68527b8: `createIntentColors('primary', hex)` 의 포커스 링 대비 수정 — 노랑·하늘색·분홍처럼 밝은 브랜드 색이면 라이트 모드 포커스 링이
  흰 배경과 3:1 미만(예: #facc15 → 1.53:1)이라 잘 보이지 않았다. 배경과 3:1 이 안 되면 대비가 보장된 text 색을 쓴다(다크도 같은 규칙).

## 0.10.0

### Minor Changes

- 2b0ce51: Combobox 컴포넌트 추가 — 입력해서 거르며 고르는 선택 상자 (WAI-ARIA combobox + listbox 패턴). 입력창 `role="combobox"`·
  `aria-expanded`·`aria-controls`·`aria-activedescendant`(포커스는 입력창 유지), ↓/↑ 이동(비활성 항목 건너뜀)·Enter 선택·Esc 닫기(입력 되돌림),
  `filter`(기본: label 포함 검색), `emptyMessage`, Select 와 같은 폼 props(`label`, `helperText`, `error`, `required`, `size`, `fullWidth`,
  `disabled`, `name` → hidden input). 목록은 Radix Popover 로 portal 에 띄우며 테마·브랜드 오버라이드를 따른다.
- b17ebf8: Slider 컴포넌트 추가 — Radix Slider 기반. 값은 배열(`[50]`, 범위는 `[20, 80]`), 제어(`value`/`onValueChange`)·비제어(`defaultValue`),
  `onValueCommit`, `min`/`max`/`step`/`minStepsBetweenThumbs`, `label`(손잡이 이름)·`helperText`(aria-describedby)·`showValue`·`formatValue`
  (aria-valuetext 공용), 범위 손잡이 이름 `thumbLabels`(기본 "최소"/"최대"), `size`(sm/md), `disabled`.
  막대·손잡이는 primary text 색이라 라이트·다크 모두 트랙과 3:1 이상 구분된다. `@radix-ui/react-slider` 의존성이 추가됐다.
- 240c926: Table 컴포넌트 추가 — 네이티브 `<table>` 기반 `Table`/`TableHeader`/`TableBody`/`TableFooter`/`TableRow`/`TableHead`/`TableCell`.
  `size`(sm/md), `striped`, `stickyHeader`, `caption`(표·스크롤 영역의 이름) 또는 `aria-label`, 셀 `align`, 행 `selected`,
  머리 셀 정렬(`sortDirection` + `onSort` → 정렬 버튼과 `aria-sort`). 머리 셀 `scope` 는 위치에 따라 자동(col/row).
  넘치는 표는 바깥 영역이 스크롤되고 키보드로 스크롤할 수 있도록 포커스를 받는다.

## 0.9.0

### Minor Changes

- 368b6d5: Alert 컴포넌트 추가 — 페이지 안 안내 문구(callout). `variant`(soft/outline/solid) × `color`(primary/neutral/success/warning/danger),
  `title`, color 별 기본 아이콘(`icon` 으로 교체, `false` 로 숨김), `action`, `onClose`(닫기 버튼, `closeLabel`).
  기본으로 role 이 없고, 동적으로 나타나는 메시지는 `role="alert"`/`"status"` 를 넘긴다.
- e63b3b1: Drawer 컴포넌트 추가 — 화면 가장자리에서 밀려 나오는 패널(시트). Modal 과 같은 API(`open`/`defaultOpen`/`onOpenChange`, `trigger`,
  `title`, `description`, `footer`, `hideCloseButton`, `closeOnOverlayClick`) + `side`(right/left/top/bottom), `size`(sm/md/lg),
  `DrawerClose`. Radix Dialog 기반(포커스 가두기·Esc·포커스 복귀), portal 에 테마·브랜드 오버라이드 적용, reducedMotion 시 애니메이션 끔.
- 368b6d5: IconButton 컴포넌트 추가 — 아이콘만 있는 정사각형 버튼. Button 과 같은 `variant`·`color`·`size`·`loading`·`disabled` 를 받고
  기본은 ghost·neutral. `aria-label` 은 타입에서 필수이고, 아이콘 크기는 size 에 맞춰 자동 조절된다(sm 16 · md 20 · lg 24px).
- e63b3b1: Link·Breadcrumb 컴포넌트 추가.
  
  - Link — `color`(primary/neutral/inherit), `underline`(always 기본 — 색만으로 구분되지 않게 / hover), `external`(새 창 + `rel` +
    아이콘 + 스크린리더용 "(새 창)", `externalLabel`). 라우터 링크는 클라이언트 컴포넌트에서 `as={NextLink}`,
    서버 컴포넌트에서 `asChild`(`<Link asChild><NextLink href="/">홈</NextLink></Link>`).
  - Breadcrumb — `items`(`{ label, href? }[]`), `nav` > `ol` 구조, 마지막 항목은 링크가 아닌 `aria-current="page"`, 장식용 구분 기호
    (`separator` 로 변경), `linkAs` 로 라우터 링크, `aria-label`(기본 "이동 경로").
  
  `@radix-ui/react-slot` 의존성이 추가됐다.
- e63b3b1: Progress 컴포넌트 추가 — `role="progressbar"` 진행 막대. `value`/`max`(범위 밖 값은 보정), 생략하면 진행률을 모르는 상태(움직이는 막대,
  동작 줄이기 설정에서는 정지), `label`(이름) 또는 `aria-label`, `showValue`·`formatValue`(화면 표시와 aria-valuetext 에 함께 사용),
  `size`(sm/md/lg), `color`. 막대는 intent 의 text 색을 써서 라이트·다크 모두 트랙과 3:1 이상 구분된다.
- 02111c5: `warning` 의미 색 추가 — tokens 에 `palette.amber` 와 `lightColors`/`darkColors` 의 `warning` 그룹(라이트·다크 모두 대비 4.5:1 이상)을,
  react 에 `--bestow-color-warning-*` CSS 변수와 Badge `color="warning"`, Typography `color="warning"`, Toast `variant: 'warning'`,
  `createIntentColors('warning', hex)` 를 추가했다. 노란색이라 solid 위 글자는 어두운 색(gray900)이다.
  
  다크 모드 solid hover 대비 수정 — 다크의 primary·danger·success `solidHover` 가 흰 글자와 대비 4.5:1 미만(3.3~4.38)이라
  한 단계 어두운 색으로 바꿨다. `createIntentColors` 도 hover 색이 글자 대비를 해치면 반대 방향(어둡게/밝게)으로 만들도록 고쳤다.

### Patch Changes

- 02111c5: 다크 모드 그림자 — 그림자 토큰을 모드별로 나눴다. tokens 에 `darkShadow`(`shadow` 와 같은 키)를 추가하고, react 테마는 다크 모드에서
  이 값을 쓴다. 어두운 배경에서도 보이도록 더 진하게 하고, 떠 있는 면(md·lg)에는 가장자리를 구분하는 옅은 밝은 테두리(ring)를 넣었다.
  CSS 변수 이름(`--bestow-shadow-*`)은 그대로다. 이에 맞춰 Card `elevated` 는 보완용 테두리를 빼고 그림자만 쓴다.
- e63b3b1: tree-shaking 개선 — vanilla-extract recipe 가 만드는 스타일 함수 호출(createRuntimeFn)에 `/* @__PURE__ */` 를 붙이도록 빌드를 고쳤다.
  이전에는 컴포넌트 하나만 import 해도 모든 컴포넌트의 recipe 가 번들에 남았다. 예: `Button` 하나 2.6 kB → 1.5 kB (minified + brotli).
- Updated dependencies [02111c5]
- Updated dependencies [02111c5]
  - @bestow-ui/tokens@0.9.0

## 0.8.3

### Patch Changes

- b511f80: npm 패키지 페이지 정리 — 각 패키지에 README(영어 + 한국어)와 LICENSE 파일을 넣고, `keywords`·`author`·`bugs`·설명을 보강했다.
  코드 변경은 없다.
- Updated dependencies [b511f80]
  - @bestow-ui/tokens@0.8.3
  - @bestow-ui/icons@0.1.1

## 0.8.2

### Patch Changes

- 913b204: Accordion — `type="multiple"` 에 `collapsible` 이 함께 넘어와도(예: single ↔ multiple 을 바꾸며 props 를 펼쳐 넘길 때)
  DOM 속성으로 새지 않도록 했다. 이전에는 React 의 "non-boolean attribute `collapsible`" 콘솔 경고가 났다.

## 0.8.1

### Patch Changes

- 159c13e: 접근성 대비 수정 — 라이트 테마 `fg.subtle`(= `palette.gray[600]`)을 `#868e96` → `#666e76` 으로 바꿔 흰색·gray50·gray100 배경에서 4.5:1 이상을 맞춘다
  (helperText, placeholder, caption 등). RadioGroup 의 비활성 옵션은 컨트롤과 레이블만 흐리게 하고 설명 텍스트는 그대로 읽히게 한다.
- 159c13e: tree-shaking 개선 — 컴포넌트 정의(`forwardRef`/`createContext`)에 `/* @__PURE__ */` 를 붙여, 쓰지 않는 컴포넌트와 그 Radix 의존성이
  사용자 번들에서 빠지도록 했다. 예: `Button` 하나만 import 할 때 40 kB → 2.4 kB (minified + brotli).
- Updated dependencies [159c13e]
  - @bestow-ui/tokens@0.8.1

## 0.8.0

### Minor Changes

- f1d315a: Accordion 컴포넌트 추가 (`@radix-ui/react-accordion`) — `Accordion`(`type` single/multiple, `collapsible`), `AccordionItem`(`title`, `headingLevel`, `disabled`).
  펼침/접힘 높이 애니메이션은 움직임 줄이기 설정에서 끈다.
- f1d315a: DropdownMenu 컴포넌트 추가 (`@radix-ui/react-dropdown-menu`) — `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`(`side`/`align`),
  `DropdownMenuItem`(`icon`, `shortcut`, `color="danger"`, `disabled`), `DropdownMenuLabel`, `DropdownMenuGroup`, `DropdownMenuSeparator`.
- f1d315a: Pagination 컴포넌트 추가 — `totalPages`, `page`/`defaultPage`/`onPageChange`, `siblingCount`, `boundaryCount`, `size`(sm/md), `getItemLabel`(다국어).
  `nav` + 목록 구조, 현재 페이지 `aria-current="page"`, 생략 부호(…)는 스크린리더에서 숨김. 현재 페이지가 바뀌어도 버튼 수가 일정하다.
- f1d315a: Popover 컴포넌트 추가 (`@radix-ui/react-popover`) — `content`, `title`(dialog 이름)/`aria-label`, `showClose`, `showArrow`, Tooltip 과 같은 `side`/`align`,
  `open`/`defaultOpen`/`onOpenChange`, `modal`. 내용 안에서 닫는 요소용 `PopoverClose`.
- f1d315a: Tabs 컴포넌트 추가 (`@radix-ui/react-tabs`) — `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`. `variant`(line/soft), `size`(sm/md), `activationMode`(automatic/manual).

## 0.7.0

### Minor Changes

- 33f9dba: Avatar 컴포넌트 추가 (`@radix-ui/react-avatar`) — `src`, `alt`/`name`(접근 가능한 이름), `size`(sm/md/lg), `shape`(circle/square).
  이미지가 없거나 실패하면 이름 이니셜 → 사용자 아이콘 순으로 대체하고, `fallback` 으로 직접 지정할 수 있다.
- 33f9dba: Divider 컴포넌트 추가 — `orientation`(horizontal/vertical, `role="separator"`), `decorative`, 가운데 텍스트(`children`).
- 33f9dba: Skeleton 컴포넌트 추가 — `variant`(text/rect/circle), `width`/`height`(숫자는 px), `lines`(text 여러 줄). shimmer 애니메이션은 움직임 줄이기 설정에서 멈춘다.

## 0.6.0

### Minor Changes

- e9e628d: Badge 컴포넌트 추가 — `variant`(solid/soft/outline) × `color`(primary/neutral/danger/success), `size`(sm/md/lg), `startIcon`.
- e9e628d: Card 컴포넌트 추가 — `variant`(outline/elevated/soft), `padding`(none/sm/md/lg), `as`. 영역 구분용 `CardHeader`, `CardBody`, `CardFooter`.

## 0.5.0

### Minor Changes

- c17083c: Spinner 컴포넌트와 Button `loading` prop 추가
  
  - `Spinner`: `size`(sm/md/lg), `color`(current/primary/neutral/danger), `label`(스크린리더용, 빈 문자열이면 장식용). 움직임 줄이기 설정에서는 느리게 회전한다.
  - `Button` `loading`: 스피너 표시 + `aria-busy`, 클릭과 폼 제출을 막는다. `disabled` 와 달리 포커스를 유지한다.

## 0.4.0

### Minor Changes

- 78d6803: 폼 컴포넌트 추가: Switch, RadioGroup, Textarea
  
  - `Switch`: Checkbox 와 같은 사용법(`label`, `size`, `checked`/`onCheckedChange`, `disabled`). Radix Switch 기반.
  - `RadioGroup`: `options` 배열(`label`, `description`, `disabled`), `orientation`(vertical/horizontal), 그룹 `label`/`helperText`/`error`. 보조 설명은 스크린리더에 설명(aria-describedby)으로 읽혀요.
  - `Textarea`: TextField 와 같은 `label`/`helperText`/`error`, `size`, `resize`, 내용에 맞춰 늘어나는 `autoResize`, 글자 수 `showCount`(`maxLength` 와 함께 "12/200").

## 0.3.1

### Patch Changes

- 800ec75: - `createIntentColors('primary', …)` 가 포커스 링 색(`border.focus`)도 브랜드 색으로 맞춰요. 이전에는 브랜드 테마에서도 포커스 링이 기본 파랑으로 남았어요.
  - `Select` 에 `value` 를 넘기면 `undefined` 여도 제어 모드로 동작해요. `useState<string>()` 처럼 초기값이 없을 때 나던 "uncontrolled → controlled" 경고가 없어지고, `undefined` 는 placeholder 로 표시돼요.

## 0.3.0

### Minor Changes

- 2f274f5: 브랜드 테마 커스터마이징
  
  - `createTheme(...)` 과 `<ThemeProvider overrides={brand}>`: 라이트/다크 모드와 별개로 색·radius·글꼴 등을 바꿀 수 있어요. 모드별(`light`/`dark`)·공통(`common`) 값을 지원해요.
  - `createIntentColors(intent, hex)`: 대표색 하나로 라이트·다크 색 세트를 만들어요 (글자 대비 4.5:1 보장).
  - CSS 변수 이름을 `--bestow-*` 로 고정했어요 (예: `--bestow-color-primary-solid`). CSS 로 직접 덮어쓸 수 있어요.
  - 중첩한 ThemeProvider 는 `theme` 을 생략하면 바깥 모드를, `overrides` 는 바깥 값을 이어받아요.
  - `usePortalProps()` 추가 (portal 요소에 테마·브랜드 적용). `usePortalClassName()` 은 deprecated.

## 0.2.1

### Patch Changes

- 8062c7c: `@bestow-ui/icons` 패키지 추가: SVG 아이콘 57종을 React 컴포넌트로 제공 (기본 세트는 Lucide, ISC)
  
  - react: Modal, Select, Toast 의 내부 아이콘을 `@bestow-ui/icons` 로 교체
- Updated dependencies [8062c7c]
  - @bestow-ui/icons@0.1.0

## 0.2.0

### Minor Changes

- 77dc33e: 복합 컴포넌트 추가: Modal, Select, Tooltip, Toast (Radix UI 기반)
  
  - portal 로 렌더링되는 요소에도 현재 테마(다크 모드 포함)가 적용되도록 `usePortalClassName` 추가
  - tokens: `zIndex`, `bg.overlay` 색상 추가

### Patch Changes

- Updated dependencies [77dc33e]
  - @bestow-ui/tokens@0.2.0

## 0.1.0

### Minor Changes

- 6c0806b: 첫 릴리스: 디자인 토큰, ThemeProvider(라이트/다크), Button, Typography, Stack, Input, TextField, Checkbox

### Patch Changes

- Updated dependencies [6c0806b]
  - @bestow-ui/tokens@0.1.0
