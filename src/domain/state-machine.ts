import { z } from "zod";

import {
  AerialFindingSchema,
  ApprovalEventSchema,
  InvestigationRunSchema,
  MapFindingSchema,
  MissionBriefSchema,
  RegistryResultSchema,
  RunModeSchema,
  SkepticFindingSchema,
  GateResultSchema,
} from "./schemas";
import type { InvestigationRun, RunStage } from "./types";

const IdentifierSchema = z.string().trim().min(1).max(160);
const EventTimeSchema = z.iso.datetime({ offset: true });

const TimedEventSchema = z.strictObject({
  at: EventTimeSchema,
});

export const RunEventSchema = z.discriminatedUnion("type", [
  TimedEventSchema.extend({ type: z.literal("START_SPECIALISTS") }),
  TimedEventSchema.extend({
    type: z.literal("RECORD_MAP_FINDING"),
    finding: MapFindingSchema,
  }),
  TimedEventSchema.extend({
    type: z.literal("RECORD_AERIAL_FINDING"),
    finding: AerialFindingSchema,
  }),
  TimedEventSchema.extend({
    type: z.literal("RECORD_REGISTRY_RESULT"),
    result: RegistryResultSchema,
  }),
  TimedEventSchema.extend({ type: z.literal("VALIDATE_SPECIALISTS") }),
  TimedEventSchema.extend({
    type: z.literal("RECORD_SKEPTIC_FINDING"),
    finding: SkepticFindingSchema,
  }),
  TimedEventSchema.extend({
    type: z.literal("RECORD_GATE_RESULT"),
    result: GateResultSchema,
  }),
  TimedEventSchema.extend({
    type: z.literal("RECORD_APPROVAL"),
    approval: ApprovalEventSchema,
  }),
  TimedEventSchema.extend({
    type: z.literal("RECORD_MISSION_BRIEF"),
    missionBrief: MissionBriefSchema,
  }),
  TimedEventSchema.extend({
    type: z.literal("FAIL_RUN"),
    failureCode: IdentifierSchema,
    safeMessage: z.string().trim().min(1).max(280),
  }),
]);

export type RunEvent = z.infer<typeof RunEventSchema>;

const CreateInvestigationRunInputSchema = z.strictObject({
  id: IdentifierSchema,
  caseId: IdentifierSchema,
  mode: RunModeSchema,
  knownSourceIds: z.array(IdentifierSchema).min(1),
  startedAt: EventTimeSchema,
});

export type CreateInvestigationRunInput = z.infer<
  typeof CreateInvestigationRunInputSchema
>;

export class InvalidRunTransitionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidRunTransitionError";
  }
}

function invalid(message: string): never {
  throw new InvalidRunTransitionError(message);
}

function requireStage(
  run: InvestigationRun,
  eventType: RunEvent["type"],
  allowedStages: readonly RunStage[],
): void {
  if (!allowedStages.includes(run.stage)) {
    invalid(`${eventType} is not allowed from ${run.stage}.`);
  }
}

function parseRun(run: InvestigationRun): InvestigationRun {
  const result = InvestigationRunSchema.safeParse(run);
  if (!result.success) {
    invalid(`Invalid investigation snapshot: ${result.error.message}`);
  }
  return result.data;
}

function parseEvent(event: RunEvent): RunEvent {
  const result = RunEventSchema.safeParse(event);
  if (!result.success) {
    invalid(`Invalid run event: ${result.error.message}`);
  }
  return result.data;
}

function commitRun(candidate: InvestigationRun): InvestigationRun {
  const result = InvestigationRunSchema.safeParse(candidate);
  if (!result.success) {
    invalid(`Transition produced an invalid run: ${result.error.message}`);
  }
  return result.data;
}

function withUpdate(
  run: InvestigationRun,
  at: string,
  changes: Partial<InvestigationRun>,
): InvestigationRun {
  return commitRun({ ...run, ...changes, updatedAt: at });
}

function hasAllSpecialistOutputs(run: InvestigationRun): boolean {
  return (
    run.mapFinding !== undefined &&
    run.aerialFinding !== undefined &&
    run.registryResult !== undefined
  );
}

export function createInvestigationRun(
  input: CreateInvestigationRunInput,
): InvestigationRun {
  const parsed = CreateInvestigationRunInputSchema.parse(input);
  return commitRun({
    id: parsed.id,
    caseId: parsed.caseId,
    mode: parsed.mode,
    stage: "INITIALIZED",
    knownSourceIds: parsed.knownSourceIds,
    startedAt: parsed.startedAt,
    updatedAt: parsed.startedAt,
  });
}

export function transitionRun(
  inputRun: InvestigationRun,
  inputEvent: RunEvent,
): InvestigationRun {
  const run = parseRun(inputRun);
  const event = parseEvent(inputEvent);

  if (Date.parse(event.at) < Date.parse(run.updatedAt)) {
    invalid(`${event.type} timestamp cannot predate the current run state.`);
  }

  switch (event.type) {
    case "START_SPECIALISTS":
      requireStage(run, event.type, ["INITIALIZED"]);
      return withUpdate(run, event.at, { stage: "SPECIALISTS_RUNNING" });

    case "RECORD_MAP_FINDING": {
      requireStage(run, event.type, ["SPECIALISTS_RUNNING"]);
      if (run.mapFinding !== undefined) {
        invalid("Map finding has already been recorded.");
      }
      const candidate = { ...run, mapFinding: event.finding };
      return withUpdate(run, event.at, {
        mapFinding: event.finding,
        stage: hasAllSpecialistOutputs(candidate)
          ? "SPECIALISTS_COMPLETE"
          : "SPECIALISTS_RUNNING",
      });
    }

    case "RECORD_AERIAL_FINDING": {
      requireStage(run, event.type, ["SPECIALISTS_RUNNING"]);
      if (run.aerialFinding !== undefined) {
        invalid("Aerial finding has already been recorded.");
      }
      const candidate = { ...run, aerialFinding: event.finding };
      return withUpdate(run, event.at, {
        aerialFinding: event.finding,
        stage: hasAllSpecialistOutputs(candidate)
          ? "SPECIALISTS_COMPLETE"
          : "SPECIALISTS_RUNNING",
      });
    }

    case "RECORD_REGISTRY_RESULT": {
      requireStage(run, event.type, ["SPECIALISTS_RUNNING"]);
      if (run.registryResult !== undefined) {
        invalid("Registry result has already been recorded.");
      }
      const candidate = { ...run, registryResult: event.result };
      return withUpdate(run, event.at, {
        registryResult: event.result,
        stage: hasAllSpecialistOutputs(candidate)
          ? "SPECIALISTS_COMPLETE"
          : "SPECIALISTS_RUNNING",
      });
    }

    case "VALIDATE_SPECIALISTS":
      requireStage(run, event.type, ["SPECIALISTS_COMPLETE"]);
      return withUpdate(run, event.at, { stage: "EVIDENCE_VALIDATED" });

    case "RECORD_SKEPTIC_FINDING":
      requireStage(run, event.type, ["EVIDENCE_VALIDATED"]);
      return withUpdate(run, event.at, {
        skepticFinding: event.finding,
        stage: "SKEPTIC_COMPLETE",
      });

    case "RECORD_GATE_RESULT":
      requireStage(run, event.type, ["SKEPTIC_COMPLETE"]);
      return withUpdate(run, event.at, {
        gateResult: event.result,
        stage:
          event.result.disposition === "FIELD_VERIFICATION_RECOMMENDED"
            ? "AWAITING_APPROVAL"
            : "GATE_EVALUATED",
      });

    case "RECORD_APPROVAL":
      requireStage(run, event.type, ["AWAITING_APPROVAL"]);
      return withUpdate(run, event.at, {
        approval: event.approval,
        stage: "APPROVED",
      });

    case "RECORD_MISSION_BRIEF":
      requireStage(run, event.type, ["APPROVED"]);
      return withUpdate(run, event.at, {
        missionBrief: event.missionBrief,
        stage: "MISSION_READY",
      });

    case "FAIL_RUN":
      requireStage(run, event.type, [
        "INITIALIZED",
        "SPECIALISTS_RUNNING",
        "SPECIALISTS_COMPLETE",
        "EVIDENCE_VALIDATED",
        "SKEPTIC_COMPLETE",
        "AWAITING_APPROVAL",
        "APPROVED",
      ]);
      return withUpdate(run, event.at, {
        stage: "FAILED",
        failure: {
          code: event.failureCode,
          safeMessage: event.safeMessage,
          failedAt: event.at,
        },
      });
  }
}
