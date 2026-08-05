import { GateResultSchema } from "../domain/schemas";
import type { EvidenceGate, GateEvaluationInput } from "../domain/services";
import type {
  AssetType,
  GateDisposition,
  GateResult,
  GateRule,
  RegistryResult,
} from "../domain/types";

export const GATE_CONFIG = {
  minHistoricalSymbolScore: 0.75,
  minModernVisualScore: 0.55,
  documentedMatchRadiusM: 100,
  minIndependentSourceTypes: 2,
  allowLowCoordinateQualityForFieldRecommendation: false,
  rejectOnLikelyFalsePositive: true,
} as const;

export const GATE_POLICY_VERSION = "ghostwell-gate-v4" as const;

export interface GateInput extends Omit<GateEvaluationInput, "registryResult"> {
  registryResult: RegistryResult | null;
  evaluatedAt?: string;
}

const ALLOWED_SOURCE_TYPES = new Set<AssetType>([
  "historical_map",
  "aerial",
  "registry",
  "field",
  "synthetic",
]);

type FindingStatus = "completed" | "abstained" | "unavailable";

// Sentinel observed values for the rule ledger: a specialist that abstained or
// was unavailable contributes no score, and the ledger must name the status.
const SPECIALIST_STATUS_SENTINELS = {
  map: {
    abstained: "MAP_SPECIALIST_ABSTAINED",
    unavailable: "MAP_SPECIALIST_UNAVAILABLE",
  },
  aerial: {
    abstained: "AERIAL_SPECIALIST_ABSTAINED",
    unavailable: "AERIAL_SPECIALIST_UNAVAILABLE",
  },
} as const;

function specialistCompleted(status: FindingStatus | undefined): boolean {
  return status === "completed";
}

function statusSentinel(
  specialist: keyof typeof SPECIALIST_STATUS_SENTINELS,
  status: FindingStatus | undefined,
): string | null {
  if (status === "abstained" || status === "unavailable") {
    return SPECIALIST_STATUS_SENTINELS[specialist][status];
  }
  return null;
}

function validScore(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 1
  );
}

function isKnownSourceType(value: unknown): value is AssetType {
  return (
    typeof value === "string" && ALLOWED_SOURCE_TYPES.has(value as AssetType)
  );
}

function canonicalGateInput(input: GateInput): string {
  return JSON.stringify({
    caseId: input.caseId,
    runId: input.runId,
    historicalStatus: input.mapFinding?.status ?? null,
    modernStatus: input.aerialFinding?.status ?? null,
    historicalSymbolScore: input.mapFinding?.confidenceScore ?? null,
    modernVisualScore: input.aerialFinding?.candidateScore ?? null,
    registryRelationship: input.registryResult?.relationship ?? null,
    nearestRecordDistanceM:
      input.registryResult?.nearestRecordDistanceM ?? null,
    recordsWithin100M: input.registryResult?.recordsWithin100M ?? null,
    recordsWithin500M: input.registryResult?.recordsWithin500M ?? null,
    coordinateQuality: input.registryResult?.coordinateQuality ?? null,
    skepticVerdict: input.skepticFinding?.verdict ?? null,
    independentSourceTypes: [...input.independentSourceTypes].sort(),
    policyVersion: GATE_POLICY_VERSION,
  });
}

function fnv1a32(value: string, seed: number): number {
  let hash = seed >>> 0;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }

  return hash;
}

function fingerprint(input: GateInput): string {
  const canonical = canonicalGateInput(input);
  const high = fnv1a32(canonical, 0x811c9dc5).toString(16).padStart(8, "0");
  const low = fnv1a32(canonical, 0x9e3779b9).toString(16).padStart(8, "0");

  return `fnv1a64:${high}${low}`;
}

function evaluationTime(value: string | undefined): string {
  if (value === undefined) {
    return new Date().toISOString();
  }

  const parsed = new Date(value);
  return Number.isFinite(parsed.getTime()) ? parsed.toISOString() : value;
}

function rule(
  ruleId: string,
  passed: boolean,
  observedValue: GateRule["observedValue"],
  threshold: GateRule["threshold"],
  rationale: string,
): GateRule {
  return {
    ruleId,
    status: passed ? "passed" : "failed",
    observedValue,
    threshold,
    rationale,
  };
}

export function evaluateEvidence(input: GateInput): GateResult {
  // Status precedes score: a specialist that did not complete contributes no
  // numeric evidence, so its score is treated as absent (the invalid-score
  // path) and can never drive a rejection.
  const mapCompleted = specialistCompleted(input.mapFinding?.status);
  const aerialCompleted = specialistCompleted(input.aerialFinding?.status);
  const historicalScore = mapCompleted
    ? input.mapFinding?.confidenceScore
    : undefined;
  const modernScore = aerialCompleted
    ? input.aerialFinding?.candidateScore
    : undefined;
  const historicalScoreValid = validScore(historicalScore);
  const modernScoreValid = validScore(modernScore);
  const mapStatusSentinel = statusSentinel("map", input.mapFinding?.status);
  const aerialStatusSentinel = statusSentinel(
    "aerial",
    input.aerialFinding?.status,
  );
  const sourceTypesValid =
    input.independentSourceTypes.every(isKnownSourceType);
  const independentSourceCount = new Set(
    input.independentSourceTypes.filter(isKnownSourceType),
  ).size;
  const independentSourcesPass =
    sourceTypesValid &&
    independentSourceCount >= GATE_CONFIG.minIndependentSourceTypes;
  const registryRelationship = input.registryResult?.relationship ?? null;
  const registryPass =
    registryRelationship === "NO_DOCUMENTED_MATCH_WITHIN_100M" &&
    input.registryResult?.recordsWithin100M === 0 &&
    input.registryResult.nearestRecordDistanceM !== null &&
    input.registryResult.nearestRecordDistanceM >
      GATE_CONFIG.documentedMatchRadiusM;
  const registryObserved =
    registryRelationship === "NO_DOCUMENTED_MATCH_WITHIN_100M" && !registryPass
      ? "INCONSISTENT_REGISTRY_RESULT"
      : (registryRelationship ?? "MISSING_REGISTRY");
  const skepticVerdict = input.skepticFinding?.verdict ?? null;
  const skepticPass = skepticVerdict === "PLAUSIBLE_CANDIDATE";
  const coordinateQuality = input.registryResult?.coordinateQuality ?? null;
  const coordinatePass =
    coordinateQuality === "high" || coordinateQuality === "medium";

  const rules: GateRule[] = [
    rule(
      "G-01",
      independentSourcesPass,
      sourceTypesValid ? independentSourceCount : "INVALID_SOURCE_TYPE",
      GATE_CONFIG.minIndependentSourceTypes,
      "At least two distinct recognized source types are required before field verification can be recommended.",
    ),
    rule(
      "G-02",
      historicalScoreValid &&
        historicalScore >= GATE_CONFIG.minHistoricalSymbolScore,
      historicalScoreValid ? historicalScore : mapStatusSentinel,
      GATE_CONFIG.minHistoricalSymbolScore,
      "Historical evidence must contain a valid bounded score from a completed specialist that clears the configured threshold.",
    ),
    rule(
      "G-03",
      registryPass,
      registryObserved,
      "NO_DOCUMENTED_MATCH_WITHIN_100M",
      "A missing, documented, ambiguous, or unavailable registry relationship requires desk review.",
    ),
    rule(
      "G-04",
      modernScoreValid && modernScore >= GATE_CONFIG.minModernVisualScore,
      modernScoreValid ? modernScore : aerialStatusSentinel,
      GATE_CONFIG.minModernVisualScore,
      "Modern visual evidence must contain a valid bounded score from a completed specialist that independently clears the configured threshold.",
    ),
    rule(
      "G-05",
      skepticPass,
      skepticVerdict ?? "MISSING_SKEPTIC",
      "PLAUSIBLE_CANDIDATE",
      "An unresolved or likely-false-positive challenge cannot support a field recommendation.",
    ),
    rule(
      "G-06",
      coordinatePass,
      coordinateQuality ?? "MISSING_REGISTRY",
      "high_or_medium",
      "Location quality must be high or medium before an authorized reviewer can consider field verification.",
    ),
  ];

  let disposition: GateDisposition;

  // The gate precedence is explicit: a possible documented duplicate always
  // returns desk review before probabilistic rejection rules are considered,
  // and a missing or non-completed specialist score forces desk review before
  // any threshold comparison can reject.
  if (registryRelationship === "POSSIBLE_DUPLICATE") {
    disposition = "DESK_REVIEW";
  } else if (!historicalScoreValid || !modernScoreValid) {
    disposition = "DESK_REVIEW";
  } else if (historicalScore < GATE_CONFIG.minHistoricalSymbolScore) {
    disposition = "REJECTED";
  } else if (
    GATE_CONFIG.rejectOnLikelyFalsePositive &&
    skepticVerdict === "LIKELY_FALSE_POSITIVE"
  ) {
    disposition = "REJECTED";
  } else if (rules.some(({ status }) => status !== "passed")) {
    disposition = "DESK_REVIEW";
  } else {
    disposition = "FIELD_VERIFICATION_RECOMMENDED";
  }

  const inputFingerprint = fingerprint(input);
  return GateResultSchema.parse({
    id: `gate-${inputFingerprint.slice("fnv1a64:".length)}`,
    caseId: input.caseId,
    runId: input.runId,
    evaluatedAt: evaluationTime(input.evaluatedAt),
    evaluationAuthority: "server-policy",
    inputFingerprint,
    policyVersion: GATE_POLICY_VERSION,
    disposition,
    rules,
  });
}

export const evidenceGate: EvidenceGate = {
  evaluate: evaluateEvidence,
};
