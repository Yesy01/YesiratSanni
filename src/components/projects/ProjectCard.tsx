import type { ProjectProof, ProjectSummary } from "@/data/projects";

type ViewMode = "grid" | "list";

type ProjectCardProps = {
  project: ProjectSummary;
  mode: ViewMode;
};

function ProofChip({ proof }: { proof: ProjectProof }) {
  const label = proof.value ? `${proof.kind}: ${proof.value}` : proof.label;

  if (!proof.href) {
    return <li className="proof-chip">{label}</li>;
  }

  return (
    <li className="proof-chip">
      <a href={proof.href} target="_blank" rel="noreferrer">
        {proof.label}
      </a>
    </li>
  );
}

function statusLabel(status: ProjectSummary["status"]) {
  if (status === "in-progress") {
    return "In progress";
  }
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function ProjectCard({ project, mode }: ProjectCardProps) {
  return (
    <article className={`project-card project-card--${mode}`}>
      <div className="project-card__content">
        <div className="project-card__meta">
          <span className="mono-label">{project.category}</span>
          <span className={`status-pill status-pill--${project.status}`}>
            {statusLabel(project.status)}
          </span>
        </div>

        <div className="project-card__headline">
          <h3>{project.title}</h3>
          <p>{project.problem}</p>
        </div>

        <p className="project-card__excerpt">{project.excerpt}</p>
        <p className="project-card__outcome">{project.outcome}</p>
      </div>

      <div className="project-card__rail">
        <ul className="proof-strip">
          {project.proofs.map((proof) => (
            <ProofChip key={`${project.slug}-${proof.kind}-${proof.label}`} proof={proof} />
          ))}
        </ul>

        <p className="project-stack">
          <span className="mono-label">Stack</span>
          <span>{project.stack.join(" / ")}</span>
        </p>
      </div>
    </article>
  );
}
