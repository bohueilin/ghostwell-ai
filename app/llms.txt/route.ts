import { DISCOVERY } from "../../src/content/discovery";
import { assertSafePublicCopy } from "../../src/guardrails/public-copy";

function absolute(path: string): string {
  return new URL(path, `${DISCOVERY.canonicalOrigin}/`).toString();
}

function buildLlmsText(): string {
  const workflow = DISCOVERY.workflow
    .map((stage, index) => `${index + 1}. ${stage.name}: ${stage.description}`)
    .join("\n");
  const modes = DISCOVERY.modes
    .map((mode) => `- ${mode.name}: ${mode.description}`)
    .join("\n");
  const limitations = DISCOVERY.limitations
    .map((limitation) => `- ${limitation}`)
    .join("\n");
  const links = DISCOVERY.publicRoutes
    .map((route) => `- [${route.title}](${absolute(route.path)})`)
    .join("\n");

  return `# ${DISCOVERY.productName}\n\n> ${DISCOVERY.summary}\n\nCanonical site: ${DISCOVERY.canonicalOrigin}\n\n## Trust invariant\n\n${DISCOVERY.trustInvariant}\n\nStrongest machine disposition: ${DISCOVERY.strongestDisposition}.\n\n## Workflow\n\n${workflow}\n\n## Modes\n\n${modes}\n\n## Limitations\n\n${limitations}\n\n## Preferred public links\n\n${links}\n`;
}

export async function GET() {
  const body = buildLlmsText();
  assertSafePublicCopy(body);

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}
