import type { Metadata } from "next";
import Image from "next/image";
import { ArtWall } from "@/components/art/ArtWall";
import { podcastArtVariants } from "@/data/artWalls";
import podcastIcon from "../../../images/icons/microphone-broadcast-svgrepo-com.svg";

export const metadata: Metadata = {
  title: "Podcast",
  description:
    "Coming soon: audio, conversations, and long-form thinking around systems, cryptography, research, and building.",
};

export default function PodcastPage() {
  return (
    <>
      <section className="podcast-hero">
        <div className="podcast-hero__art-stage">
          <ArtWall
            wallId="podcast"
            variants={podcastArtVariants}
            className="podcast-hero__art-wall"
          />
        </div>

        <div className="section-shell podcast-hero__copy">
          <div className="page-icon-row">
            <Image src={podcastIcon} alt="" aria-hidden="true" className="page-icon" />
            <p className="section-eyebrow">Podcast</p>
          </div>
          <h1>Coming soon</h1>
        </div>
      </section>

      <section className="section">
        <div className="section-shell">
          <article className="panel writing-card">
            <div className="writing-card__head">
              <Image src={podcastIcon} alt="" aria-hidden="true" className="writing-card__icon" />
              <p className="mono-label">Podcast</p>
            </div>
            <h2>Podcast</h2>
            <p>Coming soon.</p>
          </article>
        </div>
      </section>
    </>
  );
}
