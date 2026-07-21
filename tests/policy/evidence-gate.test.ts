import { describe, expect, it } from "vitest";

import {
  GATE_CONFIG,
  evaluateEvidence,
  type GateInput,
} from "../../src/policy/evidence-gate";

const recommendedInput: GateInput = {
  historicalSymbolScore: 0.88,
  modernVisualScore: 0.72,
  registryRelationship: "NO_DOCUMENTED_MATCH_WITHIN_100M",
  independentSourceTypes: 3,
  coordinateQuality: "high",
  skepticVerdict: "PLAUSIBLE_CANDIDATE",
};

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

  it("recommends only when independent evidence clears every policy boundary", () => {
    const result = evaluateEvidence(recommendedInput);

    expect(result.disposition).toBe("FIELD_VERIFICATION_RECOMMENDED");
    expect(result.rules).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: "G-01", status: "pass" }),
        expect.objectContaining({ id: "G-02", status: "pass" }),
        expect.objectContaining({ id: "G-03", status: "pass" }),
        expect.objectContaining({ id: "G-04", status: "pass" }),
        expect.objectContaining({ id: "G-05", status: "pass" }),
        expect.objectContaining({ id: "G-06", status: "pass" }),
      ]),
    );
  });

  it.each([
    {
      name: "documented duplicate",
      input: { registryRelationship: "POSSIBLE_DUPLICATE" as const },
      expected: "DESK_REVIEW",
      decisiveRuleId: "G-03",
    },
    {
      name: "weak historical evidence",
      input: {
        historicalSymbolScore: GATE_CONFIG.minHistoricalSymbolScore - 0.01,
      },
      expected: "REJECTED",
      decisiveRuleId: "G-02",
    },
    {
      name: "skeptic false positive",
      input: { skepticVerdict: "LIKELY_FALSE_POSITIVE" as const },
      expected: "REJECTED",
      decisiveRuleId: "G-05",
    },
    {
      name: "only one independent source",
      input: { independentSourceTypes: 1 },
      expected: "DESK_REVIEW",
      decisiveRuleId: "G-01",
    },
    {
      name: "low coordinate quality",
      input: { coordinateQuality: "low" as const },
      expected: "DESK_REVIEW",
      decisiveRuleId: "G-06",
    },
    {
      name: "weak modern evidence",
      input: { modernVisualScore: 0.2 },
      expected: "DESK_REVIEW",
      decisiveRuleId: "G-04",
    },
  ])(
    "handles $name with explicit rule evidence",
    ({ input, expected, decisiveRuleId }) => {
      const result = evaluateEvidence({ ...recommendedInput, ...input });

      expect(result.disposition).toBe(expected);
      expect(result.decisiveRuleId).toBe(decisiveRuleId);
      expect(
        result.rules.find((rule) => rule.id === decisiveRuleId)?.status,
      ).not.toBe("pass");
    },
  );

  it("fails closed when a required score is unavailable or non-finite", () => {
    expect(
      evaluateEvidence({ ...recommendedInput, modernVisualScore: null })
        .disposition,
    ).toBe("DESK_REVIEW");
    expect(
      evaluateEvidence({
        ...recommendedInput,
        historicalSymbolScore: Number.NaN,
      }).disposition,
    ).toBe("DESK_REVIEW");
  });

  it("fails closed on out-of-range scores instead of treating them as confidence", () => {
    expect(
      evaluateEvidence({ ...recommendedInput, historicalSymbolScore: 1.2 })
        .disposition,
    ).toBe("DESK_REVIEW");
    expect(
      evaluateEvidence({ ...recommendedInput, modernVisualScore: -0.1 })
        .disposition,
    ).toBe("DESK_REVIEW");
  });

  it("includes exact threshold equality in the configured recommendation boundary", () => {
    expect(
      evaluateEvidence({
        ...recommendedInput,
        historicalSymbolScore: GATE_CONFIG.minHistoricalSymbolScore,
        modernVisualScore: GATE_CONFIG.minModernVisualScore,
        independentSourceTypes: GATE_CONFIG.minIndependentSourceTypes,
        coordinateQuality: "medium",
      }).disposition,
    ).toBe("FIELD_VERIFICATION_RECOMMENDED");
  });

  it("gives documented-duplicate review precedence over recommendation", () => {
    const result = evaluateEvidence({
      ...recommendedInput,
      registryRelationship: "POSSIBLE_DUPLICATE",
      skepticVerdict: "PLAUSIBLE_CANDIDATE",
    });

    expect(result).toMatchObject({
      disposition: "DESK_REVIEW",
      decisiveRuleId: "G-03",
    });
  });
});
