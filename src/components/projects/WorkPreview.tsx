import Link from "next/link";
import { CaseStudyDetails } from "@/components/editorial/CaseStudyDetails";
import { EvidenceLinks } from "@/components/editorial/EvidenceLinks";
import { cvHref } from "@/data/cv";
import type { WorkEntry } from "@/data/work";

const statuses: Record<NonNullable<WorkEntry["status"]>, string> = {
  shipped: "Shipped",
  coursework: "Completed coursework",
  pilot: "Pilot",
  "in-progress": "In progress",
  archived: "Archived",
  completed: "Completed",
};

export function WorkPreview({ entry }: { entry: WorkEntry }) {
  return (
    <article className="work-preview" id={entry.slug}>
      <div>
        <h3>{entry.title}</h3>
        <p className="interior-meta">{[entry.context, entry.status && statuses[entry.status]].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="editorial-prose">
        <p>{entry.excerpt}</p>
        {entry.contribution && <p>{entry.contribution}</p>}
        {entry.proofs?.length ? <EvidenceLinks proofs={entry.proofs} /> : null}
        {entry.caseStudy && <CaseStudyDetails study={entry.caseStudy} />}
        {entry.experienceHref && <Link href={entry.experienceHref}>Related experience on About</Link>}
        {entry.cvReference && <a href={cvHref}>Related experience in my CV (PDF)</a>}
      </div>
    </article>
  );
}
