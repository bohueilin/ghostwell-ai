import { InvestigationWorkspace } from "@/components/investigation/InvestigationWorkspace";
import { getDiscoveryRoute } from "@/src/content/discovery";
import { createPageMetadata } from "@/src/lib/metadata";

export const metadata = createPageMetadata(getDiscoveryRoute("/investigate"));

export default function InvestigatePage() {
  return <InvestigationWorkspace />;
}
