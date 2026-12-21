import { pageMetadata } from "@/data/metadata";
import { identity } from "@/data/identity";
import { HomeContent } from "@/components/home/HomeContent";
import { HomeHero } from "@/components/home/HomeHero";

export const metadata = pageMetadata({
  path: "/",
  description: `Systems, people and possibilities. ${identity.compactName} is pursuing ${identity.academicProgramme}.`,
});

export default function Home() {
  return (
    <div className="homepage">
      <HomeHero />
      <HomeContent />
    </div>
  );
}
