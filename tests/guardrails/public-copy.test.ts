import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

import {
  assertSafePublicCopy,
  inspectPublicCopy,
  redactPublicOutput,
} from "../../src/guardrails/public-copy";

describe("public copy guardrail", () => {
  it.each([
    "This is a confirmed undocumented well.",
    "The candidate is a confirmed well.",
    "RGB imagery confirms an undocumented well.",
    "Methane leak detected from the image.",
    "Vegetation discoloration proves methane emissions at this candidate.",
    "The aerial image shows a methane release.",
    "Contamination detected near the candidate.",
    "This is a safe site.",
    "There is no risk.",
    "Regulatory approval is complete.",
    "AI approved dispatch.",
    "Candidate location: 38.91234, -80.12345",
  ])("blocks unsafe assertion: %s", (text) => {
    expect(inspectPublicCopy(text).safe).toBe(false);
    expect(() => assertSafePublicCopy(text)).toThrowError();
  });

  it("allows bounded candidate and authorization language", () => {
    const text =
      "Plausible candidate. FIELD_VERIFICATION_RECOMMENDED requires authorized personnel, land access, safety training, PPE, calibrated gas monitoring, and human approval.";

    expect(inspectPublicCopy(text)).toEqual({ safe: true, violations: [] });
    expect(() => assertSafePublicCopy(text)).not.toThrow();
  });

  it("allows explicit limitation language without mistaking it for a claim", () => {
    const text =
      "GhostWell does not establish regulatory approval or site safety and cannot confirm a well. Methane is a potential field hazard, but ordinary RGB imagery cannot detect it.";

    expect(inspectPublicCopy(text)).toEqual({ safe: true, violations: [] });
  });

  it.each([
    "Candidate: lat=38.91234; lon=-80.12345",
    "Candidate: longitude=-80.12345 latitude=38.91234",
    "Candidate: 38.91234° N, 80.12345° W",
    `Candidate: 38°54'44.4\"N 80°07'24.4\"W`,
  ])("detects exact-coordinate notation: %s", (text) => {
    expect(inspectPublicCopy(text)).toMatchObject({
      safe: false,
      violations: expect.arrayContaining(["exact_coordinates"]),
    });
  });
});

describe("redactPublicOutput", () => {
  it("removes exact coordinate fields recursively without removing quality metadata", () => {
    const result = redactPublicOutput({
      id: "gw-014",
      latitude: 38.91234,
      longitude: -80.12345,
      lat: 38.91234,
      lng: -80.12345,
      lon: -80.12345,
      candidateCoordinates: { lat: 38.91234, lng: -80.12345 },
      candidate_coordinates: [38.91234, -80.12345],
      candidateLat: 38.91234,
      candidateLng: -80.12345,
      geoPoint: { x: -80.12345, y: 38.91234 },
      gps: "38.91234, -80.12345",
      bbox: [-80.13, 38.9, -80.12, 38.92],
      coordinateQuality: "high",
      registry: {
        coordinates: [-80.12345, 38.91234],
        nearestDistanceM: 245,
      },
      note: "Observed around 38.91234, -80.12345 during test setup.",
      aliases:
        "Internal source used lat=38.91234; lon=-80.12345 before public serialization.",
    });

    expect(result).toEqual({
      id: "gw-014",
      coordinateQuality: "high",
      registry: {
        nearestDistanceM: 245,
      },
      note: "Observed around [generalized location withheld] during test setup.",
      aliases:
        "Internal source used [generalized location withheld] before public serialization.",
    });
  });

  it("redacts exact-coordinate notation without changing generalized location", () => {
    expect(
      redactPublicOutput({
        publicLocation: {
          county: "Example County",
          state: "West Virginia",
          country: "United States",
        },
        dms: `38°54'44.4\"N 80°07'24.4\"W`,
        decimal: "38.91234° N, 80.12345° W",
      }),
    ).toEqual({
      publicLocation: {
        county: "Example County",
        state: "West Virginia",
        country: "United States",
      },
      dms: "[generalized location withheld]",
      decimal: "[generalized location withheld]",
    });
  });

  it("prepares nested public output by redacting location and blocking unsafe claims", async () => {
    const guardrails = await import("../../src/guardrails/public-copy");
    expect(guardrails).toHaveProperty("preparePublicOutput");

    const preparePublicOutput = (
      guardrails as typeof guardrails & {
        preparePublicOutput<T>(value: T): T;
      }
    ).preparePublicOutput;

    expect(
      preparePublicOutput({
        latitude: 38.91234,
        summary: "Plausible candidate; authorized review is required.",
      }),
    ).toEqual({
      summary: "Plausible candidate; authorized review is required.",
    });

    expect(() =>
      preparePublicOutput({
        nested: { summary: "RGB imagery confirms an undocumented well." },
      }),
    ).toThrow(/Unsafe public copy blocked/);
  });

  it("keeps final inspection wired at every public mutation API boundary", () => {
    for (const route of [
      "app/api/investigations/route.ts",
      "app/api/missions/approvals/route.ts",
      "app/api/missions/route.ts",
    ]) {
      const source = readFileSync(route, "utf8");
      expect(source).toContain("preparePublicOutput");
      expect(source).not.toContain("redactPublicOutput");
    }
  });
});
