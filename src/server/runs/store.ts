import type { AiProvider } from "../../domain/services";
import type {
  ApprovalEvent,
  InvestigationRun,
  PublicRunEvent,
} from "../../domain/types";

export interface StoredApproval {
  event: ApprovalEvent;
  authoritySource: "recorded_demo" | "authenticated_reviewer";
}

export interface StoredInvestigation {
  run: InvestigationRun;
  events: readonly PublicRunEvent[];
  provider: AiProvider;
  approval?: StoredApproval;
}

class InMemoryRunStore {
  readonly #runs = new Map<string, StoredInvestigation>();

  set(record: StoredInvestigation): void {
    this.#runs.set(record.run.id, {
      ...record,
      run: structuredClone(record.run),
      events: structuredClone(record.events),
      approval:
        record.approval === undefined
          ? undefined
          : structuredClone(record.approval),
    });
  }

  get(runId: string): StoredInvestigation | null {
    const record = this.#runs.get(runId);
    if (record === undefined) return null;
    return {
      ...record,
      run: structuredClone(record.run),
      events: structuredClone(record.events),
      approval:
        record.approval === undefined
          ? undefined
          : structuredClone(record.approval),
    };
  }

  clear(): void {
    this.#runs.clear();
  }
}

const runStore = new InMemoryRunStore();

export function saveInvestigation(record: StoredInvestigation): void {
  runStore.set(record);
}

export function loadInvestigation(runId: string): StoredInvestigation | null {
  return runStore.get(runId);
}

export function resetInvestigationStore(): void {
  runStore.clear();
}
