"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ExpandableSectionProps = {
  className: string;
  id?: string;
  closedLabel: string;
  openLabel: string;
  children: ReactNode;
};

export function ExpandableSection({ className, id, closedLabel, openLabel, children }: ExpandableSectionProps) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const bottom = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (bottom.current) bottom.current.hidden = false;
  }, []);

  function collapse() {
    if (!details.current || !summary.current) return;
    details.current.open = false;
    summary.current.focus({ preventScroll: true });
    summary.current.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  return (
    <details className={`${className} expandable-section`} id={id} ref={details}>
      <summary ref={summary}>
        <span className="expandable-section__closed">{closedLabel}</span>
        <span className="expandable-section__open">{openLabel}</span>
      </summary>
      {children}
      <button className="expandable-section__collapse" type="button" ref={bottom} onClick={collapse} hidden>
        {openLabel}
      </button>
    </details>
  );
}
