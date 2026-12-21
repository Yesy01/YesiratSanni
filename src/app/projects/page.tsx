import { pageMetadata } from "@/data/metadata";
import { ExpandableSection } from "@/components/editorial/ExpandableSection";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { WorkPreview } from "@/components/projects/WorkPreview";
import { workSections } from "@/data/work";

export const metadata = pageMetadata({
  path: "/projects/",
  title: "Work",
  description: "Selected software, business, teaching and community work by Yesirat Sanni.",
});

export default function ProjectsPage() {
  return (
    <InteriorPage>
      <InteriorHeading title="Work">
        <p className="interior-deck">Projects I’ve built, work I’ve contributed to, and things I’ve learned in the process.</p>
      </InteriorHeading>
      <nav aria-label="Work categories" className="work-nav">
        <ul role="list">
          {workSections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
        </ul>
      </nav>
      {workSections.map(({ id, label, featured, archive, professional }) => (
        <section key={id} className="interior-section work-section" aria-labelledby={id}>
          <h2 id={id}>{label}</h2>
          {featured.map((entry) => <WorkPreview entry={entry} key={entry.slug} />)}
          {archive.length > 0 && (
            <ExpandableSection
              className="work-catalogue"
              id="software-catalogue"
              closedLabel={`Show more software, coursework and experiments (${archive.length})`}
              openLabel="Collapse software, coursework and experiments"
            >
              {archive.map((entry) => <WorkPreview entry={entry} key={entry.slug} />)}
            </ExpandableSection>
          )}
          {professional.map((entry) => <WorkPreview entry={entry} key={entry.slug} />)}
          {id === "software" && (
            <p className="editorial-prose">
              <a href="https://github.com/Yesy01?tab=repositories">More repositories on GitHub</a>
            </p>
          )}
        </section>
      ))}
    </InteriorPage>
  );
}
