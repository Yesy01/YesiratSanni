import type { Metadata } from "next";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";

export const metadata: Metadata = {
  title: "Podcast",
  robots: { index: false, follow: true },
};

export default function PodcastPage() {
  return (
    <InteriorPage>
      <InteriorHeading title="Podcast">
        <p className="interior-deck">Coming soon.</p>
      </InteriorHeading>
    </InteriorPage>
  );
}
