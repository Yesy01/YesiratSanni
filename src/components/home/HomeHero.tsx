import Image from "next/image";
import Link from "next/link";
import { identity } from "@/data/identity";
import { basePath } from "../../../site.config.mjs";

const portraitPath = `${basePath}/images/home/portrait`;
const portraitCandidates = (crop: "mobile" | "square", widths: number[]) =>
  widths.map((width) => `${portraitPath}-${crop}-${width}.webp ${width}w`).join(", ");

export function HomeHero() {
  const { first, middle, last } = identity.name;

  return (
    <section className="editorial-shell signature-hero" aria-label="Introduction">
      <h1 className="signature-name">
        <span>{first}</span>{" "}
        <span className="signature-name__middle editorial-yoruba" lang="yo">{middle}</span>{" "}
        <span className="signature-name__last">{last}</span>
      </h1>
      <div className="signature-intro">
        <h2>Systems, people and possibilities.</h2>
        <p>I&apos;m pursuing {identity.academicProgramme}. I&apos;m interested in how secure systems work and the assumptions they make about trust, how AI is shaping human cognition, and how ideas become useful things.</p>
        <div className="signature-links">
          <a href="#selected-work">Selected work <span aria-hidden="true">↓</span></a>
          <Link href="/about/">About</Link>
        </div>
      </div>
      <picture className="signature-portrait">
        <source
          media="(max-width: 620px)"
          srcSet={portraitCandidates("mobile", [256, 480, 720])}
          sizes="(max-width: 405px) 61vw, 244px"
          width="480"
          height="360"
        />
        <source
          srcSet={portraitCandidates("square", [360, 560, 960])}
          sizes="(max-width: 1424px) 34vw, 480px"
          width="560"
          height="560"
        />
        <Image
          src={`${portraitPath}-square-560.webp`}
          alt={`Portrait of ${identity.compactName}`}
          width={560}
          height={560}
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      <p className="signature-philosophy">{identity.philosophy}</p>
    </section>
  );
}
