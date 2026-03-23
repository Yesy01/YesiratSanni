import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, working style, and the milestones that shaped how Yesirat Sanni builds.",
};

const timeline = [
  {
    year: "2014 - 2021",
    title: "Full-scholarship secondary education",
    detail:
      "Completed secondary school on a full scholarship and graduated as valedictorian.",
  },
  {
    year: "2021 - 2023",
    title: "Worked across education and industry",
    detail:
      "Spent two gap years working across education and industry, including at my alma mater and in the real estate sector. I also started my own business before leaving it for college.",
  },
  {
    year: "2023 - Present",
    title: "Computer Science at Ashoka",
    detail:
      "Studying Computer Science at Ashoka University while building through leadership, outreach, and execution.",
  },
];

const principles = [
  {
    title: "Honesty",
    detail: "Clear thinking starts with telling the truth.",
  },
  {
    title: "Intentionality",
    detail: "Good work comes from deliberate decisions.",
  },
  {
    title: "Lack of entitlement",
    detail: "I value humility, ownership, and earning trust through action.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="scene-hero scene-hero--about">
        <div className="section-shell scene-hero__inner">
          <p className="section-eyebrow">About</p>
          <h1>Builder, researcher, results-driven</h1>
          <p className="page-intro__lead">
            I build with structure, learn quickly, and work well in fast-moving
            environments where clarity, adaptability, and execution matter. My work
            sits across computer science, leadership, and systems thinking.
          </p>
          <p className="scene-hero__meta">
            Current focus / post-quantum computing, cryptography, and decentralised
            systems.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">Working style</p>
              <h2>Calm. Fast execution. Compassionate structure.</h2>
            </div>
            <p className="section-copy">
              I like planning, organising, and turning ambiguity into clear next
              steps. I adapt quickly, think on my feet, and work well under pressure.
              Precision matters to me, especially in environments that move fast. I
              value compassionate teams.
            </p>
          </div>

          <div className="principles-grid">
            {principles.map((principle) => (
              <article key={principle.title} className="panel principle-card">
                <p className="mono-label">Principle</p>
                <h3>{principle.title}</h3>
                <p>{principle.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">Timeline</p>
              <h2>Milestones that shaped how I build.</h2>
            </div>
            <aside className="panel panel--quiet page-intro__panel about-callout">
              <p className="mono-label">Now</p>
              <Link href="/now" className="text-link">
                See the current snapshot
              </Link>
              <p>
                Exploring post-quantum computing, cryptography, and the intersection
                of blockchain, decentralisation, and real estate.
              </p>
            </aside>
          </div>

          <div className="timeline-grid">
            {timeline.map((entry) => (
              <article key={entry.year} className="panel timeline-card">
                <p className="mono-label">{entry.year}</p>
                <h3>{entry.title}</h3>
                <p>{entry.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-shell about-text-block">
          <p className="section-eyebrow">Background in brief</p>
          <p className="section-copy">
            I am currently studying Computer Science at Ashoka University after a
            path shaped by scholarships, leadership, and hands-on work across
            education, operations, and business development. My experience includes
            tutoring, technical internship work, outreach, and planning large-scale
            events, including a national hackathon in India. I care about useful
            systems, strong reasoning, and doing the work with clarity.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-shell about-text-block">
          <p className="section-eyebrow">Off the clock</p>
          <p className="section-copy">
            Off the clock, I love cooking, cycling, window shopping, anime, and
            K-drama. I also have a cat. Eggs with ketchup are really goated.
          </p>
        </div>
      </section>
    </>
  );
}
