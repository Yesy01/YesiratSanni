import { pageMetadata } from "@/data/metadata";
import { EditorialMedia } from "@/components/editorial/EditorialMedia";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { getPublishedLifeEntries } from "@/data/life";

export const metadata = pageMetadata({
  path: "/life/",
  title: "Life",
  description: "Photographs and notes from life off the clock.",
});

export default function LifePage() {
  const published = getPublishedLifeEntries();
  const categories = Object.groupBy(published, ({ category }) => category);

  return (
    <InteriorPage>
      <InteriorHeading title="Life" />
      {Object.entries(categories).map(([category, entries]) => {
        const id = `life-${category.toLowerCase().replaceAll(" ", "-")}`;
        return (
          <section className="interior-section work-section" key={category} aria-labelledby={id}>
            <h2 id={id}>{category}</h2>
            <div className="life-collection">
              {entries.map(({ slug, title, body, photo }) => (
                <article className="life-entry" key={slug} id={slug}>
                  <EditorialMedia
                    {...photo}
                    priority={slug === published[0]?.slug}
                    sizes="(max-width: 680px) calc(100vw - 36px), (max-width: 1100px) 45vw, 520px"
                  />
                  <div className="editorial-prose">
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </InteriorPage>
  );
}
