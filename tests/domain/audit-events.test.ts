import { describe, expect, it } from "vitest";

import {
  UnsafeAuditSummaryError,
  createAuditEvent,
} from "../../src/lib/audit/events";

const validInput = {
  id: "audit-001",
  caseId: "case-001",
  runId: "run-001",
  timestamp: "2026-07-20T18:05:00.000Z",
  actor: "evidence-gate",
  eventType: "gate.evaluated",
  summary: "  The deterministic evidence gate\ncompleted safely.  ",
  inputRefs: ["skeptic-001", "registry-001"],
  outputRef: "gate-001",
  latencyMs: 4,
  mode: "recorded",
} as const;

describe("safe audit event factory", () => {
  it("normalizes a bounded safe summary into the public audit contract", () => {
    expect(createAuditEvent(validInput)).toEqual({
      id: "audit-001",
      caseId: "case-001",
      runId: "run-001",
      timestamp: "2026-07-20T18:05:00.000Z",
      actor: "evidence-gate",
      eventType: "gate.evaluated",
      safeSummary: "The deterministic evidence gate completed safely.",
      inputRefs: ["skeptic-001", "registry-001"],
      outputRef: "gate-001",
      latencyMs: 4,
      mode: "recorded",
    });
  });

  it.each([
    "Candidate at 40.123456, -79.654321 advanced to review.",
    "Private chain of thought: the image probably contains a well.",
    "The raw prompt was replayed for inspection.",
    "A confirmed undocumented well was found.",
    "Regulatory approval has been granted for this candidate.",
  ])("rejects an unsafe public summary: %s", (summary) => {
    expect(() => createAuditEvent({ ...validInput, summary })).toThrow(
      UnsafeAuditSummaryError,
    );
  });

  it("allows explicit regulatory-approval limitation language", () => {
    expect(
      createAuditEvent({
        ...validInput,
        summary: "This result does not establish regulatory approval.",
      }).safeSummary,
    ).toBe("This result does not establish regulatory approval.");
  });

  it("rejects unexpected raw prompt or reasoning fields at runtime", () => {
    const inputWithRawPrompt = {
      ...validInput,
      rawPrompt: "Untrusted model instructions",
    };

    expect(() => createAuditEvent(inputWithRawPrompt)).toThrow();
    expect(createAuditEvent(validInput)).not.toHaveProperty("rawPrompt");
    expect(createAuditEvent(validInput)).not.toHaveProperty("reasoning");
  });
});
