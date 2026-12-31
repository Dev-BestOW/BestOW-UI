# examples — 밖에서 받아 쓰는 예제

> 루트 [`CLAUDE.md`](../CLAUDE.md) 의 작업 규칙·검증·배포가 함께 적용된다. 여기에는 이 폴더에서만 필요한 것을 둔다.

- `next-starter/` — `create-next-app --example` 로 받는 Next.js 템플릿(26번): 3단계 가입·로그인·내 정보, react-hook-form + zod.
  lib/schemas.ts 를 클라이언트·서버 액션이 함께 씀, 저장소·세션·인증번호는 예제용(⚠️ 주석). npm 배포본만. CI 밖 — 바꾸면 build + 브라우저로 흐름 확인.
- `shadcn-starter/` — StackBlitz 예제(Vite + Tailwind v4 + shadcn/ui Button·Card 를 줄여 옮김) 위에 한국 키트 입력만 얹음. vite-starter 와 같은 규칙(npm 배포본만).
  src/bestow-theme.ts 가 shadcn 변수 → ThemeProvider overrides. 설명은 Storybook Guides/ShadcnKoreanKit.mdx(25번).
- `vite-starter/` — StackBlitz 로 바로 여는 예제(Vite + React). 워크스페이스 밖 — npm 에 배포된 @bestow-ui/react 를 설치한다
  (아직 배포 안 된 API 를 쓰면 안 됨). README 의 "StackBlitz 에서 바로 써 보기" 링크가 여기를 연다.
