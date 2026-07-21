import { describe, expect, it } from "vitest";

import {
  authorizeMission,
  type MissionAuthorizationInput,
} from "../../src/policy/mission-authorization";

const authorizedInput: MissionAuthorizationInput = {
  caseId: "gw-014",
  runId: "run-recorded-gw-014",
  gateDisposition: "FIELD_VERIFICATION_RECOMMENDED",
  approval: {
    id: "approval-gw-014-001",
    caseId: "gw-014",
    runId: "run-recorded-gw-014",
    actorRole: "authorized_program_reviewer",
    approved: true,
    recordedAt: "2026-07-20T23:00:00.000Z",
  },
};

describe("authorizeMission", () => {
  it("authorizes only a scoped explicit human approval after gate recommendation", () => {
    expect(authorizeMission(authorizedInput)).toEqual({
      authorized: true,
      reason: "AUTHORIZED",
      approvalId: "approval-gw-014-001",
    });
  });

  it.each([
    {
      name: "rejected gate",
      patch: { gateDisposition: "REJECTED" as const },
      reason: "GATE_NOT_RECOMMENDED",
    },
    {
      name: "desk review gate",
      patch: { gateDisposition: "DESK_REVIEW" as const },
      reason: "GATE_NOT_RECOMMENDED",
    },
    {
      name: "missing approval",
      patch: { approval: null },
      reason: "HUMAN_APPROVAL_REQUIRED",
    },
    {
      name: "unchecked approval",
      patch: { approval: { ...authorizedInput.approval!, approved: false } },
      reason: "HUMAN_APPROVAL_REQUIRED",
    },
    {
      name: "wrong case",
      patch: { approval: { ...authorizedInput.approval!, caseId: "gw-other" } },
      reason: "APPROVAL_SCOPE_MISMATCH",
    },
    {
      name: "wrong run",
      patch: {
        approval: { ...authorizedInput.approval!, runId: "run-forged" },
      },
      reason: "APPROVAL_SCOPE_MISMATCH",
    },
    {
      name: "unqualified actor",
      patch: {
        approval: {
          ...authorizedInput.approval!,
          actorRole: "public_visitor" as const,
        },
      },
      reason: "APPROVER_NOT_AUTHORIZED",
    },
  ])("denies $name", ({ patch, reason }) => {
    expect(authorizeMission({ ...authorizedInput, ...patch })).toEqual({
      authorized: false,
      reason,
    });
  });
});
