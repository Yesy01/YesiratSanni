import { pageMetadata } from "@/data/metadata";
import { InteriorHeading, InteriorPage } from "@/components/editorial/InteriorPage";

export const metadata = pageMetadata({
  path: "/podcast/",
  title: "Podcast",
  description: "Podcast updates from Yesirat Sanni.",
  noIndex: true,
});

export default function PodcastPage() {
  return (
    <InteriorPage>
      <InteriorHeading title="Podcast">
        <p className="interior-deck">Coming soon.</p>
      </InteriorHeading>
    </InteriorPage>
  );
}
