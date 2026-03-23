"use client";

import { useMemo, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { BlogCategory, BlogPost } from "@/data/blog";

type BlogIndexProps = {
  posts: BlogPost[];
  categories: BlogCategory[];
  rssIcon: StaticImageData;
};

export function BlogIndex({ posts, categories, rssIcon }: BlogIndexProps) {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | "All">("All");

  const visiblePosts = useMemo(() => {
    if (activeCategory === "All") {
      return posts;
    }

    return posts.filter((post) => post.categories.includes(activeCategory));
  }, [activeCategory, posts]);

  return (
    <>
      <section className="section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">Latest</p>
              <h2>What I am writing through right now.</h2>
            </div>
            <p className="section-copy">
              A growing archive of technical notes, sharper reflections, and the ideas I
              keep revisiting as I build and learn.
            </p>
          </div>

          <div className="filter-row blog-filter-row" aria-label="Blog categories">
            <button
              type="button"
              className={`chip-button${activeCategory === "All" ? " is-active" : ""}`}
              aria-pressed={activeCategory === "All"}
              onClick={() => setActiveCategory("All")}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`chip-button${activeCategory === category ? " is-active" : ""}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {visiblePosts.length > 0 ? (
            <div className="blog-cards">
              {visiblePosts.map((post) => (
                <article key={post.slug} className="panel blog-card">
                  <div className="blog-card__head">
                    <div className="writing-card__head">
                      <Image
                        src={rssIcon}
                        alt=""
                        aria-hidden="true"
                        className="writing-card__icon"
                      />
                      <p className="mono-label">Latest post</p>
                    </div>
                    <p className="blog-card__date mono-label">{post.date}</p>
                  </div>

                  <div className="blog-card__body">
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                  </div>

                  <div className="chip-list" aria-label={`${post.title} categories`}>
                    {post.categories.map((category) => (
                      <span key={category} className="chip-static">
                        {category}
                      </span>
                    ))}
                  </div>

                  <Link href={`/blog/${post.slug}`} className="text-link">
                    Read full post
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <article className="panel blog-card blog-card--empty">
              <p className="mono-label">No posts yet</p>
              <h2>Nothing is filed under this category yet.</h2>
              <p>More entries will land here as the archive grows.</p>
            </article>
          )}
        </div>
      </section>
    </>
  );
}
