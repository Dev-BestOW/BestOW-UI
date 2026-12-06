import { Link, Typography } from '@bestow-ui/react';
import { blogPostHref, blogPostsFor } from './blog';

/** "만든 과정" — 이 쪽을 만들며 쓴 블로그 글(blog.ts). 글이 없는 쪽은 그리지 않는다 */
export function BlogPosts({ path }: { path: string }) {
  const posts = blogPostsFor(path);
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="blog-title">
      <Typography id="blog-title" as="h2" variant="h2" className="doc-section-title">
        만든 과정
      </Typography>
      <Typography className="doc-text">왜 이렇게 만들었는지 블로그에 자세히 적었어요.</Typography>
      <ul className="doc-notes">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={blogPostHref(post)}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
