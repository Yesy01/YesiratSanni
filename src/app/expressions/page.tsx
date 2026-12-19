import type { Metadata } from "next";
import Link from "next/link";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";
import { siteUrl } from "../../../site.config.mjs";

export const metadata: Metadata = {
  title: "Expressions",
  alternates: { canonical: `${siteUrl.replace(/\/$/, "")}/playground/` },
  robots: { index: false, follow: true },
};

export default function ExpressionsPage() {
  return (
    <InteriorPage>
      <InteriorHeading title="Expressions">
        <p className="interior-deck">Experiments now live in the <Link href="/playground/">Playground</Link>. Essays and notes are in <Link href="/blog/">Writing</Link>.</p>
      </InteriorHeading>
    </InteriorPage>
  );
}
