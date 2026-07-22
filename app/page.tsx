import { DiscoveryFaq } from "@/components/discovery/DiscoveryFaq";
import { StructuredData } from "@/components/discovery/StructuredData";
import { CinematicHero } from "@/components/home/CinematicHero";
import { OperatingModel } from "@/components/home/OperatingModel";
import { WorkedCasePreview } from "@/components/home/WorkedCasePreview";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import {
  HOME_STRUCTURED_DATA,
  getDiscoveryRoute,
} from "@/src/content/discovery";
import { createPageMetadata } from "@/src/lib/metadata";

export const metadata = createPageMetadata(getDiscoveryRoute("/"));

export default function Home() {
  return (
    <main className="home-page" id="main-content">
      <StructuredData value={HOME_STRUCTURED_DATA} />
      <div className="judge-hero-shell">
        <SiteHeader tone="dark" />
        <CinematicHero />
      </div>
      <OperatingModel />
      <WorkedCasePreview />
      <DiscoveryFaq />
      <SiteFooter />
    </main>
  );
}
