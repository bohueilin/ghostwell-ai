import type { Metadata } from "next";
import { InvestigationWorkspace } from "@/components/investigation/InvestigationWorkspace";

export const metadata: Metadata = {
  title: "Investigation instrument",
  description:
    "Run the deterministic GhostWell Recorded Demo and inspect evidence, specialist boundaries, challenge, policy, authorization, and trace.",
};

export default function InvestigatePage() {
  return <InvestigationWorkspace />;
}
