import { describe, expect, it } from "vitest";

import type {
  AerialFinding,
  MapFinding,
  RegistryResult,
  SkepticFinding,
} from "../../src/domain/types";
import { evaluateRunGate } from "../../src/server/runs/gate-adapter";

const mapFinding: MapFinding = {
  status: "completed",
  imageQuality: "good",
  symbolClassification: "LIKELY_WELL_SYMBOL",
  confidenceScore: 0.88,
  symbolDescription: "A mapped circular symbol is visible.",
  adjacentMapContext: "The symbol is near a historical access track.",
  strongestAmbiguity: "The mark may represent another mapped utility.",
  abstentionReason: null,
  evidence: [
    {
      id: "evidence-map",
      sourceId: "source-map",
      observation: "A symbol is visible in the assigned historical crop.",
      strength: "strong",
    },
  ],
};

const aerialFinding: AerialFinding = {
  status: "completed",
  imageQuality: "fair",
  candidateScore: 0.72,
  visibleSurfaceCues: ["A compact circular surface feature is visible."],
  landUseContext: "Mixed rural land use.",
  confounders: ["Drainage feature"],
  strongestAlternativeExplanation: "A utility or drainage feature.",
  abstentionReason: null,
  evidence: [
    {
      id: "evidence-aerial",
      sourceId: "source-aerial",
      observation: "A compact feature is visible in the modern crop.",
      strength: "moderate",
    },
  ],
};

const registryResult: RegistryResult = {
  sourceId: "source-registry",
  sourceName: "Generalized registry test subset",
  snapshotDate: "2026-07-20",
  nearestRecordDistanceM: 312,
  recordsWithin100M: 0,
  recordsWithin500M: 1,
  coordinateQuality: "high",
  relationship: "NO_DOCUMENTED_MATCH_WITHIN_100M",
};

const skepticFinding: SkepticFinding = {
  status: "completed",
  verdict: "PLAUSIBLE_CANDIDATE",
  strongestNonWellAlternative: "A utility access point.",
  contradictoryEvidence: [],
  missingEvidence: ["No authorized field observation is available."],
  anchoringRisk: "Reviewers may anchor on circular geometry.",
  recommendedNextCheck: "Authorized field verification under program rules.",
  confidence: 0.59,
  reviewedSourceIds: ["source-map", "source-aerial", "source-registry"],
};

const completedRun = {
  id: "run-001",
  caseId: "case-001",
  mapFinding,
  aerialFinding,
  registryResult,
  skepticFinding,
};

function sourceCountRule(result: ReturnType<typeof evaluateRunGate>) {
  return result.rules.find(({ ruleId }) => ruleId === "G-01");
}

describe("evaluateRunGate", () => {
  it("counts every completed specialist plus the registry as independent sources", () => {
    const result = evaluateRunGate({
      run: completedRun,
      evaluatedAt: "2026-07-20T23:45:00.000Z",
    });

    expect(result.disposition).toBe("FIELD_VERIFICATION_RECOMMENDED");
    expect(sourceCountRule(result)).toMatchObject({
      status: "passed",
      observedValue: 3,
    });
  });

  it("does not count a non-completed specialist as an independent source", () => {
    const result = evaluateRunGate({
      run: {
        ...completedRun,
        aerialFinding: {
          ...aerialFinding,
          status: "abstained",
          abstentionReason: "The recorded modern image is insufficient.",
        },
      },
      evaluatedAt: "2026-07-20T23:45:00.000Z",
    });

    expect(result.disposition).toBe("DESK_REVIEW");
    expect(sourceCountRule(result)).toMatchObject({
      status: "passed",
      observedValue: 2,
    });
  });

  it("routes a map-specialist timeout to desk review, never rejection", () => {
    const result = evaluateRunGate({
      run: {
        ...completedRun,
        mapFinding: {
          ...mapFinding,
          status: "unavailable",
          confidenceScore: 0,
          abstentionReason: "The bounded live map analysis was unavailable.",
        },
      },
      evaluatedAt: "2026-07-20T23:45:00.000Z",
    });

    expect(result.disposition).toBe("DESK_REVIEW");
    expect(sourceCountRule(result)).toMatchObject({ observedValue: 2 });
  });

  it("fails the independent-source rule when only the registry remains", () => {
    const result = evaluateRunGate({
      run: {
        ...completedRun,
        mapFinding: { ...mapFinding, status: "unavailable" },
        aerialFinding: { ...aerialFinding, status: "abstained" },
      },
      evaluatedAt: "2026-07-20T23:45:00.000Z",
    });

    expect(result.disposition).toBe("DESK_REVIEW");
    expect(sourceCountRule(result)).toMatchObject({
      status: "failed",
      observedValue: 1,
    });
  });
});
