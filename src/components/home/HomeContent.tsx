import Link from "next/link";
import { getLatestWriting } from "@/data/blog";
import { projects } from "@/data/projects";
import { getResearchPreview } from "@/data/research";
import { publicWork } from "@/data/work";

const selectedWork = [
  { slug: "issueatlas", proofKind: "repo" },
  { slug: "monarch", proofKind: "repo" },
  { slug: "blockchain", proofKind: "repo" },
  { slug: "pixels-that-think", proofKind: "case study" },
] as const;

export function HomeContent() {
  const latestWriting = getLatestWriting();
  const research = getResearchPreview();
  const researchExcerpt = research?.preview ?? research?.summary;
  return (
    <>
      <section className="editorial-shell homepage-work" id="selected-work" aria-labelledby="selected-work-heading">
        <div className="homepage-work__heading">
          <h2 id="selected-work-heading">Selected work</h2>
          <Link href="/projects/">View all work</Link>
        </div>
        <div className="homepage-work__items">
          {selectedWork.map(({ slug, proofKind }) => {
            const project = projects.find((entry) => entry.slug === slug);
            const proof = project?.proofs.find(({ kind }) => kind === proofKind);
            if (!project || !proof?.href) throw new Error(`Incomplete homepage project: ${slug}`);
            const followUp = slug === "pixels-that-think"
              ? publicWork.find((entry) => entry.slug === "pixels-that-think-2026")
              : undefined;
            return (
              <article key={slug}>
                <h3>{project.title}</h3>
                <p>{project.problem}</p>
                <a href={proof.href} aria-label={`${proof.label}: ${project.title}`}>
                  {proof.label} <span aria-hidden="true">↗</span>
                </a>
                {followUp && <Link className="homepage-work__follow-up" href={`/projects/#${followUp.slug}`}>2026 edition</Link>}
              </article>
            );
          })}
        </div>
      </section>

      {latestWriting || research ? (
        <div className="editorial-shell home-previews">
          {latestWriting && (
            <section aria-labelledby="home-writing">
              <h2 id="home-writing">Latest writing</h2>
              <h3><Link href={`/blog/${latestWriting.slug}/`}>{latestWriting.title}</Link></h3>
              <p>{latestWriting.excerpt}</p>
            </section>
          )}
          {research ? (
            <section id="research" aria-labelledby="home-research">
              <h2 id="home-research">{research.status === "in-progress" ? "Currently researching" : "Currently exploring"}</h2>
              <h3><Link href={`/research/#${research.slug}`}>{research.title}</Link></h3>
              {researchExcerpt && <p>{researchExcerpt}</p>}
              <Link href="/research/">View all research</Link>
            </section>
          ) : <span id="research" />}
        </div>
      ) : <span id="research" />}
    </>
  );
}
