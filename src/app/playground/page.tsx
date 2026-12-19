import type { Metadata } from "next";
import Link from "next/link";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { OpenProcessingEmbed } from "@/components/playground/OpenProcessingEmbed";
import { PlaygroundDemos } from "@/components/playground/PlaygroundDemos";
import "./playground.css";

export const metadata: Metadata = {
  title: "Playground",
  description: "Interactive cellular automata and creative coding sketches.",
};

const sketches = [
  { id: 3085669, title: "From Simplicity to Complexity" },
  { id: 3085650, title: "The Golden Order" },
];

const sketchLicense = "https://creativecommons.org/licenses/by-nc-sa/3.0/";

export default function PlaygroundPage() {
  return (
    <InteriorPage>
      <InteriorHeading title="Playground">
        <p className="interior-deck">An interactive lab for exploring how simple rules produce complex patterns.</p>
      </InteriorHeading>
      <PlaygroundDemos />
      <div className="interior-section editorial-prose">
        <p>Adapted from <Link href="/projects/#pixels-that-think-2026">Pixels That Think</Link>, a workshop on computational thinking.</p>
      </div>
      <section className="interior-section work-section" aria-labelledby="creative-coding">
        <h2 id="creative-coding">Creative coding</h2>
        <p className="editorial-prose">Loading a sketch connects to OpenProcessing. You can unload it at any time.</p>
        {sketches.map(({ id, title }) => (
          <article className="work-preview" key={id} aria-label={title}>
            <h3>{title}</h3>
            <div className="editorial-prose">
              <p>
                <a href={`https://openprocessing.org/sketch/${id}`}>Open sketch and creator credit on OpenProcessing</a>
                {" · "}
                <a href={sketchLicense}>CC BY-NC-SA 3.0</a>
              </p>
              <OpenProcessingEmbed sketchId={id} title={title} />
            </div>
          </article>
        ))}
        <article className="work-preview">
          <h3>The Geometry of Beauty</h3>
          <div className="editorial-prose">
            <p><a href="https://openprocessing.org/curation/91457">View the collection on OpenProcessing</a></p>
            <p>Creator credits and licenses are available on the individual sketch pages.</p>
          </div>
        </article>
      </section>
    </InteriorPage>
  );
}
