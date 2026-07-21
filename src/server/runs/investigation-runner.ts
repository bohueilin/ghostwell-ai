import { PublicRunEventSchema } from "../../domain/schemas";
import {
  createInvestigationRun,
  transitionRun,
} from "../../domain/state-machine";
import type { AiProvider } from "../../domain/services";
import type {
  InvestigationRun,
  Provenance,
  PublicRunEvent,
} from "../../domain/types";
import { getPublicCase } from "../../data/case-repository";
import { resolveRegistry } from "../../geo/registry-resolver.server";
import { LiveAiProvider } from "../ai/live-provider";
import { readAiRuntimeConfig } from "../ai/config";
import { OpenAiResponsesTransport } from "../ai/transport";
import { createAiProvider } from "../ai/provider-factory";
import { evaluateRunGate } from "./gate-adapter";
import { resetInvestigationStore, saveInvestigation } from "./store";

export interface StartInvestigationInput {
  caseId: string;
  mode: "recorded" | "live";
  assetBaseUrl: string;
}

export interface InvestigationResult {
  run: InvestigationRun;
  events: readonly PublicRunEvent[];
  providerMetadata: readonly unknown[];
}

export interface InvestigationRunnerDependencies {
  provider?: AiProvider;
}

export class LiveModeUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LiveModeUnavailableError";
  }
}

const REGISTRY_PROVENANCE: Provenance = {
  sourceId: "ghostwell-curated-registry",
  sourceName: "GhostWell shifted USGS DOW demonstration subset",
  sourceUrl: "https://doi.org/10.5066/P91PJETI",
  accessedAt: "2026-07-20",
  snapshotDate: "2026-07-20",
  licenseOrUsageNote:
    "Synthetic shifted records shaped by the CC0 USGS DOW data contract.",
  assetType: "registry",
  provenanceLabel: "Curated derivative",
};

function providerFor(input: StartInvestigationInput): AiProvider {
  if (input.mode === "recorded") {
    return createAiProvider({ mode: "recorded", caseId: input.caseId });
  }

  const config = readAiRuntimeConfig();
  if (!config.enabled) {
    throw new LiveModeUnavailableError(
      "Live analysis is disabled. Recorded Demo remains available.",
    );
  }
  return new LiveAiProvider({
    transport: new OpenAiResponsesTransport(config.apiKey),
    assetBaseUrl: input.assetBaseUrl,
    timeoutMs: config.timeoutMs,
  });
}

function runIdentity(input: StartInvestigationInput): string {
  return input.mode === "recorded"
    ? `recorded:${input.caseId}:v1`
    : `live:${crypto.randomUUID()}`;
}

function createClock(mode: StartInvestigationInput["mode"]): () => string {
  if (mode === "live") return () => new Date().toISOString();
  let tick = 0;
  const base = Date.parse("2026-07-20T18:00:00.000Z");
  return () => new Date(base + tick++ * 1_000).toISOString();
}

function metadataFor(provider: AiProvider): readonly unknown[] {
  if (
    "getSafeMetadata" in provider &&
    typeof provider.getSafeMetadata === "function"
  ) {
    const metadata = provider.getSafeMetadata();
    return Array.isArray(metadata) ? structuredClone(metadata) : [];
  }
  return [];
}

export async function startInvestigation(
  input: StartInvestigationInput,
  dependencies: InvestigationRunnerDependencies = {},
): Promise<InvestigationResult> {
  const publicCase = getPublicCase(input.caseId);
  const historical = publicCase.assets.find(
    ({ assetType }) => assetType === "historical_map",
  );
  const aerial = publicCase.assets.find(
    ({ assetType }) => assetType === "aerial",
  );
  const provenance = publicCase.provenance[0];
  if (
    historical === undefined ||
    aerial === undefined ||
    provenance === undefined
  ) {
    throw new Error(
      `Case ${input.caseId} is missing required evidence assets.`,
    );
  }

  const provider = dependencies.provider ?? providerFor(input);
  if (provider.mode !== input.mode) {
    throw new Error(
      "Injected provider mode does not match the requested run mode.",
    );
  }

  const runId = runIdentity(input);
  const timestamp = createClock(input.mode);
  const events: PublicRunEvent[] = [];
  const publish = (
    run: InvestigationRun,
    eventType: PublicRunEvent["eventType"],
    safeSummary: string,
    at: string,
    extra: Pick<PublicRunEvent, "outputRef" | "disposition"> = {},
  ): void => {
    events.push(
      PublicRunEventSchema.parse({
        id: `${runId}:event:${events.length}`,
        runId,
        caseId: input.caseId,
        sequence: events.length,
        timestamp: at,
        mode: input.mode,
        stage: run.stage,
        eventType,
        safeSummary,
        ...extra,
      }),
    );
  };

  const initializedAt = timestamp();
  let run = createInvestigationRun({
    id: runId,
    caseId: input.caseId,
    mode: input.mode,
    knownSourceIds: [historical.id, aerial.id, REGISTRY_PROVENANCE.sourceId],
    startedAt: initializedAt,
  });
  publish(
    run,
    "run.initialized",
    `${input.mode === "recorded" ? "Recorded" : "Live"} investigation initialized.`,
    initializedAt,
  );

  const specialistsAt = timestamp();
  run = transitionRun(run, { type: "START_SPECIALISTS", at: specialistsAt });
  publish(
    run,
    "specialists.started",
    "Independent map and aerial specialists started; registry resolution remains deterministic.",
    specialistsAt,
  );

  const [mapFinding, aerialFinding, registryResult] = await Promise.all([
    provider.analyzeMap({
      runId,
      caseId: input.caseId,
      asset: historical,
      provenance,
    }),
    provider.analyzeAerial({
      runId,
      caseId: input.caseId,
      asset: aerial,
      provenance,
    }),
    Promise.resolve(resolveRegistry(input.caseId)),
  ]);

  const mapAt = timestamp();
  run = transitionRun(run, {
    type: "RECORD_MAP_FINDING",
    at: mapAt,
    finding: mapFinding,
  });
  publish(
    run,
    "map.completed",
    "Map specialist returned a schema-validated finding.",
    mapAt,
    { outputRef: `finding:${runId}:map` },
  );

  const aerialAt = timestamp();
  run = transitionRun(run, {
    type: "RECORD_AERIAL_FINDING",
    at: aerialAt,
    finding: aerialFinding,
  });
  publish(
    run,
    "aerial.completed",
    "Aerial specialist returned a schema-validated finding.",
    aerialAt,
    { outputRef: `finding:${runId}:aerial` },
  );

  const registryAt = timestamp();
  run = transitionRun(run, {
    type: "RECORD_REGISTRY_RESULT",
    at: registryAt,
    result: registryResult,
  });
  publish(
    run,
    "registry.resolved",
    "The deterministic registry resolver completed its distance check.",
    registryAt,
    { outputRef: `registry:${runId}` },
  );

  const validatedAt = timestamp();
  run = transitionRun(run, { type: "VALIDATE_SPECIALISTS", at: validatedAt });
  publish(
    run,
    "specialists.validated",
    "Specialist outputs passed source and schema validation.",
    validatedAt,
  );

  const skepticFinding = await provider.challengeEvidence({
    runId,
    caseId: input.caseId,
    mapFinding,
    aerialFinding,
    registryResult,
    provenance: [provenance, REGISTRY_PROVENANCE],
  });
  const skepticAt = timestamp();
  if (skepticFinding.status === "unavailable") {
    run = transitionRun(run, {
      type: "FAIL_RUN",
      at: skepticAt,
      failureCode: "SKEPTIC_UNAVAILABLE",
      safeMessage:
        "The skeptic review was unavailable, so policy evaluation did not run.",
    });
    publish(
      run,
      "run.failed",
      "The skeptic review was unavailable; the run stopped before policy evaluation.",
      skepticAt,
    );
    saveInvestigation({ run, events, provider });
    return { run, events, providerMetadata: metadataFor(provider) };
  }

  run = transitionRun(run, {
    type: "RECORD_SKEPTIC_FINDING",
    at: skepticAt,
    finding: skepticFinding,
  });
  publish(
    run,
    "skeptic.completed",
    "The skeptic challenged alternatives and missing evidence.",
    skepticAt,
    { outputRef: `finding:${runId}:skeptic` },
  );

  const gateAt = timestamp();
  const gateResult = evaluateRunGate({ run, evaluatedAt: gateAt });
  run = transitionRun(run, {
    type: "RECORD_GATE_RESULT",
    at: gateAt,
    result: gateResult,
  });
  publish(
    run,
    "gate.evaluated",
    `Deterministic policy returned ${gateResult.disposition}.`,
    gateAt,
    { outputRef: gateResult.id, disposition: gateResult.disposition },
  );

  if (gateResult.disposition === "FIELD_VERIFICATION_RECOMMENDED") {
    const approvalAt = timestamp();
    publish(
      run,
      "approval.required",
      "Mission generation remains locked until an authorized human approval is recorded.",
      approvalAt,
      { disposition: gateResult.disposition },
    );
  }

  saveInvestigation({ run, events, provider });
  return { run, events, providerMetadata: metadataFor(provider) };
}

export function resetRunStoreForTests(): void {
  resetInvestigationStore();
}
