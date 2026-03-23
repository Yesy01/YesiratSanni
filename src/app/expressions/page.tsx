import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArtWall } from "@/components/art/ArtWall";
import { expressionArtVariants } from "@/data/artWalls";
import { socialChannels } from "@/data/social";
import githubIcon from "../../../images/icons/github-octocat-svgrepo-com.svg";
import instagramIcon from "../../../images/icons/instagram-svgrepo-com.svg";
import linkedinIcon from "../../../images/icons/linkedin-svgrepo-com.svg";
import rssIcon from "../../../images/icons/rss-svgrepo-com.svg";
import podcastIcon from "../../../images/icons/microphone-broadcast-svgrepo-com.svg";
import xIcon from "../../../images/icons/twitter-svgrepo-com.svg";
import youtubeIcon from "../../../images/icons/youtube-svgrepo-com.svg";
import emailIcon from "../../../images/icons/email-at-svgrepo-com.svg";
import linkIcon from "../../../images/icons/link-svgrepo-com.svg";

export const metadata: Metadata = {
  title: "Expressions",
  description:
    "Writing, audio, and public-facing ideas across systems, learning, research, and broader questions.",
};

const expressionDestinations = [
  {
    title: "Blog",
    body: "Writing, notes, and reflections on learning, systems, security, and technical growth.",
    action: "Open blog",
    href: "/blog",
    icon: rssIcon,
  },
  {
    title: "Podcast",
    body: "Audio, conversations, and long-form thinking around systems, cryptography, research, and building.",
    action: "Open podcast",
    href: "/podcast",
    icon: podcastIcon,
  },
];

const reachOrder = [
  "YouTube",
  "LinkedIn",
  "Email",
  "Instagram",
  "X",
  "GitHub",
] as const;

const socialIcons = {
  YouTube: youtubeIcon,
  LinkedIn: linkedinIcon,
  Email: emailIcon,
  Instagram: instagramIcon,
  X: xIcon,
  GitHub: githubIcon,
} as const;

const reachLinks = reachOrder
  .map((label) => socialChannels.find((channel) => channel.label === label))
  .filter((channel): channel is (typeof socialChannels)[number] =>
    Boolean(channel),
  );

export default function ExpressionsPage() {
  return (
    <>
      <section className="expressions-feature">
        <div className="expressions-feature__art-stage">
          <ArtWall
            wallId="expressions"
            variants={expressionArtVariants}
            className="expressions-feature__art-wall"
          />
        </div>

        <div className="section-shell expressions-feature__copy">
          <p className="section-eyebrow">Expressions</p>
          <h1>Writing, audio, and public ways to follow the work.</h1>
          <p className="page-intro__lead">
            This is where my writing, audio, and ideas live. A growing
            collection of reflections, experiments, and media shaped by the
            questions and systems I care about.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-shell expressions-grid">
          {expressionDestinations.map((destination) => (
            <article key={destination.title} className="panel expression-card">
              <div className="expression-card__icon-wrap">
                <Image
                  src={destination.icon}
                  alt=""
                  aria-hidden="true"
                  className="expression-card__icon"
                />
              </div>
              <p className="mono-label">Destination</p>
              <h2>{destination.title}</h2>
              <p>{destination.body}</p>
              <Link href={destination.href} className="text-link">
                {destination.action}
              </Link>
            </article>
          ))}

          <article className="panel expression-card expression-card--reach">
            <div className="expression-card__icon-wrap">
              <Image
                src={linkIcon}
                alt=""
                aria-hidden="true"
                className="expression-card__icon"
              />
            </div>
            <p className="mono-label">Reach</p>
            <h2>Reach</h2>
            <p>
              A clean reach card with direct links across the places I share
              work, publish updates, and respond.
            </p>

            <div className="reach-links" aria-label="Social links">
              {reachLinks.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="reach-link"
                  target={
                    channel.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    channel.href.startsWith("http") ? "noreferrer" : undefined
                  }
                >
                  <Image
                    src={socialIcons[channel.label as keyof typeof socialIcons]}
                    alt=""
                    aria-hidden="true"
                    className="reach-link__icon"
                  />
                  <span>{channel.label}</span>
                </a>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
