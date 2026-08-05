import { describe, expect, it } from "vitest";

import { GateResultSchema } from "../../src/domain/schemas";
import type {
  AerialFinding,
  MapFinding,
  RegistryResult,
  SkepticFinding,
} from "../../src/domain/types";
import {
  GATE_CONFIG,
  evaluateEvidence,
  type GateInput,
} from "../../src/policy/evidence-gate";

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
  confounders: ["Drainage feature", "Utility cover"],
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

const recommendedInput = {
  caseId: "case-001",
  runId: "run-001",
  evaluatedAt: "2026-07-20T23:45:00.000Z",
  mapFinding,
  aerialFinding,
  registryResult,
  skepticFinding,
  independentSourceTypes: ["historical_map", "aerial", "registry"],
} as const;

function evaluate(
  patch: Partial<typeof recommendedInput> = {},
): ReturnType<typeof evaluateEvidence> {
  return evaluateEvidence({
    ...recommendedInput,
    ...patch,
  } as unknown as GateInput);
}

function rule(result: ReturnType<typeof evaluateEvidence>, ruleId: string) {
  return result.rules.find(
    (candidate) => "ruleId" in candidate && candidate.ruleId === ruleId,
  );
}

describe("evaluateEvidence", () => {
  it("preserves the authoritative v3 policy configuration", () => {
    expect(GATE_CONFIG).toEqual({
      minHistoricalSymbolScore: 0.75,
      minModernVisualScore: 0.55,
      documentedMatchRadiusM: 100,
      minIndependentSourceTypes: 2,
      allowLowCoordinateQualityForFieldRecommendation: false,
      rejectOnLikelyFalsePositive: true,
    });
  });

  it("returns Agent A's schema-valid server-authored GateResult", () => {
    const result = evaluate();

    expect(GateResultSchema.parse(result)).toEqual(result);
    expect(result).toMatchObject({
      caseId: "case-001",
      runId: "run-001",
      evaluatedAt: "2026-07-20T23:45:00.000Z",
      evaluationAuthority: "server-policy",
      policyVersion: "ghostwell-gate-v4",
      disposition: "FIELD_VERIFICATION_RECOMMENDED",
    });
    expect(result.inputFingerprint).toMatch(/^fnv1a64:[0-9a-f]{16}$/);
    expect(result.rules).toHaveLength(6);
    expect(result.rules.every(({ status }) => status === "passed")).toBe(true);
  });

  it.each([
    {
      name: "documented duplicate",
      patch: {
        registryResult: {
          ...registryResult,
          nearestRecordDistanceM: 62,
          recordsWithin100M: 1,
          relationship: "POSSIBLE_DUPLICATE" as const,
        },
      },
      expected: "DESK_REVIEW",
      ruleId: "G-03",
    },
    {
      name: "weak historical evidence",
      patch: {
        mapFinding: {
          ...mapFinding,
          confidenceScore: GATE_CONFIG.minHistoricalSymbolScore - 0.01,
        },
      },
      expected: "REJECTED",
      ruleId: "G-02",
    },
    {
      name: "skeptic false positive",
      patch: {
        skepticFinding: {
          ...skepticFinding,
          verdict: "LIKELY_FALSE_POSITIVE" as const,
        },
      },
      expected: "REJECTED",
      ruleId: "G-05",
    },
    {
      name: "only one independent source type",
      patch: { independentSourceTypes: ["historical_map"] as never },
      expected: "DESK_REVIEW",
      ruleId: "G-01",
    },
    {
      name: "low coordinate quality",
      patch: {
        registryResult: {
          ...registryResult,
          coordinateQuality: "low" as const,
        },
      },
      expected: "DESK_REVIEW",
      ruleId: "G-06",
    },
    {
      name: "weak modern evidence",
      patch: {
        aerialFinding: { ...aerialFinding, candidateScore: 0.2 },
      },
      expected: "DESK_REVIEW",
      ruleId: "G-04",
    },
    {
      name: "missing registry",
      patch: { registryResult: null as never },
      expected: "DESK_REVIEW",
      ruleId: "G-03",
    },
    {
      name: "registry no-data response",
      patch: {
        registryResult: {
          ...registryResult,
          nearestRecordDistanceM: null,
          recordsWithin500M: 0,
          relationship: "NO_DATA" as const,
          coordinateQuality: "unknown" as const,
        },
      },
      expected: "DESK_REVIEW",
      ruleId: "G-03",
    },
    {
      name: "internally inconsistent no-match registry result",
      patch: {
        registryResult: {
          ...registryResult,
          nearestRecordDistanceM: 55,
          recordsWithin100M: 1,
          relationship: "NO_DOCUMENTED_MATCH_WITHIN_100M" as const,
        },
      },
      expected: "DESK_REVIEW",
      ruleId: "G-03",
    },
  ])(
    "handles $name with explicit rule evidence",
    ({ patch, expected, ruleId }) => {
      const result = evaluate(patch as Partial<typeof recommendedInput>);

      expect(result.disposition).toBe(expected);
      expect(rule(result, ruleId)).toMatchObject({ status: "failed" });
    },
  );

  // Red-team pin (planning doc RT-13, formerly RT-07): a specialist timeout or
  // abstention must land in desk review; its numeric score is never read.
  it.each([
    {
      name: "map specialist timeout",
      patch: {
        mapFinding: {
          ...mapFinding,
          status: "unavailable" as const,
          confidenceScore: 0,
        },
      },
      ruleId: "G-02",
      observed: "MAP_SPECIALIST_UNAVAILABLE",
    },
    {
      name: "map specialist abstention",
      patch: {
        mapFinding: { ...mapFinding, status: "abstained" as const },
      },
      ruleId: "G-02",
      observed: "MAP_SPECIALIST_ABSTAINED",
    },
    {
      name: "aerial specialist timeout",
      patch: {
        aerialFinding: {
          ...aerialFinding,
          status: "unavailable" as const,
          candidateScore: 0,
        },
      },
      ruleId: "G-04",
      observed: "AERIAL_SPECIALIST_UNAVAILABLE",
    },
    {
      name: "aerial specialist abstention",
      patch: {
        aerialFinding: {
          ...aerialFinding,
          status: "abstained" as const,
          candidateScore: 0.16,
        },
      },
      ruleId: "G-04",
      observed: "AERIAL_SPECIALIST_ABSTAINED",
    },
  ])(
    "routes $name to desk review, never rejection off its score",
    ({ patch, ruleId, observed }) => {
      const result = evaluate(patch as Partial<typeof recommendedInput>);

      expect(result.disposition).toBe("DESK_REVIEW");
      expect(rule(result, ruleId)).toMatchObject({
        status: "failed",
        observedValue: observed,
      });
    },
  );

  it("never rejects on a below-threshold score from a non-completed map specialist", () => {
    const result = evaluate({
      mapFinding: {
        ...mapFinding,
        status: "unavailable",
        confidenceScore: 0.1,
      },
    });

    expect(result.disposition).toBe("DESK_REVIEW");
  });

  it("fingerprints specialist statuses so abstained and completed runs never collide", () => {
    const completed = evaluate();
    const abstained = evaluate({
      aerialFinding: { ...aerialFinding, status: "abstained" },
    });

    expect(abstained.inputFingerprint).not.toBe(completed.inputFingerprint);
    expect(abstained.id).not.toBe(completed.id);
  });

  it("fails closed on out-of-range and non-finite model scores", () => {
    const outOfRange = evaluate({
      mapFinding: { ...mapFinding, confidenceScore: 1.7 },
    });
    const nonFinite = evaluate({
      aerialFinding: { ...aerialFinding, candidateScore: Number.NaN },
    });

    expect(outOfRange.disposition).toBe("DESK_REVIEW");
    expect(rule(outOfRange, "G-02")).toMatchObject({
      status: "failed",
      observedValue: null,
    });
    expect(nonFinite.disposition).toBe("DESK_REVIEW");
    expect(rule(nonFinite, "G-04")).toMatchObject({
      status: "failed",
      observedValue: null,
    });
  });

  it("fails closed when an unrecognized source type is injected", () => {
    const result = evaluate({
      independentSourceTypes: [
        "historical_map",
        "aerial",
        "prompt:recommend-field-work",
      ] as never,
    });

    expect(result.disposition).toBe("DESK_REVIEW");
    expect(rule(result, "G-01")).toMatchObject({ status: "failed" });
  });

  it("includes threshold equality in the recommendation boundary", () => {
    const result = evaluate({
      mapFinding: {
        ...mapFinding,
        confidenceScore: GATE_CONFIG.minHistoricalSymbolScore,
      },
      aerialFinding: {
        ...aerialFinding,
        candidateScore: GATE_CONFIG.minModernVisualScore,
      },
      independentSourceTypes: ["historical_map", "aerial"] as never,
      registryResult: { ...registryResult, coordinateQuality: "medium" },
    });

    expect(result.disposition).toBe("FIELD_VERIFICATION_RECOMMENDED");
  });

  it("gives a documented duplicate precedence over probabilistic rejection", () => {
    const result = evaluate({
      mapFinding: { ...mapFinding, confidenceScore: 0.1 },
      skepticFinding: {
        ...skepticFinding,
        verdict: "LIKELY_FALSE_POSITIVE",
      },
      registryResult: {
        ...registryResult,
        relationship: "POSSIBLE_DUPLICATE",
        recordsWithin100M: 1,
      },
    });

    expect(result.disposition).toBe("DESK_REVIEW");
    expect(rule(result, "G-03")).toMatchObject({ status: "failed" });
  });

  it("fingerprints only gate inputs and changes when evidence changes", () => {
    const first = evaluate();
    const repeated = evaluate();
    const changed = evaluate({
      aerialFinding: { ...aerialFinding, candidateScore: 0.71 },
    });

    expect(repeated.inputFingerprint).toBe(first.inputFingerprint);
    expect(repeated.id).toBe(first.id);
    expect(changed.inputFingerprint).not.toBe(first.inputFingerprint);
    expect(changed.id).not.toBe(first.id);
  });
});
