import { describe, expect, it } from "vitest";

import {
  assertSafePublicCopy,
  inspectPublicCopy,
  redactPublicOutput,
} from "../../src/guardrails/public-copy";

describe("public copy guardrail", () => {
  it.each([
    "This is a confirmed undocumented well.",
    "Methane leak detected from the image.",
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
      "GhostWell does not establish regulatory approval or site safety and cannot confirm a well.";

    expect(inspectPublicCopy(text)).toEqual({ safe: true, violations: [] });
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
      coordinateQuality: "high",
      registry: {
        coordinates: [-80.12345, 38.91234],
        nearestDistanceM: 245,
      },
      note: "Observed around 38.91234, -80.12345 during test setup.",
    });

    expect(result).toEqual({
      id: "gw-014",
      coordinateQuality: "high",
      registry: {
        nearestDistanceM: 245,
      },
      note: "Observed around [generalized location withheld] during test setup.",
    });
  });
});
