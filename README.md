# BestOW UI

[![npm](https://img.shields.io/npm/v/@bestow-ui/react)](https://www.npmjs.com/package/@bestow-ui/react)
[![CI](https://github.com/Dev-BestOW/BestOW-UI/actions/workflows/ci.yml/badge.svg)](https://github.com/Dev-BestOW/BestOW-UI/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@bestow-ui/react)](LICENSE)

**한국 서비스를 만들 때 바로 쓰는, 접근성이 검증된 React 디자인 시스템.**

> A React design system for Korean services, with accessibility verified in CI. Docs are in Korean.

대표색 하나로 내 브랜드 테마를 만들고, 약관 동의부터 인증번호·주소·날짜 입력까지 한국 서비스에 늘 필요한 부품을 기본으로 써요.

![BestOW UI 회원가입 화면 — 왼쪽은 라이트 기본 테마, 오른쪽은 다크 모드에 브랜드색(#7c3aed)을 입힌 같은 화면](docs/images/hero.png)

⚡ **[StackBlitz 에서 바로 써 보기](https://stackblitz.com/github/Dev-BestOW/BestOW-UI/tree/main/examples/vite-starter?file=src%2FApp.tsx)** (설치 없이 브라우저에서) ·
🏠 **[홈페이지](https://bestow-ui.com/)** (직접 입력해 보는 데모) · 📖 **[Storybook 문서](https://bestow-ui.com/storybook/)** · **[Next.js 예제 앱](https://bestow-ui.com/playground/)** (위 화면은 예제 앱의 [회원가입](https://bestow-ui.com/playground/signup/)) ·
[테마 빌더](https://bestow-ui.com/storybook/?path=/story/foundations-theme-builder--builder) · [KWCAG 2.2 대응](https://bestow-ui.com/storybook/?path=/docs/accessibility-kwcag-2-2-%EB%8C%80%EC%9D%91--docs) ·
AI 코딩 도구용 [llms.txt](https://bestow-ui.com/llms.txt)

## 특징

- 🇰🇷 **한국 서비스 키트** — 약관 동의(전체 동의), 인증번호(문자 자동 채우기·남은 시간), 전화번호·사업자등록번호(검증 공식)·금액(“12만 5,000원” 읽기),
  주소(카카오 우편번호), 날짜(일요일 시작·공휴일 표시)·기간(빠른 선택). → [한국 입력 컴포넌트 문서](https://bestow-ui.com/components/)(직접 입력해 보기·코드·키보드·스크린리더 동작)
- ♿ **검사로 증명하는 접근성** — 모든 스토리를 실제 브라우저(Chromium·WebKit·Firefox)에서 라이트·다크 두 테마로 axe 검사해요(CI).
  입력 칸·체크 컨트롤 테두리도 배경과 3:1 이상이에요. 고대비 모드·320px 리플로·기본 글꼴 2배도 확인하고, KWCAG 2.2 33개 항목별 대응 근거와 검사가 실제로 찾아 고친 문제를 기록했어요.
  주요 컴포넌트는 스크린리더(VoiceOver·NVDA)로 직접 들어 보고 [점검 기록](docs/SCREEN-READER-CHECKLIST.md)을 남겼어요.
- 🎨 **대표색 하나로 끝나는 테마** — 브랜드 색을 넣어도 글자 대비 4.5:1(hover 포함)·포커스 링 3:1 을 라이트·다크 모두 자동으로 지켜요.
- ⚡ **가볍고 서버 컴포넌트 친화적** — 런타임 CSS 0(vanilla-extract), Next.js App Router 지원, 쓰는 컴포넌트만 번들에 들어가요
  (Button 하나 약 1.7 kB, NativeSelect 로 만든 입력 폼 7종 약 4 kB, 모든 컴포넌트 CSS 를 합쳐도 약 11 kB — minify + brotli).
  스타일은 CSS 레이어(`@layer bestow`) 안에 있어 `className`·Tailwind 로 덮어쓰기 쉬워요.
- 🌐 **한국어 기본, 다국어 가능** — 기본 문구는 한국어, `LocaleProvider` 로 영어 등으로 한 번에 바꿔요. 한글은 단어 단위로 줄바꿈.

## 다른 선택지와 비교

| | BestOW UI | [Vapor UI](https://vapor-ui.goorm.io/docs/getting-started/principles) | [SEED](https://seed-design.io) | [HANUI](https://github.com/hanui-io/hanui-io) | [shadcn/ui](https://ui.shadcn.com/docs) | [MUI](https://mui.com/material-ui/) |
|---|---|---|---|---|---|---|
| 누구를 위해 | **민간 서비스 — 대표색 하나로 내 브랜드** | 구름 서비스의 디자인 시스템 | 당근 제품의 디자인 시스템 | 공공 웹사이트 (정부 디자인 시스템 KRDS) | 범용 | 범용 (Material Design) |
| 쓰는 방식 | npm 패키지 | npm 패키지 | npm 패키지, 일부는 코드 복사(CLI) | 코드 복사(CLI) 또는 npm (0.x) | 코드 복사 | npm 패키지 |
| 기반·스타일 | Radix + vanilla-extract, CSS 파일 하나 | Base UI + vanilla-extract | 자체 헤드리스 + CSS 패키지 | Radix + Tailwind | Tailwind + Base UI(기본), Radix, React Aria 중 선택 | Emotion (기본) |
| 한국 서비스 입력 (약관 동의·인증번호·전화·사업자번호·주민번호·카드·금액·주소) | **기본 제공** | — | 주민등록번호·카드번호 (코드 복사) | — | 인증번호 (Input OTP), 나머지는 직접 구현 | 직접 구현 |
| 기본 문구 | **한국어** (`en` 묶음 포함) | — | 한국어 기본, 영어 제공 (Date Picker 에서 확인) | — | 복사한 코드에서 직접 수정 | 영어, `koKR` 로캘 제공 |
| 접근성 근거 | **KWCAG 2.2 33개 항목별 대응 문서** + 모든 스토리 axe CI(3개 브라우저·라이트·다크) + 스크린리더 점검 기록 | WCAG 2.2 AA 준수 (원칙 문서) | 컴포넌트별 안내, 따르는 기준은 찾지 못함 | KWCAG 2.2 / WCAG 2.1 AA (README) | 접근 가능한 컴포넌트라고 소개, 따르는 기준은 찾지 못함 | WCAG 2.2 A·AA 대응 보고서 (초안·일부 컴포넌트·자체 평가) |
| 브랜드색을 넣었을 때 대비 | 4.5:1 자동 보장·테스트 | 대비를 맞춘 팔레트 생성(Color Generator) | — | — | 직접 확인 | 글자색 자동 선택 (기본 3:1, `contrastThreshold` 로 4.5:1) |

> 2026-12-31 각 공식 문서·README·npm 정보 기준(— 는 찾지 못함). 칸마다 근거 링크를 단 표는 [라이브러리 비교 쪽](https://bestow-ui.com/compare/)에 있어요. 다른 라이브러리도 각자 접근성에 힘쓰고 있어요 — 이 표는 "한국 민간 서비스를 만들 때" 기준의 차이예요.
> 공공 웹사이트라 KRDS 를 따라야 하면 HANUI, 구름처럼 큰 조직의 디자인 시스템이 필요하면 Vapor UI 도 살펴보세요.
> 틀린 내용이 있으면 [이슈](https://github.com/Dev-BestOW/BestOW-UI/issues)로 알려 주세요.

## 시작하기

```bash
npm install @bestow-ui/react
# pnpm add @bestow-ui/react / yarn add @bestow-ui/react
```

React 18 이상이 필요해요. 아이콘(`@bestow-ui/icons`)과 토큰(`@bestow-ui/tokens`)은 함께 설치돼요.

### Next.js 에서 5분 만에 시작하기 (App Router)

가입·본인 확인·정산 정보·로그인이 완성된 템플릿으로 시작하려면(react-hook-form + zod, [설명](examples/next-starter)):

```bash
npx create-next-app@latest my-app --example "https://github.com/Dev-BestOW/BestOW-UI/tree/main/examples/next-starter"
```

직접 붙이려면 아래 세 단계예요.

**1. Provider 를 `'use client'` 파일로 만들어요.**

```tsx
// app/providers.tsx
'use client';

import { ThemeProvider, ToastProvider } from '@bestow-ui/react';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme="light" style={{ minHeight: '100vh' }}>
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
```

`minHeight` 를 주면 테마 배경이 화면 끝까지 채워져요(다크 모드에서 아래쪽이 비지 않아요).

**2. 레이아웃에서 스타일을 한 번 불러오고 감싸요.**

```tsx
// app/layout.tsx
import '@bestow-ui/react/styles.css';
import { Providers } from './providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body style={{ margin: 0 }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

`styles.css` 의 스타일은 CSS 레이어 `bestow` 안에 있어서, 레이어 밖에 쓴 CSS(`className` 등)가 선택자 우선순위와 관계없이 이겨요.
리셋 CSS·Tailwind 와 함께 쓸 때는 Storybook **Guides › Tailwind 와 함께 쓰기** 를 보세요(리셋은 `@layer base` 에).

**`create-next-app`·Vite 기본 템플릿으로 만든 프로젝트라면** 두 가지를 먼저 해요.

- **Tailwind(create-next-app 기본)를 쓰면** `app/globals.css` 맨 위에 한 줄을 넣어요. 없으면 `globals.css` 를 `styles.css` 보다 먼저 불러올 때
  `className="px-8"` 같은 Tailwind 클래스가 컴포넌트에 적용되지 않아요.

  ```css
  @layer theme, base, bestow, components, utilities;
  @import 'tailwindcss';
  ```

- **템플릿이 넣어 둔 전역 스타일을 지워요.** `globals.css` 의 `body` 배경·글자색과 `@media (prefers-color-scheme: dark)` 규칙(OS 가 다크면 페이지만 검게 돼요),
  Vite `src/index.css` 의 `h1`·`#root`(가운데 정렬) 규칙은 레이어 밖에 있어서 컴포넌트를 덮거나 테마와 어긋나요. 남길 리셋은 `@layer base { … }` 로 감싸요.
이미 shadcn/ui 를 쓰고 있다면 한국 입력만 얹을 수 있어요 — **Guides › shadcn·Tailwind 프로젝트에 한국 키트만 쓰기**, [StackBlitz 예제](https://stackblitz.com/github/Dev-BestOW/BestOW-UI/tree/main/examples/shadcn-starter?file=src%2Fbestow-theme.ts).

**3. 컴포넌트를 써요.** 상태가 없는 표시용 컴포넌트(`Card`, `Typography`, `Stack`, `Grid` 등)는 서버 컴포넌트에서 그대로 렌더링돼요.

```tsx
// app/signup/page.tsx — 서버 컴포넌트
import { Card, Stack, Typography } from '@bestow-ui/react';
import { SignupForm } from './SignupForm';

export default function Page() {
  return (
    <Card>
      <Stack gap={4}>
        <Typography variant="h1">회원가입</Typography>
        <SignupForm />
      </Stack>
    </Card>
  );
}
```

```tsx
// app/signup/SignupForm.tsx
'use client';

import { AgreementGroup, Button, PhoneNumberInput, useToast } from '@bestow-ui/react';
import { useState } from 'react';

const agreements = [
  { value: 'terms', label: '서비스 이용약관 동의', required: true },
  { value: 'privacy', label: '개인정보 수집·이용 동의', required: true },
  { value: 'ads', label: '광고성 정보 수신 동의' },
];

export function SignupForm() {
  const [phone, setPhone] = useState(''); // 하이픈 없는 숫자만 ('01012345678')
  const [agreed, setAgreed] = useState<string[]>([]);
  const { toast } = useToast();

  return (
    <>
      <PhoneNumberInput value={phone} onValueChange={setPhone} required />
      <AgreementGroup label="약관 동의" items={agreements} value={agreed} onValueChange={setAgreed} />
      <Button onClick={() => toast({ title: '가입했어요', color: 'success' })}>가입</Button>
    </>
  );
}
```

react-hook-form 과 함께 쓰는 방법, 오류 요약(`ErrorSummary`)은 [화면 패턴](https://bestow-ui.com/storybook/?path=/docs/guides-%ED%99%94%EB%A9%B4-%ED%8C%A8%ED%84%B4--docs) 가이드에 있어요.
Next.js 가 아니어도 같아요 — 앱 진입점에서 `styles.css` 를 불러오고 `ThemeProvider` 로 감싸면 돼요.

### 다크 모드와 브랜드 테마

```tsx
import { ThemeProvider, createTheme, createIntentColors } from '@bestow-ui/react';

const brand = createTheme(
  createIntentColors('primary', '#7c3aed'), // 대표색 하나로 라이트·다크 색 세트 자동 생성 (대비 4.5:1 보장)
  { common: { radius: { md: '6px' } } },
);

<ThemeProvider theme={mode /* 'light' | 'dark' | 'system' */} overrides={brand}>…</ThemeProvider>;
```

- `theme`(light/dark)과 `overrides`(브랜드)는 따로 동작해서, 모드를 바꿔도 브랜드는 유지돼요. Modal·Select·Toast 처럼 portal 로 띄우는 요소도 따라가요.
- `theme="system"` 은 OS 의 라이트·다크 설정을 따라요. 서버 렌더링에서도 CSS 미디어쿼리로 그려 첫 화면이 깜빡이지 않아요
  (사용자가 고른 모드를 쿠키로 저장하는 방법은 Storybook 시작하기 › 다크 모드).
- CSS 변수 이름이 고정돼 있어서 CSS 로만 바꿀 수도 있어요: `:root { --bestow-color-primary-solid: #7c3aed; }`
  전체 목록은 Storybook **Foundations › Theming › CSS 변수**.
- 입력 칸·체크 컨트롤 테두리는 기본으로 배경과 3:1 이상이에요(2.0). 색만 바꾸려면 `color.border.input`·`inputHover`·`control` 토큰을 지정해요.

### 아이콘

```tsx
import { SearchIcon, TrashIcon } from '@bestow-ui/icons';

<SearchIcon />                         // 24px, 장식용(aria-hidden)
<TrashIcon size={16} strokeWidth={1.5} />
<SearchIcon title="검색" />             // 스크린리더가 읽는 아이콘
```

필요한 아이콘만 import 하면 그 아이콘만 번들에 들어가요. 기본 세트는 [Lucide](https://lucide.dev) 기반 148종(상거래·결제·일정·파일·차트 등 서비스 화면에 자주 쓰는 것)이에요. 더 필요하면 `lucide-react` 를 함께 써도 돼요([아이콘 README](packages/icons#더-많은-아이콘이-필요하면)).

## AI 코딩 도구와 함께 쓰기

Claude Code·Cursor·Codex 같은 도구가 컴포넌트를 새로 만들지 않고 BestOW 를 쓰도록 규칙 파일을 넣어 두세요.
한국 입력은 어떤 컴포넌트를 쓰는지, 값은 어떤 형태인지(숫자 문자열·`'YYYY-MM-DD'`), 폼·서버 컴포넌트·테마는 어떻게 쓰는지가 들어 있어요([원본](docs/ai/bestow-ui.md)).

```bash
# Claude Code — 파일을 받고 CLAUDE.md 에서 불러와요
curl -so bestow-ui.md https://bestow-ui.com/ai/bestow-ui.md && echo '@bestow-ui.md' >> CLAUDE.md

# Cursor — 프로젝트 규칙(.tsx·.jsx 파일을 다룰 때 붙어요)
mkdir -p .cursor/rules && curl -so .cursor/rules/bestow-ui.mdc https://bestow-ui.com/ai/bestow-ui.mdc

# Codex 등 AGENTS.md 를 읽는 도구
curl -s https://bestow-ui.com/ai/bestow-ui.md >> AGENTS.md
```

props 까지 모두 담은 한 파일은 [`llms-full.txt`](https://bestow-ui.com/llms-full.txt) 예요(규칙 파일이 모를 때 읽으라고 안내해요).

## 컴포넌트

| 분류 | 컴포넌트 |
|---|---|
| 한국 서비스 키트 | `AgreementGroup`(약관 동의), `VerificationCodeInput`(인증번호), `PhoneNumberInput`, `BusinessNumberInput`, `CorporateNumberInput`(법인등록번호), `CardNumberInput`, `AccountNumberInput`(+ 은행 목록 `KOREAN_BANKS`), `ResidentNumberInput`(주민·외국인등록번호), `AmountInput`, `AddressInput`, `DatePicker`, `DateRangePicker`, `Calendar`, `TimeSlotPicker`(예약 시간 칸) + 서식·마스킹 함수(`formatPhoneNumber`, `isValidBusinessNumber`, `formatKoreanAmount`, `maskName`·`maskPhoneNumber` 등 — React 없이 쓰려면 [`@bestow-ui/korean-utils`](packages/korean-utils)) |
| 폼 | `Input`, `TextField`, `PasswordInput`(보기 버튼), `SearchInput`(지우기·Enter 검색), `FormField`(직접 만든 입력에 레이블·오류 연결), `Textarea`, `Select`, `NativeSelect`, `Combobox`, `MultiCombobox`(여러 개, 칸 안 칩), `NumberInput`, `FileUpload`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Switch`, `Slider` |
| 동작 | `Button`, `IconButton`, `Link` |
| 피드백 | `Alert`, `ErrorSummary`, `Progress`, `ToastProvider` + `useToast`, `Spinner`, `Skeleton`, `Badge`, `Tag` + `TagGroup`(고른 필터·필터 칩), `EmptyState` |
| 오버레이 | `Modal`, `AlertDialog`, `Drawer`, `Popover`, `Tooltip`, `DropdownMenu` |
| 탐색 | `Tabs`, `SegmentedControl`, `Accordion`, `Pagination`, `Breadcrumb`, `SkipLink`, `Stepper` |
| 레이아웃·표시 | `Stack`(구간별 값), `Grid`, `Container`, `Divider`, `Card`, `Typography`, `VisuallyHidden`, `Avatar`, `Table`(+ 선택·빈 상태·로딩), `DescriptionList`, `List`·`ListItem`(설정 행), `BottomCTA`(하단 고정 버튼) |
| 테마·문구 | `ThemeProvider`, `createTheme`, `createIntentColors`, `vars`, `LocaleProvider`, `en` |

모든 컴포넌트는 [Storybook](https://bestow-ui.com/storybook/)에서 직접 조작해 볼 수 있고, 키보드·스크린리더 동작도 컴포넌트마다 정리돼 있어요.
어떤 컴포넌트를 골라야 할지는 [언제 무엇을 쓰나](https://bestow-ui.com/storybook/?path=/docs/guides-%EC%96%B8%EC%A0%9C-%EB%AC%B4%EC%97%87%EC%9D%84-%EC%93%B0%EB%82%98--docs) 가이드를 보세요.

## 패키지

| 패키지 | 설명 |
|---|---|
| [`@bestow-ui/react`](packages/react) | 테마(ThemeProvider)와 React 컴포넌트 |
| [`@bestow-ui/tokens`](packages/tokens) | 색상·간격·타이포그래피 등 디자인 토큰 (원시 값) |
| [`@bestow-ui/icons`](packages/icons) | SVG 아이콘 React 컴포넌트 (기본 세트는 [Lucide](https://lucide.dev), ISC) |
| [`@bestow-ui/korean-utils`](packages/korean-utils) | 전화번호·사업자등록번호·금액(“12만 5,000원”)·한국어 날짜 서식·검증, 초성 검색(`ㄱㅁ` → 국민은행) 함수. **의존성 없음, React 없이도 써요** |

## 지원 범위 · 보안

Chrome·Edge·Firefox·Safari 최근 2개 메이저 버전(모바일 포함), React 18·19, Next.js App Router 를 CI 로 확인해요.
**실서비스(프로덕션)에 써도 돼요** — 세 브라우저 엔진·모바일 E2E, React 18·19 CI, 스크린리더 수동 점검(VoiceOver·NVDA),
실제 화면 파일럿, 지원·보안 정책까지 갖췄어요.
버전 정책(semver·deprecated)과 배포 주기는 [SUPPORT.md](SUPPORT.md), 보안 문제 신고는 [SECURITY.md](SECURITY.md) 를 보세요.

## 참여하기

질문·아이디어는 [Discussions](https://github.com/Dev-BestOW/BestOW-UI/discussions), 버그는 [이슈](https://github.com/Dev-BestOW/BestOW-UI/issues)로 알려 주세요.
처음 기여한다면 [CONTRIBUTING.md 의 "처음 기여하기"](CONTRIBUTING.md#처음-기여하기)와 [`good first issue`](https://github.com/Dev-BestOW/BestOW-UI/labels/good%20first%20issue) 이슈부터 보세요.
개발 환경·컴포넌트 추가 체크리스트·배포 흐름은 [CONTRIBUTING.md](CONTRIBUTING.md), 왜 이렇게 만드는지는 [docs/POSITIONING.md](docs/POSITIONING.md),
앞으로의 계획은 [docs/ROADMAP.md](docs/ROADMAP.md)에 있어요.

## 라이선스

[MIT](LICENSE) © Dev-BestOW. 단, `@bestow-ui/icons` 의 아이콘 그림은 Lucide 기반이라 [ISC](packages/icons/LICENSE) 예요.
