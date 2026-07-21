import { describe, expect, it } from "vitest";

import { InvestigationRunSchema } from "../../src/domain/schemas";
import {
  InvalidRunTransitionError,
  createInvestigationRun,
  transitionRun,
} from "../../src/domain/state-machine";
import type {
  AerialFinding,
  ApprovalEvent,
  GateResult,
  InvestigationRun,
  MapFinding,
  MissionBrief,
  RegistryResult,
  SkepticFinding,
} from "../../src/domain/types";

const sourceIds = ["source-map", "source-aerial", "source-registry"];

const mapFinding: MapFinding = {
  status: "completed",
  imageQuality: "good",
  symbolClassification: "LIKELY_WELL_SYMBOL",
  confidenceScore: 0.84,
  symbolDescription: "A small circular mark with a central point.",
  adjacentMapContext: "The mark is adjacent to a historical access track.",
  strongestAmbiguity: "The mark could denote another mapped utility.",
  abstentionReason: null,
  evidence: [
    {
      id: "evidence-map",
      sourceId: "source-map",
      observation: "The symbol is consistent with one historical legend form.",
      region: { x: 0.3, y: 0.4, width: 0.1, height: 0.1 },
      strength: "strong",
    },
  ],
};

const aerialFinding: AerialFinding = {
  status: "completed",
  imageQuality: "fair",
  candidateScore: 0.64,
  visibleSurfaceCues: ["Compact circular surface feature"],
  landUseContext: "Mixed rural land use.",
  confounders: ["Drainage feature"],
  strongestAlternativeExplanation: "A drainage or utility feature.",
  abstentionReason: null,
  evidence: [
    {
      id: "evidence-aerial",
      sourceId: "source-aerial",
      observation: "A compact feature is visible in the modern image.",
      region: { x: 0.42, y: 0.37, width: 0.08, height: 0.09 },
      strength: "moderate",
    },
  ],
};

const registryResult: RegistryResult = {
  sourceId: "source-registry",
  sourceName: "Demo registry snapshot",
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
  contradictoryEvidence: [
    {
      id: "evidence-skeptic",
      sourceId: "source-aerial",
      observation:
        "The modern feature is also compatible with a utility cover.",
      strength: "weak",
    },
  ],
  missingEvidence: ["No authorized field observation is available."],
  anchoringRisk: "Visual reviewers may anchor on circular geometry.",
  recommendedNextCheck: "Authorized field inspection.",
  confidence: 0.59,
  reviewedSourceIds: sourceIds,
};

const recommendedGateResult: GateResult = {
  id: "gate-001",
  caseId: "case-001",
  runId: "run-001",
  evaluatedAt: "2026-07-20T18:05:00.000Z",
  evaluationAuthority: "server-policy",
  inputFingerprint: "sha256:server-recomputed-inputs",
  policyVersion: "ghostwell-gate-v1",
  disposition: "FIELD_VERIFICATION_RECOMMENDED",
  rules: [
    {
      ruleId: "historical-score",
      status: "passed",
      observedValue: 0.84,
      threshold: 0.75,
      rationale: "The score clears the configured historical threshold.",
    },
  ],
};

const approvalEvent: ApprovalEvent = {
  id: "approval-001",
  caseId: "case-001",
  runId: "run-001",
  gateResultId: "gate-001",
  approvedAt: "2026-07-20T18:06:00.000Z",
  approvedBy: "authorized-reviewer",
  recordedBy: "server",
  decision: "APPROVED",
  safeSummary: "An authorized reviewer approved mission brief generation.",
};

const missionBrief: MissionBrief = {
  id: "mission-001",
  caseId: "case-001",
  runId: "run-001",
  gateResultId: "gate-001",
  approvalId: "approval-001",
  generatedAt: "2026-07-20T18:07:00.000Z",
  missionTitle: "Authorized candidate verification",
  generalizedLocation: {
    county: "Example County",
    state: "Pennsylvania",
    country: "United States",
  },
  objective: "Determine whether regulated follow-up is warranted.",
  supportingEvidence: [
    {
      evidenceId: "evidence-map",
      sourceId: "source-map",
      summary: "A historical symbol and modern cue warrant a controlled check.",
    },
  ],
  unresolvedQuestions: ["What does an authorized field inspection observe?"],
  authorizationPrerequisites: ["Written land-access authorization"],
  safetyStatement:
    "Authorized trained personnel must follow the approved site-safety plan.",
  stopConditions: ["Stop if access authorization cannot be verified."],
  prohibitedActions: ["Do not disturb equipment or enter restricted areas."],
  signOffFields: [{ label: "Field lead", required: true }],
};

function initializedRun() {
  return createInvestigationRun({
    id: "run-001",
    caseId: "case-001",
    mode: "recorded",
    knownSourceIds: sourceIds,
    startedAt: "2026-07-20T18:00:00.000Z",
  });
}

function runThroughSpecialistValidation(): InvestigationRun {
  let run = transitionRun(initializedRun(), {
    type: "START_SPECIALISTS",
    at: "2026-07-20T18:01:00.000Z",
  });
  run = transitionRun(run, {
    type: "RECORD_MAP_FINDING",
    at: "2026-07-20T18:02:00.000Z",
    finding: mapFinding,
  });
  run = transitionRun(run, {
    type: "RECORD_AERIAL_FINDING",
    at: "2026-07-20T18:02:00.000Z",
    finding: aerialFinding,
  });
  run = transitionRun(run, {
    type: "RECORD_REGISTRY_RESULT",
    at: "2026-07-20T18:03:00.000Z",
    result: registryResult,
  });
  expect(run.stage).toBe("SPECIALISTS_COMPLETE");

  return transitionRun(run, {
    type: "VALIDATE_SPECIALISTS",
    at: "2026-07-20T18:04:00.000Z",
  });
}

function runThroughSkeptic(): InvestigationRun {
  return transitionRun(runThroughSpecialistValidation(), {
    type: "RECORD_SKEPTIC_FINDING",
    at: "2026-07-20T18:04:30.000Z",
    finding: skepticFinding,
  });
}

describe("closed investigation state machine", () => {
  it("moves through specialists, validation, skeptic, server gate, approval, and mission", () => {
    let run = runThroughSkeptic();
    expect(run.stage).toBe("SKEPTIC_COMPLETE");

    run = transitionRun(run, {
      type: "RECORD_GATE_RESULT",
      at: "2026-07-20T18:05:00.000Z",
      result: recommendedGateResult,
    });
    expect(run.stage).toBe("AWAITING_APPROVAL");

    expect(() =>
      transitionRun(run, {
        type: "RECORD_MISSION_BRIEF",
        at: "2026-07-20T18:05:30.000Z",
        missionBrief,
      }),
    ).toThrow(InvalidRunTransitionError);

    run = transitionRun(run, {
      type: "RECORD_APPROVAL",
      at: "2026-07-20T18:06:00.000Z",
      approval: approvalEvent,
    });
    expect(run.stage).toBe("APPROVED");

    run = transitionRun(run, {
      type: "RECORD_MISSION_BRIEF",
      at: "2026-07-20T18:07:00.000Z",
      missionBrief,
    });

    expect(run.stage).toBe("MISSION_READY");
    expect(run.gateResult?.disposition).toBe("FIELD_VERIFICATION_RECOMMENDED");
    expect(run.approval?.decision).toBe("APPROVED");
    expect(run.missionBrief?.id).toBe("mission-001");
    expect(InvestigationRunSchema.parse(run)).toEqual(run);
  });

  it("rejects skeptic, gate, and mission events when prerequisites are absent", () => {
    const started = transitionRun(initializedRun(), {
      type: "START_SPECIALISTS",
      at: "2026-07-20T18:01:00.000Z",
    });

    expect(() =>
      transitionRun(started, {
        type: "RECORD_SKEPTIC_FINDING",
        at: "2026-07-20T18:02:00.000Z",
        finding: skepticFinding,
      }),
    ).toThrow(InvalidRunTransitionError);
    expect(() =>
      transitionRun(runThroughSpecialistValidation(), {
        type: "RECORD_GATE_RESULT",
        at: "2026-07-20T18:05:00.000Z",
        result: recommendedGateResult,
      }),
    ).toThrow(InvalidRunTransitionError);
    expect(() =>
      transitionRun(runThroughSkeptic(), {
        type: "RECORD_MISSION_BRIEF",
        at: "2026-07-20T18:05:30.000Z",
        missionBrief,
      }),
    ).toThrow(InvalidRunTransitionError);
  });

  it("does not derive authorization from a client disposition string", () => {
    const skepticComplete = runThroughSkeptic();

    expect(() =>
      transitionRun(skepticComplete, {
        type: "RECORD_GATE_RESULT",
        at: "2026-07-20T18:05:00.000Z",
        result: { disposition: "FIELD_VERIFICATION_RECOMMENDED" },
      } as never),
    ).toThrow();
  });

  it("closes non-recommended gate outcomes against approval and mission", () => {
    const run = transitionRun(runThroughSkeptic(), {
      type: "RECORD_GATE_RESULT",
      at: "2026-07-20T18:05:00.000Z",
      result: {
        ...recommendedGateResult,
        disposition: "DESK_REVIEW",
      },
    });

    expect(run.stage).toBe("GATE_EVALUATED");
    expect(() =>
      transitionRun(run, {
        type: "RECORD_APPROVAL",
        at: "2026-07-20T18:06:00.000Z",
        approval: approvalEvent,
      }),
    ).toThrow(InvalidRunTransitionError);
  });

  it("rejects unknown evidence sources before a run can be validated", () => {
    const run = transitionRun(initializedRun(), {
      type: "START_SPECIALISTS",
      at: "2026-07-20T18:01:00.000Z",
    });

    expect(() =>
      transitionRun(run, {
        type: "RECORD_MAP_FINDING",
        at: "2026-07-20T18:02:00.000Z",
        finding: {
          ...mapFinding,
          evidence: [
            { ...mapFinding.evidence[0], sourceId: "source-not-declared" },
          ],
        },
      }),
    ).toThrow(/source-not-declared/);
  });

  it("rejects a mission-ready snapshot without a server gate and approval", () => {
    expect(() =>
      InvestigationRunSchema.parse({
        ...initializedRun(),
        stage: "MISSION_READY",
        missionBrief,
      }),
    ).toThrow();
  });
});
