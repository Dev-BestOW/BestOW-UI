import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test as base, type Page } from '@playwright/test';
import { siteOrigin } from '../app/links';

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

/**
 * playground E2E(apps/playground/e2e/fixtures.ts)와 같은 규칙:
 * 콘솔 경고·오류와 페이지 오류(hydration 불일치 포함)가 하나도 없어야 통과하고, page.goto 뒤에 hydration 을 기다린다.
 * 옛 주소 넘겨주기처럼 Storybook(/storybook/ — 이 앱 밖)으로 끝나는 이동은 hydration 을 기다리지 않는다.
 * WebKit 은 넘겨주기 스크립트가 돌기 전에 goto 가 끝나 주소가 아직 루트다 — 그래서 "hydration" 과 "/storybook/ 도착" 중 먼저 오는 것을 기다린다.
 */
const STORYBOOK = /\/storybook\//;

/**
 * 브라우저가 우리 코드와 상관없이 남기는 경고. 넘겨주기 테스트(Firefox)에서만 나왔다.
 * - bounce tracker: 사용자 조작 없이 곧바로 다른 주소로 넘기는 페이지에 Firefox 가 붙이는 개인정보 보호 안내
 * - Loading failed for the <script>: 넘겨주는 순간 아직 받던 루트 페이지의 스크립트가 끊김(/storybook/ 에 도착했을 때만 무시)
 */
function isBrowserNoise(text: string, finalUrl: string) {
  if (text.includes('has been classified as a bounce tracker')) return true;
  return text.includes('Loading failed for the <script>') && STORYBOOK.test(new URL(finalUrl).pathname);
}

/**
 * 쪽마다 적는 파비콘(운영 절대 주소, layout.tsx). 브라우저가 페이지 밖에서 받는 것이라 아래 바깥 요청 감시에서 뺀다 —
 * 인터넷에 나가지 않게 Firefox 는 파비콘 불러오기를 끄고 Chromium 은 이 주소를 찾지 못하게 했다(playwright.config.ts —
 * 그 실패 콘솔 메시지는 problems 에서 뺀다). WebKit 은 파비콘을 받지 않는다.
 */
const SITE_FAVICON = `${siteOrigin}/icon-96.png`;

export const test = base.extend<{ problems: string[] }>({
  page: async ({ page, baseURL }, provide) => {
    // E2E 는 인터넷에 기대지 않는다 — 바깥 주소로 가는 요청을 모아 테스트를 실패시킨다(파비콘은 위 SITE_FAVICON).
    // page.route 로 막지 않고 지켜보기만 한다 — route 를 켜면 브라우저 HTTP 캐시가 꺼져, 쪽을 30여 개 여는 테스트가 병렬 실행에서 30초를 넘겼다
    const local = new URL(baseURL ?? 'http://localhost').origin;
    const external: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (/^https?:$/.test(url.protocol) && url.origin !== local && url.href !== SITE_FAVICON) external.push(url.href);
    });
    const goto = page.goto.bind(page);
    page.goto = async (...args) => {
      const response = await goto(...args);
      if (STORYBOOK.test(new URL(page.url()).pathname)) return response;
      const hydrated = page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
      const redirected = page.waitForURL((url) => STORYBOOK.test(url.pathname));
      // 진 쪽은 페이지가 닫힐 때 거부된다 — 처리되지 않은 거부로 테스트가 깨지지 않게
      hydrated.catch(() => {});
      redirected.catch(() => {});
      await Promise.race([hydrated, redirected]);
      return response;
    };
    await provide(page);
    expect(external, '바깥 주소에 요청하지 않아야 한다').toEqual([]);
  },
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() !== 'error' && message.type() !== 'warning') return;
        // Chromium 은 일부러 못 찾게 한 파비콘(SITE_FAVICON)의 실패를 콘솔에 남긴다 — 그 주소의 실패만 뺀다
        if (message.text().startsWith('Failed to load resource') && message.location().url === SITE_FAVICON) return;
        problems.push(`${message.type()}: ${message.text()}`);
      });
      page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
      await use(problems);
      const finalUrl = page.url();
      expect(
        problems.filter((text) => !isBrowserNoise(text, finalUrl)),
        '콘솔 경고·오류가 없어야 한다',
      ).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** WCAG 2.2 A·AA 규칙으로 axe 를 돌려 위반 목록(규칙 id + 대상)을 돌려준다 */
export async function axeViolations(page: Page): Promise<string[]> {
  // 색 전환(Link·Button 의 transition)이 도는 중에 재면 라이트·다크 중간색으로 대비가 모자라게 나온다 —
  // 다크 모드 토글 직후 CI WebKit 에서 color-contrast 로 실패했다. 끝나는 애니메이션만 기다린다(무한 반복 제외)
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity)
        .map((animation) => animation.finished.catch(() => {})),
    ),
  );
  await page.addScriptTag({ content: axeSource });
  return page.evaluate(async () => {
    const result = await (
      window as unknown as {
        axe: {
          run: (
            context: Document,
            options: object,
          ) => Promise<{ violations: { id: string; nodes: { target: string[] }[] }[] }>;
        };
      }
    ).axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
  });
}

/** 쪽의 JSON-LD(구조화 데이터)를 모두 읽는다 — script 하나에 객체 하나 */
export async function jsonLd(page: Page): Promise<Record<string, unknown>[]> {
  const texts = await page.locator('script[type="application/ld+json"]').allTextContents();
  return texts.map((text) => JSON.parse(text) as Record<string, unknown>);
}

/**
 * 머리의 보이는 날짜(게시·마지막 수정)가 JSON-LD datePublished·dateModified 와 같은지 — 구글 "Influence your byline dates":
 * 보이는 날짜와 구조화 데이터를 맞춘다. 두 날짜가 같으면 게시일만 보인다.
 */
export async function expectVisibleDates(page: Page, article: Record<string, unknown>) {
  const day = (value: unknown) => String(value).slice(0, 10);
  const published = day(article.datePublished);
  const modified = day(article.dateModified);
  const times = page.locator('header time');
  await expect(times).toHaveCount(published === modified ? 1 : 2);
  await expect(times.first()).toHaveAttribute('datetime', published);
  if (published !== modified) await expect(times.nth(1)).toHaveAttribute('datetime', modified);
  const [year, month, date] = modified.split('-').map(Number);
  await expect(page.locator('header .doc-dates')).toContainText(`${year}년 ${month}월 ${date}일`);
}
