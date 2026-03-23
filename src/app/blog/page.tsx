import type { Metadata } from "next";
import Image from "next/image";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { blogCategories, blogPosts } from "@/data/blog";
import rssIcon from "../../../images/icons/rss-svgrepo-com.svg";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Latest writing, thoughts, and long-form notes across technical ideas, learning, life, politics, and recurring questions.",
};

export default function BlogPage() {
  return (
    <>
      <section className="scene-hero scene-hero--blog">
        <div className="section-shell scene-hero__inner scene-hero__inner--blog">
          <div className="page-icon-row">
            <Image src={rssIcon} alt="" aria-hidden="true" className="page-icon" />
            <p className="section-eyebrow">Blog</p>
          </div>
          <h1>Latest writing, thoughts, and long-form notes.</h1>
          <p className="page-intro__lead">
            Writing across technical ideas, learning, life, politics, and the
            questions I keep returning to.
          </p>
        </div>
      </section>

      <BlogIndex posts={blogPosts} categories={blogCategories} rssIcon={rssIcon} />
    </>
  );
}
