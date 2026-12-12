import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test as base, type Locator, type Page } from '@playwright/test';

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

// 일부러 실패시키는 리소스 (Avatar 의 이미지 실패 → 이니셜 대체 예시)
const EXPECTED_FAILURES = [/no-such-image\.png/];
// 브라우저의 성능 안내라 기능 문제가 아닌 경고 — Firefox 는 스크롤에 맞춰 위치를 바꾸는 팝업(Radix·floating-ui)에 이 안내를 남긴다
const BROWSER_ADVISORIES = [/scroll-linked positioning effect/];

/**
 * 모든 테스트에서 콘솔 경고·오류와 페이지 오류(hydration 불일치 포함)를 모아, 테스트가 끝날 때 하나도 없어야 통과한다.
 * React 19 운영 빌드는 hydration 불일치를 콘솔 오류나 reportError(pageerror)로 알린다.
 */
export const test = base.extend<{ problems: string[] }>({
  /**
   * page.goto 는 load 이벤트에서 끝나지만 hydration 은 그 뒤일 수 있다 — 그 사이의 클릭·입력은 React 핸들러가 없어 사라진다
   * (CI WebKit 에서 첫 조작이 무시되는 불안정 실패). playground Providers 가 hydration 뒤에 남기는 html[data-hydrated] 를 기다린다.
   */
  // 콜백 이름이 use 면 react-hooks 규칙이 hook 으로 오인한다 (problems 처럼 배열 안의 익명 함수는 괜찮음)
  page: async ({ page, baseURL }, provide) => {
    // E2E 는 인터넷에 기대지 않는다(소개 사이트 E2E 가 운영 파비콘을 받다가 CI Firefox 에서 실패했다, 2026-12) —
    // 바깥 주소로 가는 요청을 모아 테스트를 실패시킨다. 방문 통계 스크립트는 배포 빌드에만 들어가 여기에 없다.
    // page.route 로 막지 않고 지켜보기만 한다 — route 를 켜면 브라우저 HTTP 캐시가 꺼져 쪽을 여럿 여는 테스트가 느려졌다
    const local = new URL(baseURL ?? 'http://localhost').origin;
    const external: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (/^https?:$/.test(url.protocol) && url.origin !== local) external.push(url.href);
    });
    const goto = page.goto.bind(page);
    page.goto = async (...args) => {
      const response = await goto(...args);
      await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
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
        const url = message.location().url;
        if (message.text().startsWith('Failed to load resource') && EXPECTED_FAILURES.some((re) => re.test(url)))
          return;
        if (BROWSER_ADVISORIES.some((re) => re.test(message.text()))) return;
        problems.push(`${message.type()}: ${message.text()}`);
      });
      page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
      await use(problems);
      expect(problems, '콘솔 경고·오류가 없어야 한다').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** WCAG 2.2 A·AA 규칙으로 axe 를 돌려 위반 목록(규칙 id + 첫 대상)을 돌려준다 */
export async function axeViolations(page: Page): Promise<string[]> {
  // 테마를 바꾼 직후에는 색 전환(transition 120ms)이 도는 중이라 중간색으로 대비가 모자라게 나온다 —
  // 소개 사이트 E2E 가 CI WebKit 에서 이렇게 실패했다. 끝나는 애니메이션만 기다린다(무한 반복 제외)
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

/** 헤더의 토글로 다크 모드·보라 브랜드 테마로 바꾼다 */
export async function useDarkBrand(page: Page) {
  await page.getByRole('button', { name: '다크 모드로 전환' }).click();
  await page.getByRole('button', { name: '브랜드: 기본' }).click();
  await expect(page.getByRole('button', { name: '라이트 모드로 전환' })).toBeVisible();
}

/** 요소(또는 배경이 있는 가장 가까운 조상)의 배경색 [r, g, b] */
export async function backgroundOf(locator: Locator): Promise<number[]> {
  return locator.evaluate((element) => {
    for (let node: Element | null = element; node; node = node.parentElement) {
      const color = getComputedStyle(node).backgroundColor;
      const [r, g, b, a = 1] = color.match(/[\d.]+/g)!.map(Number);
      if (a > 0) return [r!, g!, b!];
    }
    return [255, 255, 255];
  });
}

/** WCAG 상대 휘도 */
export function luminance([r, g, b]: number[]): number {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r!) + 0.7152 * channel(g!) + 0.0722 * channel(b!);
}

export function contrast(a: number[], b: number[]): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
}
