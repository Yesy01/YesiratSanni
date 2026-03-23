import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Curated projects across systems, blockchain, security, analytics, and practical software engineering.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="scene-hero scene-hero--projects">
        <div className="section-shell scene-hero__inner">
          <p className="section-eyebrow">Projects</p>
          <h1>Selected systems, security, and research-led builds.</h1>
          <p className="page-intro__lead">
            A curated set of projects across cloud deployment, systems, blockchain,
            security, and practical software engineering.
          </p>
          <p className="scene-hero__meta">
            Curated work / case studies, repos, systems, security, blockchain
          </p>
        </div>
      </section>

      <ProjectsDirectory projects={projects} />
    </>
  );
}
