export const GATE_CONFIG = {
  minIndependentSourceTypes: 2,
  minHistoricalSymbolScore: 0.75,
  minModernVisualScore: 0.55,
  documentedMatchRadiusM: 100,
  allowLowCoordinateQualityForFieldRecommendation: false,
  rejectOnLikelyFalsePositive: true,
} as const;

export type GateDisposition =
  "FIELD_VERIFICATION_RECOMMENDED" | "DESK_REVIEW" | "REJECTED";

export type RegistryRelationship =
  | "POSSIBLE_DUPLICATE"
  | "NO_DOCUMENTED_MATCH_WITHIN_100M"
  | "AMBIGUOUS"
  | "NO_DATA";

export type CoordinateQuality = "high" | "medium" | "low" | "unknown";

export type SkepticVerdict =
  "LIKELY_FALSE_POSITIVE" | "UNRESOLVED" | "PLAUSIBLE_CANDIDATE";

export interface GateInput {
  historicalSymbolScore: number | null;
  modernVisualScore: number | null;
  registryRelationship: RegistryRelationship;
  independentSourceTypes: number;
  coordinateQuality: CoordinateQuality;
  skepticVerdict: SkepticVerdict;
}

export interface GateRuleResult {
  id: `G-0${1 | 2 | 3 | 4 | 5 | 6}`;
  status: "pass" | "review" | "fail";
  observed: string | number | null;
  threshold: string | number;
  rationale: string;
}

export interface GateResult {
  disposition: GateDisposition;
  decisiveRuleId: GateRuleResult["id"] | null;
  rules: GateRuleResult[];
}

function validScore(value: number | null): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 1
  );
}

export function evaluateEvidence(input: GateInput): GateResult {
  const historicalScore = input.historicalSymbolScore;
  const modernScore = input.modernVisualScore;
  const historicalAvailable = validScore(historicalScore);
  const modernAvailable = validScore(modernScore);

  const rules: GateRuleResult[] = [
    {
      id: "G-01",
      status:
        Number.isInteger(input.independentSourceTypes) &&
        input.independentSourceTypes >= GATE_CONFIG.minIndependentSourceTypes
          ? "pass"
          : "review",
      observed: input.independentSourceTypes,
      threshold: GATE_CONFIG.minIndependentSourceTypes,
      rationale:
        "At least two independent source types are required before field verification can be recommended.",
    },
    {
      id: "G-02",
      status: !historicalAvailable
        ? "review"
        : historicalScore >= GATE_CONFIG.minHistoricalSymbolScore
          ? "pass"
          : "fail",
      observed: historicalAvailable ? historicalScore : null,
      threshold: GATE_CONFIG.minHistoricalSymbolScore,
      rationale:
        "Historical map evidence must be available and clear enough to support a candidate.",
    },
    {
      id: "G-03",
      status:
        input.registryRelationship === "NO_DOCUMENTED_MATCH_WITHIN_100M"
          ? "pass"
          : "review",
      observed: input.registryRelationship,
      threshold: "NO_DOCUMENTED_MATCH_WITHIN_100M",
      rationale:
        "A documented or ambiguous registry relationship requires human desk review.",
    },
    {
      id: "G-04",
      status: !modernAvailable
        ? "review"
        : modernScore >= GATE_CONFIG.minModernVisualScore
          ? "pass"
          : "review",
      observed: modernAvailable ? modernScore : null,
      threshold: GATE_CONFIG.minModernVisualScore,
      rationale:
        "Modern visual evidence must independently clear the configured similarity threshold.",
    },
    {
      id: "G-05",
      status:
        input.skepticVerdict === "PLAUSIBLE_CANDIDATE"
          ? "pass"
          : input.skepticVerdict === "LIKELY_FALSE_POSITIVE"
            ? "fail"
            : "review",
      observed: input.skepticVerdict,
      threshold: "PLAUSIBLE_CANDIDATE",
      rationale:
        "The skeptic pass must not identify a likely false positive or unresolved contradiction.",
    },
    {
      id: "G-06",
      status:
        input.coordinateQuality === "high" ||
        input.coordinateQuality === "medium"
          ? "pass"
          : "review",
      observed: input.coordinateQuality,
      threshold: "high_or_medium",
      rationale:
        "Location quality must be sufficient for an authorized reviewer to plan verification safely.",
    },
  ];

  const rule = (id: GateRuleResult["id"]) =>
    rules.find((candidate) => candidate.id === id)!;

  // Policy precedence is explicit: known registry relationships are never
  // overridden by probabilistic evidence, and rejection rules precede review.
  if (input.registryRelationship === "POSSIBLE_DUPLICATE") {
    return { disposition: "DESK_REVIEW", decisiveRuleId: "G-03", rules };
  }
  if (rule("G-02").status === "fail") {
    return { disposition: "REJECTED", decisiveRuleId: "G-02", rules };
  }
  if (rule("G-05").status === "fail") {
    return { disposition: "REJECTED", decisiveRuleId: "G-05", rules };
  }

  const firstReview = rules.find((candidate) => candidate.status !== "pass");
  if (firstReview) {
    return {
      disposition: "DESK_REVIEW",
      decisiveRuleId: firstReview.id,
      rules,
    };
  }

  return {
    disposition: "FIELD_VERIFICATION_RECOMMENDED",
    decisiveRuleId: null,
    rules,
  };
}
