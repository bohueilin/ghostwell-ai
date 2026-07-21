import type { PublicRunEvent, RunStage } from "../domain/types";

export interface InvestigationClientState {
  status: "idle" | "running" | "complete" | "failed";
  stage: RunStage | null;
  events: readonly PublicRunEvent[];
  error: string | null;
}

export type InvestigationClientAction =
  | { type: "event"; event: PublicRunEvent }
  | { type: "error"; safeMessage: string }
  | { type: "reset" };

export const initialInvestigationState: InvestigationClientState = {
  status: "idle",
  stage: null,
  events: [],
  error: null,
};

function statusForStage(stage: RunStage): InvestigationClientState["status"] {
  if (stage === "FAILED") return "failed";
  if (stage === "GATE_EVALUATED" || stage === "MISSION_READY") {
    return "complete";
  }
  return "running";
}

export function investigationReducer(
  state: InvestigationClientState,
  action: InvestigationClientAction,
): InvestigationClientState {
  if (action.type === "reset") return initialInvestigationState;
  if (action.type === "error") {
    return { ...state, status: "failed", error: action.safeMessage };
  }

  const eventsById = new Map(state.events.map((event) => [event.id, event]));
  eventsById.set(action.event.id, action.event);
  const events = [...eventsById.values()].sort(
    (left, right) => left.sequence - right.sequence,
  );
  const latest = events.at(-1)!;

  return {
    status: statusForStage(latest.stage),
    stage: latest.stage,
    events,
    error: null,
  };
}
