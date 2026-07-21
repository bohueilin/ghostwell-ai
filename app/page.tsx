import type { Metadata } from "next";
import { CinematicHero } from "@/components/home/CinematicHero";
import { OperatingModel } from "@/components/home/OperatingModel";
import { WorkedCasePreview } from "@/components/home/WorkedCasePreview";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";

export const metadata: Metadata = {
  title: "GhostWell AI — Find what the map forgot.",
};

export default function Home() {
  return (
    <main className="home-page" id="main-content">
      <div className="judge-hero-shell">
        <SiteHeader tone="dark" />
        <CinematicHero />
      </div>
      <OperatingModel />
      <WorkedCasePreview />
      <SiteFooter />
    </main>
  );
}
