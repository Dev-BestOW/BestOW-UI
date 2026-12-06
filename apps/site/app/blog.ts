/**
 * 문서 쪽 → "만든 과정" 블로그 글(jiwon-seok.com). 블로그 글이 이 쪽들을 이미 링크하고 있어 반대 방향 링크를 건다.
 * 제목은 블로그 프론트매터의 title 그대로 — 블로그에서 제목을 바꾸면 여기도 고친다(E2E 가 링크가 200 인지 확인).
 * 쪽에 글을 더하거나 빼면 그 쪽의 "마지막 수정"(kit.ts·guides.ts 의 `modified`, 변경 기록은 `linkedAt`)도 그날로 —
 * blog.test.ts 가 `linkedAt` 보다 이르면 실패한다.
 */
export const blogOrigin = 'https://jiwon-seok.com';

export type BlogPost = { slug: string; title: string };

const posts = {
  businessNumber: {
    slug: 'business-number-checksum',
    title: '사업자등록번호 유효성 검사 공식 — 이상한 마지막 항은 왜 있을까',
  },
  caret: { slug: 'formatted-input-caret', title: '하이픈 넣는 입력에서 커서가 끝으로 튀는 이유와 고치는 법' },
  liveRegion: {
    slug: 'screen-reader-live-region-timing',
    title: '스크린리더가 aria-live 알림을 안 읽을 때 — 원인과 고치는 법',
  },
  otp: { slug: 'sms-otp-autofill-react', title: 'React 6칸 인증번호 입력 — 문자 자동 채우기 붙이기' },
  agreement: {
    slug: 'agreement-checkbox-a11y',
    title: '약관 "전체 동의" 체크박스, 스크린리더로 들어 보면 생기는 문제들',
  },
  choseong: { slug: 'korean-choseong-search', title: '한글 초성 검색 구현 — ㄱㅁ 으로 국민은행 찾기' },
  changelog: { slug: 'changelog-page-changesets', title: '변경 기록 쪽 자동 생성 — changesets 와 git 태그 날짜' },
} satisfies Record<string, BlogPost>;

/** 사이트 경로(basePath 없이) → 그 쪽에 거는 글. linkedAt 은 링크를 건 날 */
export const blogLinks: Record<string, { posts: BlogPost[]; linkedAt: string }> = {
  '/korean-utils/business-number/': { posts: [posts.businessNumber], linkedAt: '2026-12-06' },
  '/korean-utils/hangul-search/': { posts: [posts.choseong], linkedAt: '2026-12-06' },
  '/components/business-number-input/': {
    posts: [posts.businessNumber, posts.caret, posts.liveRegion],
    linkedAt: '2026-12-06',
  },
  '/components/phone-number-input/': { posts: [posts.caret], linkedAt: '2026-12-06' },
  '/components/amount-input/': { posts: [posts.caret], linkedAt: '2026-12-06' },
  '/components/verification-code-input/': { posts: [posts.otp], linkedAt: '2026-12-06' },
  '/components/agreement-group/': { posts: [posts.agreement], linkedAt: '2026-12-06' },
  '/changelog/': { posts: [posts.changelog], linkedAt: '2026-12-06' },
};

export function blogPostHref(post: BlogPost) {
  return `${blogOrigin}/posts/${post.slug}/`;
}

export function blogPostsFor(path: string): BlogPost[] {
  return blogLinks[path]?.posts ?? [];
}
