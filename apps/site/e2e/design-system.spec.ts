import { axeViolations, expect, expectVisibleDates, jsonLd, test } from './fixtures';

const PATH = '/design-system/';

test('디자인 시스템 소개: 제목·정의·canonical·구조화 데이터·날짜', async ({ page }) => {
  await page.goto(PATH);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('디자인 시스템이란 — 구성 요소와 고르는 기준');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://bestow-ui.com${PATH}`);
  // 첫 문단이 질문("디자인 시스템이란")에 바로 답한다
  await expect(page.locator('.doc-lead')).toContainText('디자인 시스템은');
  const [article] = await jsonLd(page);
  expect(article).toMatchObject({ '@type': 'TechArticle', url: `https://bestow-ui.com${PATH}` });
  await expectVisibleDates(page, article);
  await expect(
    page.getByRole('table', { name: 'UI 라이브러리와 디자인 시스템 비교' }).getByRole('columnheader'),
  ).toHaveText(['항목', 'UI 라이브러리', '디자인 시스템']);
});

test('첫 화면·sitemap 에서 들어온다', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: '디자인 시스템이란' })).toHaveAttribute('href', PATH);
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml).toContain(`<loc>https://bestow-ui.com${PATH}</loc>`);
});

for (const mode of ['light', 'dark'] as const) {
  test(`axe 위반 0 — ${mode}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: mode });
    await page.goto(PATH);
    expect(await axeViolations(page)).toEqual([]);
  });
}

// KWCAG 1.4.10 리플로 — 표와 코드는 가로 스크롤 영역 안에서만 넘친다
for (const width of [320, 390]) {
  test(`${width}px 에서 가로 스크롤 없음`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(PATH);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
