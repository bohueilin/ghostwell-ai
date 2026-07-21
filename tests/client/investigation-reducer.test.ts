import { describe, expect, it } from "vitest";

import type { PublicRunEvent } from "../../src/domain/types";
import {
  initialInvestigationState,
  investigationReducer,
} from "../../src/client/investigation-reducer";

const event = (
  sequence: number,
  stage: PublicRunEvent["stage"],
): PublicRunEvent => ({
  id: `event-${sequence}`,
  runId: "recorded:gw-strong-candidate:v1",
  caseId: "gw-strong-candidate",
  sequence,
  timestamp: `2026-07-20T18:00:0${sequence}.000Z`,
  mode: "recorded",
  stage,
  eventType: sequence === 0 ? "run.initialized" : "specialists.started",
  safeSummary: "A bounded public event.",
});

describe("investigation client reducer", () => {
  it("deduplicates and orders public events deterministically", () => {
    let state = investigationReducer(initialInvestigationState, {
      type: "event",
      event: event(1, "SPECIALISTS_RUNNING"),
    });
    state = investigationReducer(state, {
      type: "event",
      event: event(0, "INITIALIZED"),
    });
    state = investigationReducer(state, {
      type: "event",
      event: event(1, "SPECIALISTS_RUNNING"),
    });

    expect(state.events.map(({ sequence }) => sequence)).toEqual([0, 1]);
    expect(state.stage).toBe("SPECIALISTS_RUNNING");
  });

  it("resets without retaining an earlier run", () => {
    const running = investigationReducer(initialInvestigationState, {
      type: "event",
      event: event(0, "INITIALIZED"),
    });

    expect(investigationReducer(running, { type: "reset" })).toEqual(
      initialInvestigationState,
    );
  });
});
