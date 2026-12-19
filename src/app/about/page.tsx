import type { Metadata } from "next";
import Link from "next/link";
import { EditorialMedia } from "@/components/editorial/EditorialMedia";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { biography, experienceSummary, formerExperienceFragments, offTheClock } from "@/data/about";
import { identity } from "@/data/identity";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${identity.compactName}, an undergraduate pursuing ${identity.academicProgramme}. Read about her background and experience.`,
};

// The alternate photo is supplied only to the private preview artifact.
const previewPortrait = process.env.ABOUT_PORTRAIT_PREVIEW === "1";
const portraitBase = previewPortrait ? "/images/about-preview/portrait" : "/images/home/portrait-square";

export default function AboutPage() {
  return (
    <InteriorPage>
      <div className="about-feature">
        <InteriorHeading title={<>So, about me <span className="interior-heading__mark">🌹</span></>}>
          <p className="about-name">
            {identity.name.first} <span className="editorial-yoruba" lang="yo">{identity.name.middle}</span> {identity.name.last}
          </p>
        </InteriorHeading>
        <div className="about-biography editorial-prose">
          {biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <EditorialMedia
          className="about-portrait"
          priority
          alt={`Portrait of ${identity.compactName}`}
          src={`${portraitBase}-560.webp`}
          width={560}
          height={previewPortrait ? 700 : 560}
          candidates={[360, 560, 960].map((width) => ({ src: `${portraitBase}-${width}.webp`, width }))}
          sizes="(max-width: 450px) 70vw, (max-width: 680px) 320px, (max-width: 1250px) 29vw, 360px"
        />
      </div>
      <section className="interior-section experience-summary" id="experience" aria-labelledby="experience-heading">
        {formerExperienceFragments.map((fragment) => <span key={fragment} id={fragment} aria-hidden="true" />)}
        <h2 id="experience-heading">Experience and education</h2>
        <p className="editorial-prose">{experienceSummary}</p>
      </section>
      <section className="interior-section editorial-prose" aria-labelledby="off-the-clock">
        <h2 id="off-the-clock">Off the clock</h2>
        <p>{offTheClock}</p>
        <p><Link href="/life/#off-the-clock">More from Life</Link></p>
      </section>
    </InteriorPage>
  );
}
