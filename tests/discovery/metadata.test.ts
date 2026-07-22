import { access } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

import robots from "../../app/robots";
import sitemap from "../../app/sitemap";
import { GET as getAiSummary } from "../../app/ai-summary.json/route";
import { GET as getLlmsText } from "../../app/llms.txt/route";
import {
  DISCOVERY,
  HOME_STRUCTURED_DATA,
  resolveCanonicalOrigin,
} from "../../src/content/discovery";
import { inspectPublicCopy } from "../../src/guardrails/public-copy";
import {
  createCaseMetadata,
  createPageMetadata,
  serializeStructuredData,
} from "../../src/lib/metadata";

const CANONICAL_ORIGIN = "https://ghostwell-ai.bohueilin.chatgpt.site";
const PUBLIC_PATHS = [
  "/",
  "/investigate",
  "/method",
  "/impact",
  "/build-with-codex",
  "/present",
  "/case/gw-strong-candidate",
  "/case/gw-documented-duplicate",
  "/case/gw-aerial-confounder",
  "/case/gw-poor-modern-imagery",
  "/case/gw-negative-control",
  "/case/gw-disagreement",
] as const;

function metadataTitle(
  metadata: ReturnType<typeof createPageMetadata>,
): string {
  const title = metadata.title;
  if (typeof title === "object" && title !== null && "absolute" in title) {
    return String(title.absolute);
  }
  return String(title);
}

function metadataCanonical(
  metadata: ReturnType<typeof createPageMetadata>,
): string {
  const canonical = metadata.alternates?.canonical;
  return canonical instanceof URL ? canonical.toString() : String(canonical);
}

describe("canonical discovery contract", () => {
  it("uses the public HTTPS fallback for unsafe configured origins", () => {
    expect(resolveCanonicalOrigin(undefined)).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("not-a-url")).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("http://ghostwell.example")).toBe(
      CANONICAL_ORIGIN,
    );
    expect(resolveCanonicalOrigin("https://ghostwell.example/path")).toBe(
      CANONICAL_ORIGIN,
    );
    expect(
      resolveCanonicalOrigin("https://ghostwell.example/?token=secret"),
    ).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("https://localhost:3000")).toBe(
      CANONICAL_ORIGIN,
    );
    expect(resolveCanonicalOrigin("https://localhost.")).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("https://[::1]")).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("https://0.0.0.0")).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("https://127.0.0.2")).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("https://0177.0.0.1")).toBe(CANONICAL_ORIGIN);
    expect(resolveCanonicalOrigin("https://ghostwell.example/")).toBe(
      "https://ghostwell.example",
    );
  });

  it("defines exactly twelve unique public routes and no API or query route", () => {
    expect(DISCOVERY.publicRoutes.map((route) => route.path)).toEqual(
      PUBLIC_PATHS,
    );
    expect(
      new Set(DISCOVERY.publicRoutes.map((route) => route.title)).size,
    ).toBe(12);
    expect(
      new Set(DISCOVERY.publicRoutes.map((route) => route.description)).size,
    ).toBe(12);
    expect(JSON.stringify(DISCOVERY.publicRoutes)).not.toMatch(
      /localhost|\/api\/|[?&](?:runId|missionId)=/i,
    );
  });

  it("creates complete absolute metadata without duplicating the homepage brand", async () => {
    const route = DISCOVERY.publicRoutes[0];
    const metadata = createPageMetadata(route);

    expect(metadataTitle(metadata)).toBe(
      "GhostWell AI — Find what the map forgot.",
    );
    expect(metadataTitle(metadata).match(/GhostWell AI/g)).toHaveLength(1);
    expect(metadataCanonical(metadata)).toBe(`${CANONICAL_ORIGIN}/`);
    expect(metadata.openGraph?.url?.toString()).toBe(`${CANONICAL_ORIGIN}/`);
    expect(metadata.openGraph?.title).toBe(metadataTitle(metadata));
    expect(metadata.openGraph?.description).toBe(route.description);
    expect(metadata.openGraph?.images).toEqual([
      expect.objectContaining({
        url: `${CANONICAL_ORIGIN}/visuals/open-graph-v3.png`,
        alt: route.imageAlt,
      }),
    ]);
    expect(metadata.twitter).toEqual(
      expect.objectContaining({
        card: "summary_large_image",
        title: metadataTitle(metadata),
        description: route.description,
        images: [`${CANONICAL_ORIGIN}/visuals/open-graph-v3.png`],
      }),
    );
    await expect(
      access(path.join(process.cwd(), "public/visuals/open-graph-v3.png")),
    ).resolves.toBeUndefined();
  });

  it("derives case metadata from a validated public case id only", () => {
    const metadata = createCaseMetadata("gw-strong-candidate");

    expect(metadataCanonical(metadata)).toBe(
      `${CANONICAL_ORIGIN}/case/gw-strong-candidate`,
    );
    expect(metadata.description).toMatch(
      /^Synthetic, generalized demonstration\./,
    );
    expect(JSON.stringify(metadata)).not.toMatch(
      /run-secret|mission-secret|runId|missionId|\?/i,
    );
    expect(() =>
      createCaseMetadata(
        "gw-strong-candidate?runId=run-secret&missionId=mission-secret",
      ),
    ).toThrow(/unknown public case/i);
  });

  it("serializes adversarial structured data without permitting script escape", () => {
    const payload = {
      value: "</script><script>alert(1)</script><>&\u2028\u2029",
    };

    const serialized = serializeStructuredData(payload);

    expect(serialized).not.toContain("</script>");
    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain(">");
    expect(serialized).not.toContain("&");
    expect(serialized).not.toContain("\u2028");
    expect(serialized).not.toContain("\u2029");
    expect(JSON.parse(serialized)).toEqual(payload);
  });

  it("keeps one supported JSON-LD graph in parity with the visible FAQ", () => {
    expect(DISCOVERY.faq).toHaveLength(6);
    expect(HOME_STRUCTURED_DATA).toEqual(
      expect.objectContaining({ "@context": "https://schema.org" }),
    );

    const graph = HOME_STRUCTURED_DATA["@graph"];
    expect(graph.map((node) => node["@type"])).toEqual([
      "WebSite",
      "SoftwareApplication",
      "FAQPage",
    ]);
    const faqNode = graph[2];
    expect(faqNode).toEqual(
      expect.objectContaining({
        "@type": "FAQPage",
        mainEntity: DISCOVERY.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }),
    );
    expect(JSON.stringify(HOME_STRUCTURED_DATA)).not.toMatch(
      /"(?:aggregateRating|review|offers|award|customer)"\s*:/i,
    );
  });

  it("publishes an API-excluding robots policy and the exact public sitemap", () => {
    expect(robots()).toEqual({
      rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
      sitemap: `${CANONICAL_ORIGIN}/sitemap.xml`,
      host: CANONICAL_ORIGIN,
    });
    expect(sitemap().map((entry) => new URL(entry.url).pathname)).toEqual(
      PUBLIC_PATHS,
    );
    expect(sitemap()).toHaveLength(12);
    expect(JSON.stringify(sitemap())).not.toMatch(/localhost|\/api\/|\?/i);
  });

  it("serves safe, versioned machine summaries with honest mode boundaries", async () => {
    const [llmsResponse, summaryResponse] = await Promise.all([
      getLlmsText(),
      getAiSummary(),
    ]);

    expect(llmsResponse.headers.get("content-type")).toMatch(
      /^text\/plain; charset=utf-8$/i,
    );
    expect(summaryResponse.headers.get("content-type")).toMatch(
      /^application\/json/i,
    );

    const llms = await llmsResponse.text();
    const summary = await summaryResponse.json();
    const machineOutput = `${llms}\n${JSON.stringify(summary)}`;

    expect(llms).toContain(DISCOVERY.summary);
    expect(llms).toContain(DISCOVERY.trustInvariant);
    expect(llms).toContain("Recorded Demo");
    expect(llms).toContain("Live GPT-5.6");
    expect(summary).toEqual(
      expect.objectContaining({
        schemaVersion: "ghostwell-ai-summary-v1",
        strongestDisposition: "FIELD_VERIFICATION_RECOMMENDED",
        publicRoutes: DISCOVERY.publicRoutes,
      }),
    );
    expect(inspectPublicCopy(machineOutput)).toEqual({
      safe: true,
      violations: [],
    });
    expect(machineOutput).not.toMatch(
      /localhost|runId|missionId|approval identity|authority source|completed authorization|aggregateRating|offers|awards|customers|field results/i,
    );
  });
});
