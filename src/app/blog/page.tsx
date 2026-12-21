import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { WritingMeta } from "@/components/editorial/WritingMeta";
import { getPublishedPosts } from "@/data/blog";

export const metadata = pageMetadata({
  path: "/blog/",
  title: "Writing",
  description: "Essays and reflections on technology, learning and the ideas I keep returning to.",
});

export default function BlogPage() {
  const posts = getPublishedPosts();

  return (
    <InteriorPage>
      <InteriorHeading title="Writing" />
      {posts.length ? (
        <ul className="writing-index interior-section editorial-prose" role="list">
          {posts.map((post) => (
            <li key={post.slug}>
              <article>
                <h2><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h2>
                <WritingMeta publishedAt={post.publishedAt} topics={post.topics} />
                <p>{post.excerpt}</p>
              </article>
            </li>
          ))}
        </ul>
      ) : <p className="interior-section">There are no published articles yet.</p>}
    </InteriorPage>
  );
}
