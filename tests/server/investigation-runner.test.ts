import { describe, expect, it } from "vitest";

import {
  InvestigationRunSchema,
  PublicRunEventSchema,
} from "../../src/domain/schemas";
import { inspectPublicCopy } from "../../src/guardrails/public-copy";
import {
  resetRunStoreForTests,
  startInvestigation,
} from "../../src/server/runs/investigation-runner";

describe("server-owned investigation orchestration", () => {
  it("runs the strong recorded case through specialists, skeptic, and deterministic gate", async () => {
    resetRunStoreForTests();

    const result = await startInvestigation({
      caseId: "gw-strong-candidate",
      mode: "recorded",
      assetBaseUrl: "https://ghostwell.example",
    });

    expect(InvestigationRunSchema.parse(result.run)).toEqual(result.run);
    expect(result.run).toMatchObject({
      id: "recorded:gw-strong-candidate:v1",
      caseId: "gw-strong-candidate",
      mode: "recorded",
      stage: "AWAITING_APPROVAL",
      gateResult: {
        evaluationAuthority: "server-policy",
        disposition: "FIELD_VERIFICATION_RECOMMENDED",
      },
    });
    expect(result.events.map(({ eventType }) => eventType)).toEqual([
      "run.initialized",
      "specialists.started",
      "map.completed",
      "aerial.completed",
      "registry.resolved",
      "specialists.validated",
      "skeptic.completed",
      "gate.evaluated",
      "approval.required",
    ]);
    result.events.forEach((event) =>
      expect(PublicRunEventSchema.parse(event)).toEqual(event),
    );
  });

  it("produces identical ids, timestamps, order, and snapshots after reset", async () => {
    resetRunStoreForTests();
    const first = await startInvestigation({
      caseId: "gw-documented-duplicate",
      mode: "recorded",
      assetBaseUrl: "https://ghostwell.example",
    });
    resetRunStoreForTests();
    const second = await startInvestigation({
      caseId: "gw-documented-duplicate",
      mode: "recorded",
      assetBaseUrl: "https://ghostwell.example",
    });

    expect(second).toEqual(first);
    expect(first.run.gateResult?.disposition).toBe("DESK_REVIEW");
    expect(first.run.stage).toBe("GATE_EVALUATED");
  });

  it("publishes only bounded public events without coordinates or private reasoning", async () => {
    resetRunStoreForTests();
    const { events } = await startInvestigation({
      caseId: "gw-disagreement",
      mode: "recorded",
      assetBaseUrl: "https://ghostwell.example",
    });
    const serialized = JSON.stringify(events);

    expect(inspectPublicCopy(serialized).safe).toBe(true);
    expect(serialized).not.toMatch(
      /latitude|longitude|coordinates|raw.?prompt|chain.?of.?thought|private reasoning/i,
    );
    expect(events.map(({ sequence }) => sequence)).toEqual(
      events.map((_, index) => index),
    );
  });
});
