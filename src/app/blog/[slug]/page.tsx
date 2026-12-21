import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { WritingMeta } from "@/components/editorial/WritingMeta";
import { getBlogPostBySlug, getPublishedPosts } from "@/data/blog";
import { identity } from "@/data/identity";

export function generateStaticParams() {
  return getPublishedPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  return post ? pageMetadata({
    path: `/blog/${post.slug}/`,
    title: post.title,
    description: post.excerpt,
    article: post,
  }) : {};
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <InteriorPage>
      <article className="writing-article">
        <Link className="writing-back" href="/blog/">← All writing</Link>
        <InteriorHeading title={post.title}>
          <WritingMeta publishedAt={post.publishedAt} topics={post.topics} author={post.author} />
          <p className="interior-deck">{post.excerpt}</p>
        </InteriorHeading>
        <div className="article-prose editorial-prose">
          {post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>Best,<br /><Link href="/">{identity.nickname}</Link></p>
        </div>
      </article>
    </InteriorPage>
  );
}
