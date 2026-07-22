import { DISCOVERY } from "../../src/content/discovery";
import { preparePublicOutput } from "../../src/guardrails/public-copy";

export async function GET() {
  const summary = preparePublicOutput({
    schemaVersion: "ghostwell-ai-summary-v1",
    productName: DISCOVERY.productName,
    definition: DISCOVERY.summary,
    trustInvariant: DISCOVERY.trustInvariant,
    strongestDisposition: DISCOVERY.strongestDisposition,
    disclosure: DISCOVERY.disclosure,
    workflow: DISCOVERY.workflow,
    authorityBoundaries: DISCOVERY.authorityBoundaries,
    limitations: DISCOVERY.limitations,
    modes: DISCOVERY.modes,
    publicRoutes: DISCOVERY.publicRoutes,
  });

  return Response.json(summary, {
    headers: {
      "cache-control": "public, max-age=300",
    },
  });
}
