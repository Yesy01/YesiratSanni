import { ExpandableSection } from "./ExpandableSection";
import type { CaseStudy } from "@/data/work";

export function CaseStudyDetails({ study }: { study: CaseStudy }) {
  return (
    <ExpandableSection
      className="case-study"
      closedLabel={`Read case study: ${study.title}`}
      openLabel="Collapse case study"
    >
      <dl>
        {study.sections.map(({ label, text }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </ExpandableSection>
  );
}
