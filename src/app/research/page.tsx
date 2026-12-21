import { pageMetadata } from "@/data/metadata";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { getPublicResearch, type ResearchRecord } from "@/data/research";

export const metadata = pageMetadata({
  path: "/research/",
  title: "Research",
  description: "Undergraduate thesis, formal research and exploratory interests in cryptography, security and cognition.",
});

const statusLabel = {
  exploring: "Exploring",
  "in-progress": "Ongoing",
  completed: "Completed",
} as const;

function ResearchEntry({ entry }: { entry: ResearchRecord }) {
  return (
    <article className="work-preview" id={entry.slug}>
      <div>
        <h3>{entry.title}</h3>
        <p className="interior-meta">{[entry.area, statusLabel[entry.status]].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="editorial-prose">
        {entry.question && <p><strong>{entry.question}</strong></p>}
        {entry.summary && <p>{entry.summary}</p>}
        {entry.contribution && <p>{entry.contribution}</p>}
        {entry.dates && <p>{entry.dates}</p>}
        {entry.affiliation && <p>{entry.affiliation}</p>}
        {entry.collaborators?.length ? <p>Collaborators: {entry.collaborators.join(", ")}</p> : null}
        {entry.evidence?.length ? (
          <ul className="evidence-links" role="list">
            {entry.evidence.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        ) : null}
        {entry.updatedAt && <p>Updated <time dateTime={entry.updatedAt}>{entry.updatedAt}</time></p>}
      </div>
    </article>
  );
}

const researchSections = [
  { kind: "thesis", id: "research-thesis", title: "Undergraduate thesis" },
  { kind: "project", id: "research-projects", title: "Formal research" },
] as const;

export default function ResearchPage() {
  const entries = getPublicResearch();
  const interests = entries.filter(({ kind }) => kind === "interest");

  return (
    <InteriorPage>
      <InteriorHeading title="Research" />
      {researchSections.map(({ kind, id, title }) => {
        const sectionEntries = entries.filter((entry) => entry.kind === kind);
        if (!sectionEntries.length) return null;
        return (
          <section className="interior-section work-section" aria-labelledby={id} key={id}>
            <h2 id={id}>{title}</h2>
            {sectionEntries.map((entry) => <ResearchEntry entry={entry} key={entry.slug} />)}
          </section>
        );
      })}
      {interests.length > 0 && (
        <section className="interior-section work-section" aria-labelledby="research-interests">
          <h2 id="research-interests">Exploratory research interests</h2>
          <ul className="editorial-prose research-interests">
            {interests.map(({ slug, title }) => <li key={slug} id={slug}>{title}</li>)}
          </ul>
        </section>
      )}
      {entries.length === 0 && <p className="interior-deck">There are no public research entries yet.</p>}
    </InteriorPage>
  );
}
