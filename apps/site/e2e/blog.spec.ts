import { blogLinks, blogOrigin, blogPostHref } from '../app/blog';
import { expect, test } from './fixtures';

const entries = Object.entries(blogLinks);

test('만든 과정: 쪽마다 블로그 글로 가는 일반 링크', async ({ page }) => {
  for (const [path, { posts }] of entries) {
    await page.goto(path);
    const section = page.getByRole('region', { name: '만든 과정' });
    const links = section.getByRole('link');
    await expect(links).toHaveCount(posts.length);
    for (const [index, post] of posts.entries()) {
      const link = links.nth(index);
      await expect(link).toHaveText(post.title);
      await expect(link).toHaveAttribute('href', blogPostHref(post));
      // 검색엔진이 따라가게 nofollow 없이, 같은 창에서
      expect(await link.getAttribute('rel')).toBeNull();
      expect(await link.getAttribute('target')).toBeNull();
    }
  }
  // 글이 없는 쪽에는 절도 없다
  await page.goto('/components/calendar/');
  await expect(page.getByRole('region', { name: '만든 과정' })).toHaveCount(0);
});

test('푸터: 첫 화면과 문서 쪽에서 블로그 첫 화면으로 가는 일반 링크', async ({ page }) => {
  for (const path of ['/', '/components/calendar/']) {
    await page.goto(path);
    const link = page.getByRole('contentinfo').getByRole('link', { name: 'BestOW 개발 블로그' });
    await expect(link).toHaveAttribute('href', `${blogOrigin}/`);
    // 검색엔진이 따라가게 nofollow 없이, 같은 창에서
    expect(await link.getAttribute('rel')).toBeNull();
    expect(await link.getAttribute('target')).toBeNull();
  }
});

// 바깥 블로그에 실제로 요청한다 — 브라우저마다 같은 결과라 한 번만
test('블로그 첫 화면과 글 주소가 넘겨주기 없이 200', async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', '바깥 요청은 chromium 프로젝트에서만');
  const hrefs = [`${blogOrigin}/`, ...new Set(entries.flatMap(([, { posts }]) => posts.map(blogPostHref)))];
  for (const href of hrefs) {
    const response = await request.get(href, { maxRedirects: 0 });
    expect(response.status(), href).toBe(200);
  }
});
