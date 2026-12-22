import { expect, test } from './fixtures';

test('BottomCTA: 스크롤하지 않아도 화면 아래에 붙어 있고, 끝까지 내리면 본문 뒤에 놓인다', async ({ page }) => {
  await page.goto('/bottom-cta');
  const bar = page.locator('[data-bottom-cta]');
  const height = page.viewportSize()!.height;
  const bottom = async () => {
    const box = (await bar.boundingBox())!;
    return box.y + box.height;
  };
  await expect.poll(bottom).toBeCloseTo(height, 0);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const last = (await page.getByRole('textbox', { name: '메모' }).boundingBox())!;
  const box = (await bar.boundingBox())!;
  expect(last.y + last.height).toBeLessThanOrEqual(box.y);
});

test('BottomCTA: Tab 으로 옮긴 입력칸이 버튼 영역에 가려지지 않는다', async ({ page }) => {
  await page.goto('/bottom-cta');
  await page.getByRole('textbox', { name: '이름' }).focus();
  const bar = page.locator('[data-bottom-cta]');
  for (const label of [
    '닉네임',
    '회사',
    '부서',
    '직책',
    '추천인',
    '관심 분야',
    '가입 경로',
    '소개',
    '홈페이지',
    '지역',
  ]) {
    await page.keyboard.press('Tab');
    const field = page.getByRole('textbox', { name: label });
    await expect(field).toBeFocused();
    const input = (await field.boundingBox())!;
    const box = (await bar.boundingBox())!;
    expect(input.y + input.height, label).toBeLessThanOrEqual(box.y + 1);
  }
});
