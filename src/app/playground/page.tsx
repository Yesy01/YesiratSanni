import { pageMetadata } from "@/data/metadata";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";

export const metadata = pageMetadata({
  path: "/playground/",
  title: "Playground",
  description: "Creative computation, mathematical art and interactive experiments.",
});

const sketches = [
  { id: 3085669, title: "From Simplicity to Complexity" },
  { id: 3085650, title: "The Golden Order" },
];

const sketchCreator = { name: "YESIRAT ADESOLA", url: "https://openprocessing.org/user/622134/" };
const sketchLicense = "https://creativecommons.org/licenses/by-nc-sa/3.0/";

export default function PlaygroundPage() {
  return (
    <InteriorPage>
      <InteriorHeading title="Playground">
        <p className="interior-deck">A space for creative computation, mathematical art and interactive experiments.</p>
      </InteriorHeading>
      <section className="interior-section work-section" aria-labelledby="creative-coding">
        <h2 id="creative-coding">Creative coding</h2>
        <p className="editorial-prose">Explore the sketches and collection on OpenProcessing.</p>
        {sketches.map(({ id, title }) => (
          <article className="work-preview" key={id} aria-label={title}>
            <h3>{title}</h3>
            <div className="editorial-prose">
              <p>
                By <a href={sketchCreator.url}>{sketchCreator.name}</a>
                {" · "}
                <a href={`https://openprocessing.org/sketch/${id}`}>Open sketch and creator credit on OpenProcessing</a>
                {" · "}
                <a href={sketchLicense}>CC BY-NC-SA 3.0</a>
              </p>
              {id === 3085650 ? (
                <p>Part of <a href="https://openprocessing.org/curation/91457">The Geometry of Beauty</a>, a collection of mathematical art.</p>
              ) : (
                <p>An interactive creative coding sketch.</p>
              )}
            </div>
          </article>
        ))}
        <article className="work-preview">
          <h3>The Geometry of Beauty</h3>
          <div className="editorial-prose">
            <p><a href="https://openprocessing.org/curation/91457">View the collection on OpenProcessing</a></p>
            <p>Creator credits and licences are available on the individual sketch pages.</p>
          </div>
        </article>
      </section>
    </InteriorPage>
  );
}
