import Image from "next/image";
import Link from "next/link";
import heroPortrait from "../../../images/hero-portrait.webp";

export function HomeHero() {
  return (
    <section className="home-hero-v1">
      <Image
        src={heroPortrait}
        alt=""
        priority
        fill
        sizes="100vw"
        className="home-hero-v1__image"
      />
      <div className="home-hero-v1__veil" aria-hidden="true" />

      <div className="section-shell home-hero-v1__inner">
        <div className="home-hero-v1__meta-row">
          <p className="home-hero-v1__eyebrow">BUILDING WITH INTENT</p>
        </div>

        <div className="home-hero-v1__copy">
          <h1 className="home-hero-v1__name">Yesirat Adesola Sanni</h1>
          <p className="home-hero-v1__statement">
            I build practical systems, learn fast, and document my work with precision.
          </p>
          <p className="home-hero-v1__body">
            My interests span software engineering, applied cryptography, research, and
            psychology. I care about solving hard problems well. I am committed to
            mastering the language of mathematics. I care about service, leadership, and
            doing the work with clarity.
          </p>
          <nav className="home-hero-v1__links" aria-label="Homepage links">
            <Link href="/about">About</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects">Projects</Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
