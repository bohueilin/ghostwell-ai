import { GateResultSchema } from "../../domain/schemas";
import type { GateResult, InvestigationRun } from "../../domain/types";
import { evaluateEvidence } from "../../policy/evidence-gate";

export interface RunGateInput {
  run: Pick<
    InvestigationRun,
    | "id"
    | "caseId"
    | "mapFinding"
    | "aerialFinding"
    | "registryResult"
    | "skepticFinding"
  >;
  evaluatedAt: string;
}

function stableFingerprint(value: unknown): string {
  const serialized = JSON.stringify(value);
  let hash = 0x811c9dc5;
  for (let index = 0; index < serialized.length; index += 1) {
    hash ^= serialized.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return `fnv1a32:${(hash >>> 0).toString(16).padStart(8, "0")}`;
}

export function evaluateRunGate(input: RunGateInput): GateResult {
  const { run } = input;
  if (
    run.mapFinding === undefined ||
    run.aerialFinding === undefined ||
    run.registryResult === undefined ||
    run.skepticFinding === undefined
  ) {
    throw new Error("Gate evaluation requires all validated findings.");
  }

  const policyInput = {
    historicalSymbolScore:
      run.mapFinding.status === "completed"
        ? run.mapFinding.confidenceScore
        : null,
    modernVisualScore:
      run.aerialFinding.status === "completed"
        ? run.aerialFinding.candidateScore
        : null,
    registryRelationship: run.registryResult.relationship,
    independentSourceTypes: 3,
    coordinateQuality: run.registryResult.coordinateQuality,
    skepticVerdict: run.skepticFinding.verdict,
  } as const;
  const policyResult = evaluateEvidence(policyInput);

  return GateResultSchema.parse({
    id: `gate:${run.id}:v1`,
    caseId: run.caseId,
    runId: run.id,
    evaluatedAt: input.evaluatedAt,
    evaluationAuthority: "server-policy",
    inputFingerprint: stableFingerprint(policyInput),
    policyVersion: "ghostwell-gate-v3",
    disposition: policyResult.disposition,
    rules: policyResult.rules.map((rule) => ({
      ruleId: rule.id,
      status: rule.status === "pass" ? "passed" : "failed",
      observedValue: rule.observed,
      threshold: rule.threshold,
      rationale: rule.rationale,
    })),
  });
}
