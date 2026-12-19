import type { ReactNode } from "react";

export function InteriorPage({ children }: { children: ReactNode }) {
  return <div className="editorial-interior"><div className="editorial-shell">{children}</div></div>;
}

export function InteriorHeading({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <header className="interior-heading">
      <h1>{title}</h1>
      {children}
    </header>
  );
}
