import { describe, expect, it } from 'vitest';
import { blogLinks, blogOrigin, blogPostHref } from './blog';
import { changelogDates } from './changelog/changelog';
import { findKitPage, kitDatesFor } from './components/kit';
import { findGuide, guideDatesFor } from './korean-utils/guides';

/** 그 쪽의 "마지막 수정" — 쪽 종류마다 날짜를 드는 곳이 다르다 */
function modifiedOf(path: string): string {
  const [, kind, slug] = path.split('/');
  if (kind === 'components') return kitDatesFor(findKitPage(slug!)!).modified;
  if (kind === 'korean-utils') return guideDatesFor(findGuide(slug!)!).modified;
  if (kind === 'changelog')
    return changelogDates([{ pkg: '', version: '', date: '2000-01-01', sections: [] }]).modified;
  throw new Error(`날짜를 모르는 쪽: ${path}`);
}

describe('만든 과정(블로그 글 링크)', () => {
  it.each(Object.entries(blogLinks))(
    '%s 는 있는 쪽이고, 링크를 건 날 이후에 고친 것으로 적혀 있다',
    (path, { linkedAt, posts }) => {
      expect(posts.length).toBeGreaterThan(0);
      expect(modifiedOf(path) >= linkedAt).toBe(true);
    },
  );

  it('글 주소는 블로그의 /posts/<slug>/', () => {
    expect(blogPostHref({ slug: 'a-b', title: '' })).toBe(`${blogOrigin}/posts/a-b/`);
  });
});
