import type { ProjectProof } from "@/data/projects";

export function EvidenceLinks({ proofs }: { proofs: readonly ProjectProof[] }) {
  const available = proofs.filter(({ availability }) => availability !== "unavailable");
  if (!available.length) return null;
  return (
    <ul className="evidence-links" aria-label="Project evidence" role="list">
      {available.map(({ href, label, value, kind }) => (
        <li key={`${kind}-${label}`}>
          {href ? (
            <a href={href}>{label} <span aria-hidden="true">↗</span></a>
          ) : <span>{value ?? label}</span>}
        </li>
      ))}
    </ul>
  );
}
