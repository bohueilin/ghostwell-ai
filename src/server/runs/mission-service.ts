import {
  ApprovalEventSchema,
  MissionBriefSchema,
  PublicRunEventSchema,
} from "../../domain/schemas";
import { transitionRun } from "../../domain/state-machine";
import type {
  ApprovalEvent,
  InvestigationRun,
  MissionBrief,
  PublicRunEvent,
} from "../../domain/types";
import { getPublicCase } from "../../data/case-repository";
import { assertSafePublicCopy } from "../../guardrails/public-copy";
import { evaluateRunGate } from "./gate-adapter";
import {
  loadInvestigation,
  saveInvestigation,
  type StoredApproval,
} from "./store";

export class MissionConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MissionConflictError";
  }
}

export class MissionForbiddenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MissionForbiddenError";
  }
}

function recomputeGate(run: InvestigationRun) {
  if (run.gateResult === undefined) {
    throw new MissionConflictError("The run has no server gate result.");
  }
  const recomputed = evaluateRunGate({
    run,
    evaluatedAt: run.gateResult.evaluatedAt,
  });
  if (
    recomputed.disposition !== run.gateResult.disposition ||
    recomputed.inputFingerprint !== run.gateResult.inputFingerprint
  ) {
    throw new MissionConflictError(
      "The persisted gate no longer matches server-recomputed evidence.",
    );
  }
  return recomputed;
}

function operationTime(
  run: InvestigationRun,
  operation: "approval" | "mission",
): string {
  if (run.mode === "live") return new Date().toISOString();
  return operation === "approval"
    ? "2026-07-20T18:06:00.000Z"
    : "2026-07-20T18:07:00.000Z";
}

function appendEvent(
  events: readonly PublicRunEvent[],
  run: InvestigationRun,
  eventType: PublicRunEvent["eventType"],
  timestamp: string,
  safeSummary: string,
  outputRef: string,
): PublicRunEvent[] {
  return [
    ...events,
    PublicRunEventSchema.parse({
      id: `${run.id}:event:${events.length}`,
      runId: run.id,
      caseId: run.caseId,
      sequence: events.length,
      timestamp,
      mode: run.mode,
      stage: run.stage,
      eventType,
      safeSummary,
      outputRef,
      disposition: run.gateResult?.disposition,
    }),
  ];
}

export interface RecordApprovalInput {
  runId: string;
  humanConfirmed: boolean;
}

export interface ApprovalAuthority {
  approvedBy: string;
  authoritySource: StoredApproval["authoritySource"];
}

function serverApprovalAuthority(
  run: InvestigationRun,
): ApprovalAuthority | null {
  if (run.mode === "recorded") {
    return {
      approvedBy: "recorded-demo-reviewer",
      authoritySource: "recorded_demo",
    };
  }

  // Live approval requires an authenticated server-side identity integration.
  // No browser-authored role or identifier can satisfy this boundary.
  return null;
}

export interface ApprovalResult {
  run: InvestigationRun;
  approval: ApprovalEvent;
  events: readonly PublicRunEvent[];
}

export function recordHumanApproval(
  input: RecordApprovalInput,
): ApprovalResult {
  if (!input.humanConfirmed) {
    throw new MissionForbiddenError("Explicit human confirmation is required.");
  }

  const stored = loadInvestigation(input.runId);
  if (stored === null) {
    throw new MissionConflictError("Unknown investigation run.");
  }
  if (stored.approval !== undefined) {
    return {
      run: stored.run,
      approval: stored.approval.event,
      events: stored.events,
    };
  }

  const authority = serverApprovalAuthority(stored.run);
  if (authority === null) {
    throw new MissionForbiddenError(
      "Live approval requires authenticated server-side reviewer authority.",
    );
  }

  const gateResult = recomputeGate(stored.run);
  if (
    gateResult.disposition !== "FIELD_VERIFICATION_RECOMMENDED" ||
    stored.run.stage !== "AWAITING_APPROVAL"
  ) {
    throw new MissionConflictError(
      "Server policy does not allow approval for this run.",
    );
  }

  const approvedAt = operationTime(stored.run, "approval");
  const approval = ApprovalEventSchema.parse({
    id: `approval:${stored.run.id}:v1`,
    caseId: stored.run.caseId,
    runId: stored.run.id,
    gateResultId: gateResult.id,
    approvedAt,
    approvedBy: authority.approvedBy,
    recordedBy: "server",
    decision: "APPROVED",
    safeSummary:
      authority.authoritySource === "recorded_demo"
        ? "A server-authored recorded demonstration approval event unlocked mission brief generation."
        : "An authenticated program reviewer approved mission brief generation.",
  });
  const run = transitionRun(stored.run, {
    type: "RECORD_APPROVAL",
    at: approvedAt,
    approval,
  });
  const events = appendEvent(
    stored.events,
    run,
    "approval.recorded",
    approvedAt,
    "Authorized human approval was recorded separately from the policy gate.",
    approval.id,
  );
  const storedApproval: StoredApproval = {
    event: approval,
    authoritySource: authority.authoritySource,
  };
  saveInvestigation({
    ...stored,
    run,
    events,
    approval: storedApproval,
  });

  return { run, approval, events };
}

export interface GenerateMissionInput {
  runId: string;
  approvalId: string;
}

export interface MissionResult {
  run: InvestigationRun;
  mission: MissionBrief;
  events: readonly PublicRunEvent[];
}

function approvalAuthorityMatches(
  run: InvestigationRun,
  approval: StoredApproval,
): boolean {
  return run.mode === "recorded"
    ? approval.authoritySource === "recorded_demo"
    : approval.authoritySource === "authenticated_reviewer";
}

export async function generateAuthorizedMission(
  input: GenerateMissionInput,
): Promise<MissionResult> {
  const stored = loadInvestigation(input.runId);
  if (stored === null) {
    throw new MissionConflictError("Unknown investigation run.");
  }
  if (
    stored.run.stage === "MISSION_READY" &&
    stored.run.missionBrief !== undefined &&
    stored.run.missionBrief.approvalId === input.approvalId
  ) {
    return {
      run: stored.run,
      mission: stored.run.missionBrief,
      events: stored.events,
    };
  }

  const gateResult = recomputeGate(stored.run);
  const approval = stored.approval;
  if (
    gateResult.disposition !== "FIELD_VERIFICATION_RECOMMENDED" ||
    stored.run.stage !== "APPROVED" ||
    approval === undefined ||
    !approvalAuthorityMatches(stored.run, approval) ||
    approval.event.id !== input.approvalId ||
    approval.event.caseId !== stored.run.caseId ||
    approval.event.runId !== stored.run.id ||
    approval.event.gateResultId !== gateResult.id ||
    approval.event.recordedBy !== "server"
  ) {
    throw new MissionConflictError(
      "Mission generation requires a matching server-recorded approval.",
    );
  }

  const mapEvidence = stored.run.mapFinding?.evidence[0];
  const aerialEvidence = stored.run.aerialFinding?.evidence[0];
  if (mapEvidence === undefined || aerialEvidence === undefined) {
    throw new MissionConflictError(
      "Mission generation requires validated supporting evidence.",
    );
  }
  const publicCase = getPublicCase(stored.run.caseId);
  const supportingEvidence = [mapEvidence, aerialEvidence].map((evidence) => ({
    evidenceId: evidence.id,
    sourceId: evidence.sourceId,
    summary: evidence.observation,
  }));

  const candidateMission = await stored.provider.generateMissionBrief({
    runId: stored.run.id,
    caseId: stored.run.caseId,
    publicLocation: publicCase.publicLocation,
    gateResult,
    approval: approval.event,
    supportingEvidence,
  });
  const mission = MissionBriefSchema.parse(candidateMission);
  assertSafePublicCopy(JSON.stringify(mission));
  const generatedAt = operationTime(stored.run, "mission");
  const run = transitionRun(stored.run, {
    type: "RECORD_MISSION_BRIEF",
    at: generatedAt,
    missionBrief: mission,
  });
  const events = appendEvent(
    stored.events,
    run,
    "mission.generated",
    generatedAt,
    "A bounded mission brief was generated from the server gate and human approval.",
    mission.id,
  );
  saveInvestigation({ ...stored, run, events });

  return { run, mission, events };
}

export interface ReadAuthorizedMissionInput {
  runId: string;
  missionId: string;
  caseId: string;
}

export function readAuthorizedMission(
  input: ReadAuthorizedMissionInput,
): MissionResult {
  const stored = loadInvestigation(input.runId);
  const mission = stored?.run.missionBrief;
  const approval = stored?.approval;
  if (
    stored === null ||
    mission === undefined ||
    approval === undefined ||
    stored.run.stage !== "MISSION_READY" ||
    stored.run.caseId !== input.caseId ||
    mission.id !== input.missionId ||
    mission.caseId !== input.caseId ||
    mission.runId !== input.runId ||
    mission.approvalId !== approval.event.id ||
    !approvalAuthorityMatches(stored.run, approval)
  ) {
    throw new MissionConflictError(
      "The dossier requires a matching server-generated mission.",
    );
  }

  const gateResult = recomputeGate(stored.run);
  if (
    gateResult.disposition !== "FIELD_VERIFICATION_RECOMMENDED" ||
    mission.gateResultId !== gateResult.id ||
    approval.event.gateResultId !== gateResult.id ||
    approval.event.recordedBy !== "server"
  ) {
    throw new MissionConflictError(
      "The dossier mission no longer matches the server authorization chain.",
    );
  }

  return { run: stored.run, mission, events: stored.events };
}
