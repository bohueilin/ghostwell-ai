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

  return evaluateEvidence({
    caseId: run.caseId,
    runId: run.id,
    mapFinding: run.mapFinding,
    aerialFinding: run.aerialFinding,
    registryResult: run.registryResult,
    skepticFinding: run.skepticFinding,
    independentSourceTypes: ["historical_map", "aerial", "registry"],
    evaluatedAt: input.evaluatedAt,
  });
}
