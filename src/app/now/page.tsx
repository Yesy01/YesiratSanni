import type { Metadata } from "next";
import { ArtWall } from "@/components/art/ArtWall";
import { nowArtVariants } from "@/data/artWalls";
import { nowSnapshot } from "@/data/now";

export const metadata: Metadata = {
  title: "Now",
  description:
    "A current snapshot of what Yesirat Sanni is building, learning, and focusing on right now.",
};

const activeProjects = [
  {
    title: "Research Intern, DRDO India",
    body: "Working on online post-quantum key management. The work involves post-quantum algorithms for key-pair generation, management of those keys, X.509 certificates, and integration of post-quantum cryptographic protocols.",
  },
  {
    title: "Blockchain x Real Estate Research",
    body: "Personal long-term research into blockchain, decentralisation, and real estate, with a specific focus on Nigeria and the wider African context. This is part research track, part product exploration, with the goal of building toward a scalable product by graduation in 2027.",
  },
];

const coursework = [
  "Introduction to Computer Science",
  "Data Structures and Algorithms",
  "Probability and Statistics",
  "Linear Algebra",
  "Computer Organization and Systems",
  "Computer Networks",
  "Cryptography",
  "Design Practices in CS",
  "Introduction to Machine Learning",
  "Design and Analysis of Algorithms",
  "Theory of Computation",
  "Information Security",
  "Quantum Computing and Quantum Information Theory",
  "Statistical Inference I",
  "Elliptic Curves and Cryptography",
];

const highlightedCoursework = [
  {
    title: "Cryptography",
    description:
      "Built a stronger foundation in cryptographic systems and primitives. For a weighted presentation in this course, I went deeper into blockchain technology and its architectural logic.",
    motivation:
      "This supports my growing interest in cryptographic infrastructure, decentralised systems, and real-world protocol design.",
  },
  {
    title: "Information Security",
    description:
      "Focused on security thinking, threat models, and how systems fail under pressure.",
    motivation:
      "I wanted stronger grounding in secure system design, not just implementation.",
  },
  {
    title: "Quantum Computing and Quantum Information Theory",
    description:
      "Introduced quantum models of computation and the theoretical context around next-generation cryptographic risk.",
    motivation: "Part of my path into post-quantum computing.",
  },
  {
    title: "Elliptic Curves and Cryptography",
    description:
      "Connects abstract mathematical structure to real cryptographic applications.",
    motivation:
      "I wanted deeper mathematical understanding behind modern cryptographic systems.",
  },
  {
    title: "Computer Organization and Systems",
    description:
      "Strengthened my systems-level understanding of how computation behaves below the application layer.",
    motivation:
      "I care about structure, reliability, and how real systems work under the surface.",
  },
  {
    title: "Design and Analysis of Algorithms / Theory of Computation",
    description:
      "Sharpened reasoning about efficiency, limits of computation, and formal problem structure.",
    motivation:
      "These support the way I approach technical decision-making and system design.",
  },
];

export default function NowPage() {
  return (
    <>
      <section className="now-hero">
        <div className="now-hero__art-stage">
          <ArtWall
            wallId="now"
            variants={nowArtVariants}
            className="now-hero__art-wall"
          />
        </div>

        <div className="section-shell now-hero__copy">
          <p className="section-eyebrow">Now</p>
          <h1>{nowSnapshot.month}</h1>
          <p className="page-intro__lead">
            A snapshot of what I&apos;m building and learning right now.
          </p>
          <p className="scene-hero__meta"> {nowSnapshot.availability}</p>
        </div>
      </section>

      <section className="section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">Active projects</p>
              <h2>What I&apos;m building right now.</h2>
            </div>
            <p className="section-copy">
              Current work across post-quantum public key infrastructure and
              long-horizon product research.
            </p>
          </div>

          <div className="now-projects-grid">
            {activeProjects.map((project) => (
              <article key={project.title} className="panel">
                <p className="mono-label">Project</p>
                <h3>{project.title}</h3>
                <p>{project.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">Relevant coursework</p>
              <h2>Relevant coursework</h2>
            </div>
            <p className="section-copy">
              A selection of courses shaping how I think about systems,
              security, reasoning, cryptography, and technical decision-making.
            </p>
          </div>

          <div className="course-marquee" aria-label="Relevant coursework list">
            <div className="course-marquee__track">
              {coursework.map((course) => (
                <span key={course} className="course-marquee__item">
                  {course}
                </span>
              ))}
              {coursework.map((course) => (
                <span
                  key={`${course}-duplicate`}
                  className="course-marquee__item"
                  aria-hidden="true"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="coursework-grid">
            {highlightedCoursework.map((course) => (
              <article key={course.title} className="panel">
                <p className="mono-label">Course</p>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="coursework-card__motivation">
                  <p className="mono-label">Motivation</p>
                  <p>{course.motivation}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-shell now-grid">
          <article className="panel">
            <p className="section-eyebrow">Current focus</p>
            <p className="panel-copy">{nowSnapshot.currentFocus}</p>
          </article>

          <article className="panel">
            <p className="section-eyebrow">Learning / reading</p>
            <ul className="detail-list">
              {nowSnapshot.learning.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="panel panel--wide">
            <p className="section-eyebrow">What changed recently</p>
            <p className="panel-copy">{nowSnapshot.changedRecently}</p>
          </article>
        </div>
      </section>
    </>
  );
}
