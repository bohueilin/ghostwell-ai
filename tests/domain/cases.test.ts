import { describe, expect, it } from "vitest";

import { toPublicCase, toPublicCaseSummary } from "../../src/domain/cases";

const serverCase = {
  id: "case-001",
  title: "Generalized demo case",
  summary: "A candidate assembled for deterministic investigation.",
  archetype: "historical-symbol-modern-cue",
  publicLocation: {
    county: "Example County",
    state: "Pennsylvania",
    country: "United States",
  },
  provenance: [
    {
      sourceId: "source-map",
      sourceName: "Historical map derivative",
      sourceUrl: "https://example.test/source-map",
      acquisitionDate: "2026-07-20",
      accessedAt: "2026-07-20",
      licenseOrUsageNote: "Curated synthetic demo derivative.",
      assetType: "historical_map",
      provenanceLabel: "Curated derivative",
    },
  ],
  assets: [
    {
      id: "asset-map",
      sourceId: "source-map",
      assetType: "historical_map",
      uri: "/demo/case-001/map.png",
      mediaType: "image/png",
      altText: "Historical map crop for a generalized candidate.",
    },
  ],
  candidateCoordinates: { latitude: 40.123456, longitude: -79.654321 },
} as const;

describe("public case serializers", () => {
  it("removes exact coordinates from the server case shape", () => {
    const publicCase = toPublicCase(serverCase);

    expect(publicCase).not.toHaveProperty("candidateCoordinates");
    expect(JSON.stringify(publicCase)).not.toMatch(/40\.123456|-79\.654321/);
    expect(publicCase.publicLocation).toEqual({
      county: "Example County",
      state: "Pennsylvania",
      country: "United States",
    });
  });

  it("creates a bounded public list summary", () => {
    expect(toPublicCaseSummary(toPublicCase(serverCase))).toEqual({
      id: "case-001",
      title: "Generalized demo case",
      summary: "A candidate assembled for deterministic investigation.",
      archetype: "historical-symbol-modern-cue",
      publicLocation: {
        county: "Example County",
        state: "Pennsylvania",
        country: "United States",
      },
    });
  });
});
