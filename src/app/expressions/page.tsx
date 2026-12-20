import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";

export const metadata = pageMetadata({
  path: "/expressions/",
  title: "Expressions",
  description: "Find creative coding experiments in Playground and essays in Writing.",
  canonicalPath: "/playground/",
  noIndex: true,
});

export default function ExpressionsPage() {
  return (
    <InteriorPage>
      <InteriorHeading title="Expressions">
        <p className="interior-deck">Experiments now live in the <Link href="/playground/">Playground</Link>. Essays and notes are in <Link href="/blog/">Writing</Link>.</p>
      </InteriorHeading>
    </InteriorPage>
  );
}
