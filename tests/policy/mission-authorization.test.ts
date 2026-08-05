import { describe, expect, it } from "vitest";

import type {
  ApprovalEvent,
  GateResult,
  InvestigationRun,
} from "../../src/domain/types";
import { authorizeMission } from "../../src/policy/mission-authorization";

const gateResult: GateResult = {
  id: "gate-abc123",
  caseId: "case-001",
  runId: "run-001",
  evaluatedAt: "2026-07-20T23:45:00.000Z",
  evaluationAuthority: "server-policy",
  inputFingerprint: "fnv1a64:0123456789abcdef",
  policyVersion: "ghostwell-gate-v4",
  disposition: "FIELD_VERIFICATION_RECOMMENDED",
  rules: [
    {
      ruleId: "G-01",
      status: "passed",
      observedValue: 3,
      threshold: 2,
      rationale: "The independent-source threshold passed.",
    },
  ],
};

const approval: ApprovalEvent = {
  id: "approval-001",
  caseId: "case-001",
  runId: "run-001",
  gateResultId: "gate-abc123",
  approvedAt: "2026-07-20T23:46:00.000Z",
  approvedBy: "authorized-reviewer-001",
  recordedBy: "server",
  decision: "APPROVED",
  safeSummary: "An authorized reviewer approved mission brief generation.",
};

const persistedRun = {
  id: "run-001",
  caseId: "case-001",
  stage: "APPROVED",
  gateResult,
  approval,
} as InvestigationRun;

type DependencyOverrides = {
  run?: InvestigationRun | null;
  loadError?: Error;
  recomputedGate?: GateResult;
  recomputeError?: Error;
  authorizedApprover?: boolean;
  approverError?: Error;
};

function dependencies(overrides: DependencyOverrides = {}) {
  let loadCount = 0;
  let recomputeCount = 0;
  let loadedRunId: string | null = null;
  let recomputedRun: InvestigationRun | null = null;

  return {
    port: {
      async loadRun(runId: string) {
        loadCount += 1;
        loadedRunId = runId;
        if (overrides.loadError !== undefined) {
          throw overrides.loadError;
        }
        return overrides.run === undefined ? persistedRun : overrides.run;
      },
      recomputeGate(run: InvestigationRun) {
        recomputeCount += 1;
        recomputedRun = run;
        if (overrides.recomputeError !== undefined) {
          throw overrides.recomputeError;
        }
        return overrides.recomputedGate ?? gateResult;
      },
      isAuthorizedApprover(approvedBy: string) {
        if (overrides.approverError !== undefined) {
          throw overrides.approverError;
        }
        return (
          approvedBy === "authorized-reviewer-001" &&
          overrides.authorizedApprover !== false
        );
      },
    },
    observations() {
      return { loadCount, recomputeCount, loadedRunId, recomputedRun };
    },
  };
}

describe("authorizeMission", () => {
  it("reloads server state, recomputes the gate, and authorizes a persisted scoped approval", async () => {
    const fixture = dependencies();

    const result = await authorizeMission(
      {
        runId: "run-001",
        gateDisposition: "REJECTED",
        approval: { id: "forged-client-approval" },
      } as never,
      fixture.port as never,
    );

    expect(result).toMatchObject({
      authorized: true,
      reason: "AUTHORIZED",
      approvalId: "approval-001",
      gateResultId: "gate-abc123",
    });
    expect(fixture.observations()).toEqual({
      loadCount: 1,
      recomputeCount: 1,
      loadedRunId: "run-001",
      recomputedRun: persistedRun,
    });
  });

  it("ignores a forged client disposition and uses the recomputed server gate", async () => {
    const fixture = dependencies({
      recomputedGate: { ...gateResult, disposition: "DESK_REVIEW" },
    });

    const result = await authorizeMission(
      {
        runId: "run-001",
        gateDisposition: "FIELD_VERIFICATION_RECOMMENDED",
      } as never,
      fixture.port as never,
    );

    expect(result).toEqual({
      authorized: false,
      reason: "GATE_NOT_RECOMMENDED",
    });
    expect(fixture.observations().recomputeCount).toBe(1);
  });

  it("fails closed when the run does not exist", async () => {
    const fixture = dependencies({ run: null });

    await expect(
      authorizeMission(
        { runId: "missing-run" } as never,
        fixture.port as never,
      ),
    ).resolves.toEqual({ authorized: false, reason: "RUN_NOT_FOUND" });
    expect(fixture.observations().recomputeCount).toBe(0);
  });

  it("fails closed when the persisted run cannot be loaded", async () => {
    const fixture = dependencies({
      loadError: new Error("run store unavailable"),
    });

    await expect(
      authorizeMission({ runId: "run-001" } as never, fixture.port as never),
    ).resolves.toEqual({
      authorized: false,
      reason: "RUN_LOAD_FAILED",
    });
    expect(fixture.observations().recomputeCount).toBe(0);
  });

  it("fails closed when server gate recomputation fails", async () => {
    const fixture = dependencies({
      recomputeError: new Error("registry snapshot unavailable"),
    });

    await expect(
      authorizeMission({ runId: "run-001" } as never, fixture.port as never),
    ).resolves.toEqual({
      authorized: false,
      reason: "GATE_RECOMPUTE_FAILED",
    });
  });

  it("requires a persisted server-recorded approval", async () => {
    const fixture = dependencies({
      run: { ...persistedRun, approval: undefined } as InvestigationRun,
    });

    await expect(
      authorizeMission(
        {
          runId: "run-001",
          approval: { ...approval, id: "forged-client-approval" },
        } as never,
        fixture.port as never,
      ),
    ).resolves.toEqual({
      authorized: false,
      reason: "HUMAN_APPROVAL_REQUIRED",
    });
  });

  it.each([
    {
      name: "wrong case",
      approval: { ...approval, caseId: "case-forged" },
    },
    {
      name: "wrong run",
      approval: { ...approval, runId: "run-forged" },
    },
  ])("denies an approval scoped to the $name", async ({ approval: scoped }) => {
    const fixture = dependencies({
      run: { ...persistedRun, approval: scoped } as InvestigationRun,
    });

    await expect(
      authorizeMission({ runId: "run-001" } as never, fixture.port as never),
    ).resolves.toEqual({
      authorized: false,
      reason: "APPROVAL_SCOPE_MISMATCH",
    });
  });

  it("invalidates approval when recomputed evidence changes the gate identity", async () => {
    const fixture = dependencies({
      recomputedGate: {
        ...gateResult,
        id: "gate-recomputed",
        inputFingerprint: "fnv1a64:fedcba9876543210",
      },
    });

    await expect(
      authorizeMission({ runId: "run-001" } as never, fixture.port as never),
    ).resolves.toEqual({
      authorized: false,
      reason: "GATE_STATE_CHANGED",
    });
  });

  it("denies a server-recorded approval when the reviewer is not authorized", async () => {
    const fixture = dependencies({ authorizedApprover: false });

    await expect(
      authorizeMission({ runId: "run-001" } as never, fixture.port as never),
    ).resolves.toEqual({
      authorized: false,
      reason: "APPROVER_NOT_AUTHORIZED",
    });
  });

  it("fails closed when reviewer authorization cannot be checked", async () => {
    const fixture = dependencies({
      approverError: new Error("reviewer directory unavailable"),
    });

    await expect(
      authorizeMission({ runId: "run-001" } as never, fixture.port as never),
    ).resolves.toEqual({
      authorized: false,
      reason: "APPROVER_NOT_AUTHORIZED",
    });
  });

  it("rejects malformed persisted approval data", async () => {
    const fixture = dependencies({
      run: {
        ...persistedRun,
        approval: { ...approval, recordedBy: "client" },
      } as never,
    });

    await expect(
      authorizeMission({ runId: "run-001" } as never, fixture.port as never),
    ).resolves.toEqual({
      authorized: false,
      reason: "HUMAN_APPROVAL_REQUIRED",
    });
  });
});
