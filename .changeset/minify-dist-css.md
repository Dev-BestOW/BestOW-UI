---
'@bestow-ui/react': patch
---

`@bestow-ui/react/styles.css`(dist/index.css)를 압축해서 배포해요. 원본 122 → 103 kB, brotli 11.85 → 10.86 kB예요. 규칙·클래스·`@layer bestow` 는 그대로이고, 소스맵도 계속 원본 `.css.ts` 를 가리켜요. Next.js·Vite 처럼 빌드 때 CSS 를 다시 압축하는 환경에서는 결과 번들이 거의 같고, CDN 등으로 CSS 를 바로 불러오는 경우에 작아져요.
