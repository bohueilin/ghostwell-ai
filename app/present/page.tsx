import { PresentationController } from "@/components/presentation/PresentationController";
import { getDiscoveryRoute } from "@/src/content/discovery";
import { createPageMetadata } from "@/src/lib/metadata";

export const metadata = createPageMetadata(getDiscoveryRoute("/present"));

export default function PresentPage() {
  return <PresentationController />;
}
