import type { Metadata } from "next";
import Link from "next/link";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { WritingMeta } from "@/components/editorial/WritingMeta";
import { getLatestWriting } from "@/data/blog";
import { nowSnapshot } from "@/data/now";
import { getResearchPreview } from "@/data/research";

export const metadata: Metadata = {
  title: "Now",
  description: "Current research and recent site updates by Yesirat Sanni.",
};

const reviewDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" })
  .format(new Date(nowSnapshot.reviewedOn));

const callRequest = "mailto:theyesiratsanni@gmail.com"
  + "?subject=" + encodeURIComponent("Request a call")
  + "&body=" + encodeURIComponent("Hi Yesirat,\n\nI’d like to arrange a call about [service or project].\n\nProject or learning goal:\nPreferred times and time zone:\n\nThank you,");

export default function NowPage() {
  const research = getResearchPreview();
  const latestWriting = getLatestWriting();

  return (
    <InteriorPage>
      <InteriorHeading title="Now">
        <p className="interior-meta">Updated <time dateTime={nowSnapshot.reviewedOn}>{reviewDate}</time></p>
      </InteriorHeading>
      {research?.status === "in-progress" && (
        <section className="interior-section work-section" aria-labelledby="now-research">
          <h2 id="now-research">Currently researching</h2>
          <div className="editorial-prose">
            <p><Link href={`/research/#${research.slug}`}>{research.title}</Link></p>
            {research.summary && <p>{research.summary}</p>}
          </div>
        </section>
      )}
      {latestWriting && (
        <section className="interior-section work-section" aria-labelledby="now-writing">
          <h2 id="now-writing">Latest writing</h2>
          <div className="editorial-prose">
            <p><Link href={`/blog/${latestWriting.slug}/`}>{latestWriting.title}</Link></p>
            <WritingMeta publishedAt={latestWriting.publishedAt} topics={latestWriting.topics} />
          </div>
        </section>
      )}
      <section className="interior-section work-section" aria-labelledby="now-services">
        <h2 id="now-services">Services</h2>
        <div className="editorial-prose now-services">
          <p>I can help with software development, prototyping, technical research, tutoring and project management.</p>
          <p><a href={callRequest}>Request a call</a></p>
        </div>
      </section>
    </InteriorPage>
  );
}
