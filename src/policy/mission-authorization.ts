import { ApprovalEventSchema, GateResultSchema } from "../domain/schemas";
import type { GateResult, InvestigationRun } from "../domain/types";

export interface MissionAuthorizationRequest {
  runId: string;
}

export interface MissionAuthorizationDependencies {
  loadRun(runId: string): Promise<InvestigationRun | null>;
  recomputeGate(run: InvestigationRun): GateResult;
  isAuthorizedApprover(approvedBy: string): boolean | Promise<boolean>;
}

export type MissionAuthorizationResult =
  | {
      authorized: true;
      reason: "AUTHORIZED";
      approvalId: string;
      gateResultId: string;
      gateResult: GateResult;
    }
  | {
      authorized: false;
      reason:
        | "RUN_NOT_FOUND"
        | "RUN_LOAD_FAILED"
        | "GATE_RECOMPUTE_FAILED"
        | "GATE_NOT_RECOMMENDED"
        | "GATE_STATE_CHANGED"
        | "HUMAN_APPROVAL_REQUIRED"
        | "APPROVAL_SCOPE_MISMATCH"
        | "APPROVER_NOT_AUTHORIZED";
    };

function sameGateState(persisted: GateResult, recomputed: GateResult): boolean {
  return (
    persisted.id === recomputed.id &&
    persisted.caseId === recomputed.caseId &&
    persisted.runId === recomputed.runId &&
    persisted.inputFingerprint === recomputed.inputFingerprint &&
    persisted.policyVersion === recomputed.policyVersion &&
    persisted.disposition === recomputed.disposition
  );
}

export async function authorizeMission(
  request: MissionAuthorizationRequest,
  dependencies: MissionAuthorizationDependencies,
): Promise<MissionAuthorizationResult> {
  let run: InvestigationRun | null;
  try {
    run = await dependencies.loadRun(request.runId);
  } catch {
    return { authorized: false, reason: "RUN_LOAD_FAILED" };
  }
  if (run === null) {
    return { authorized: false, reason: "RUN_NOT_FOUND" };
  }

  let recomputedGate: GateResult;
  try {
    const parsed = GateResultSchema.safeParse(dependencies.recomputeGate(run));
    if (!parsed.success) {
      return { authorized: false, reason: "GATE_RECOMPUTE_FAILED" };
    }
    recomputedGate = parsed.data;
  } catch {
    return { authorized: false, reason: "GATE_RECOMPUTE_FAILED" };
  }

  if (
    recomputedGate.caseId !== run.caseId ||
    recomputedGate.runId !== run.id ||
    recomputedGate.evaluationAuthority !== "server-policy"
  ) {
    return { authorized: false, reason: "GATE_RECOMPUTE_FAILED" };
  }

  if (recomputedGate.disposition !== "FIELD_VERIFICATION_RECOMMENDED") {
    return { authorized: false, reason: "GATE_NOT_RECOMMENDED" };
  }

  const persistedGate = GateResultSchema.safeParse(run.gateResult);
  if (
    !persistedGate.success ||
    !sameGateState(persistedGate.data, recomputedGate)
  ) {
    return { authorized: false, reason: "GATE_STATE_CHANGED" };
  }

  const persistedApproval = ApprovalEventSchema.safeParse(run.approval);
  if (!persistedApproval.success) {
    return { authorized: false, reason: "HUMAN_APPROVAL_REQUIRED" };
  }

  const approval = persistedApproval.data;
  if (approval.caseId !== run.caseId || approval.runId !== run.id) {
    return { authorized: false, reason: "APPROVAL_SCOPE_MISMATCH" };
  }
  if (approval.gateResultId !== recomputedGate.id) {
    return { authorized: false, reason: "GATE_STATE_CHANGED" };
  }

  let authorizedApprover: boolean;
  try {
    authorizedApprover = await dependencies.isAuthorizedApprover(
      approval.approvedBy,
    );
  } catch {
    authorizedApprover = false;
  }
  if (!authorizedApprover) {
    return { authorized: false, reason: "APPROVER_NOT_AUTHORIZED" };
  }

  return {
    authorized: true,
    reason: "AUTHORIZED",
    approvalId: approval.id,
    gateResultId: recomputedGate.id,
    gateResult: recomputedGate,
  };
}
