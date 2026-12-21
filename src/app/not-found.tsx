import { pageMetadata } from "@/data/metadata";
import Link from "next/link";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";

export const metadata = pageMetadata({
  path: "/404.html",
  title: "Page not found",
  description: "The requested page could not be found.",
  noIndex: true,
  canonicalPath: null,
});

export default function NotFound() {
  return (
    <InteriorPage>
      <InteriorHeading title="404">
        <p className="interior-deck">This page could not be found. <Link href="/" prefetch={false}>Back to home</Link>.</p>
      </InteriorHeading>
    </InteriorPage>
  );
}
