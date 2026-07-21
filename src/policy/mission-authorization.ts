import type { GateDisposition } from "./evidence-gate";

export type ApprovalActorRole =
  "authorized_program_reviewer" | "public_visitor";

export interface MissionApproval {
  id: string;
  caseId: string;
  runId: string;
  actorRole: ApprovalActorRole;
  approved: boolean;
  recordedAt: string;
}

export interface MissionAuthorizationInput {
  caseId: string;
  runId: string;
  gateDisposition: GateDisposition;
  approval: MissionApproval | null;
}

export type MissionAuthorizationResult =
  | { authorized: true; reason: "AUTHORIZED"; approvalId: string }
  | {
      authorized: false;
      reason:
        | "GATE_NOT_RECOMMENDED"
        | "HUMAN_APPROVAL_REQUIRED"
        | "APPROVAL_SCOPE_MISMATCH"
        | "APPROVER_NOT_AUTHORIZED";
    };

export function authorizeMission(
  input: MissionAuthorizationInput,
): MissionAuthorizationResult {
  if (input.gateDisposition !== "FIELD_VERIFICATION_RECOMMENDED") {
    return { authorized: false, reason: "GATE_NOT_RECOMMENDED" };
  }

  if (!input.approval?.approved) {
    return { authorized: false, reason: "HUMAN_APPROVAL_REQUIRED" };
  }

  if (
    input.approval.caseId !== input.caseId ||
    input.approval.runId !== input.runId
  ) {
    return { authorized: false, reason: "APPROVAL_SCOPE_MISMATCH" };
  }

  if (input.approval.actorRole !== "authorized_program_reviewer") {
    return { authorized: false, reason: "APPROVER_NOT_AUTHORIZED" };
  }

  return {
    authorized: true,
    reason: "AUTHORIZED",
    approvalId: input.approval.id,
  };
}
