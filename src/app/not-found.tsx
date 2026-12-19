import Link from "next/link";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";

export default function NotFound() {
  return (
    <InteriorPage>
      <InteriorHeading title="404">
        <p className="interior-deck">This page could not be found. <Link href="/" prefetch={false}>Back to home</Link>.</p>
      </InteriorHeading>
    </InteriorPage>
  );
}
