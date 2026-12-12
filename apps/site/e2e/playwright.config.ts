import { defineConfig, devices } from '@playwright/test';
import { siteOrigin } from '../app/links';

// 소개 사이트 E2E: 정적 export 결과(out)를 Pages 와 같은 주소 구조(루트 /, /storybook/)로 띄워
// 콘솔·hydration 오류, axe(라이트·다크), 데모 입력, 옛 Storybook 주소 넘겨주기를 확인한다.
// 먼저 `pnpm build && pnpm build-site` 가 필요하다. playground E2E(3107)·사용자 dev 서버(3000)와 겹치지 않게 3108.
const PORT = 3108;
const browsers = (process.env.E2E_BROWSERS ?? 'chromium').split(',').map((name) => name.trim());
const desktop = { chromium: 'Desktop Chrome', webkit: 'Desktop Safari', firefox: 'Desktop Firefox' } as const;

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: browsers.map((browser) => ({
    name: browser,
    use: {
      ...devices[desktop[browser as keyof typeof desktop]],
      viewport: { width: 1280, height: 900 },
      // Chromium 은 로컬에서 시스템 Chrome, CI 는 Playwright Docker 이미지에 든 Chromium
      channel: browser === 'chromium' && !process.env.CI ? (process.env.PLAYWRIGHT_CHANNEL ?? 'chrome') : undefined,
      // 파비콘(운영 절대 주소 — fixtures.ts SITE_FAVICON)을 인터넷에서 받지 않는다. 받다가 CI Firefox 가 OpaqueResponseBlocking 경고로
      // 콘솔 검사에 두 번 실패했다(2026-12). Firefox 는 불러오기를 끄고, Chromium 은 그 주소를 찾지 못하게 한다(그 실패 콘솔 메시지는 fixtures 가 뺀다)
      ...(browser === 'firefox' && { launchOptions: { firefoxUserPrefs: { 'browser.chrome.site_icons': false } } }),
      ...(browser === 'chromium' && {
        launchOptions: { args: [`--host-resolver-rules=MAP ${new URL(siteOrigin).hostname} ~NOTFOUND`] },
      }),
    },
  })),
  webServer: {
    command: `node e2e/serve.mjs ${PORT}`,
    cwd: '..',
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
  },
});
