import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import rssIcon from "../../../../images/icons/rss-svgrepo-com.svg";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <section className="scene-hero scene-hero--blog-post">
        <div className="section-shell scene-hero__inner blog-post-hero">
          <div className="page-icon-row">
            <Image src={rssIcon} alt="" aria-hidden="true" className="page-icon" />
            <p className="section-eyebrow">Blog</p>
          </div>
          <h1>{post.title}</h1>
          <div className="blog-post-hero__meta">
            <p className="mono-label">{post.date}</p>
            <p className="mono-label">{post.author}</p>
          </div>
          <p className="page-intro__lead">{post.excerpt}</p>
        </div>
      </section>

      <section className="section">
        <div className="section-shell blog-post-layout">
          <article className="blog-post panel panel--quiet">
            <div className="blog-post__categories chip-list" aria-label="Post categories">
              {post.categories.map((category) => (
                <span key={category} className="chip-static">
                  {category}
                </span>
              ))}
            </div>

            <div className="blog-post__prose">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="blog-post__signoff">
              Best,
              <br />
              <Link href="/" className="text-link">
                Yessie
              </Link>
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
