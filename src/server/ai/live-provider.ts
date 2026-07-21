import type { z } from "zod";

import {
  buildAerialRequestEnvelope,
  buildMapRequestEnvelope,
  buildSkepticRequestEnvelope,
} from "../../agents/prompts";
import {
  AerialFindingSchema,
  MapFindingSchema,
  MissionBriefSchema,
  SkepticFindingSchema,
  parseWithKnownSources,
} from "../../domain/schemas";
import type {
  AerialFinding,
  MapFinding,
  MissionBrief,
  SkepticFinding,
} from "../../domain/types";
import type {
  AerialAnalysisInput,
  AiProvider,
  MapAnalysisInput,
  MissionBriefInput,
  SkepticAnalysisInput,
} from "../../domain/services";
import { assertSafePublicCopy } from "../../guardrails/public-copy";
import type {
  LiveAgentName,
  LiveStructuredRequest,
  LiveTransport,
  LiveTransportResult,
  SafeTokenUsage,
} from "./transport";

export interface SafeProviderCallMetadata {
  agent: LiveAgentName;
  runId: string;
  model: string;
  responseId?: string;
  requestId?: string;
  usage?: SafeTokenUsage;
  durationMs: number;
  status: "completed" | "repaired" | "abstained" | "unavailable";
}

export interface LiveAiProviderOptions {
  transport: LiveTransport;
  assetBaseUrl: string;
  timeoutMs: number;
  now?: () => number;
}

interface StructuredCall<T> {
  agent: LiveAgentName;
  runId: string;
  instructions: string;
  inputText: string;
  imageUrl?: string;
  schema: z.ZodType<T>;
  schemaName: string;
  validate: (output: unknown) => T;
  fallback: (status: "abstained" | "unavailable") => T;
}

function collectFindingSourceIds(input: SkepticAnalysisInput): string[] {
  return [
    ...input.mapFinding.evidence.map(({ sourceId }) => sourceId),
    ...input.aerialFinding.evidence.map(({ sourceId }) => sourceId),
    input.registryResult.sourceId,
  ].filter((sourceId, index, values) => values.indexOf(sourceId) === index);
}

function fallbackMap(
  input: MapAnalysisInput,
  status: "abstained" | "unavailable",
): MapFinding {
  return MapFindingSchema.parse({
    status,
    imageQuality: "unusable",
    symbolClassification: "INSUFFICIENT_EVIDENCE",
    confidenceScore: 0,
    symbolDescription: "No validated map finding is available.",
    adjacentMapContext: "No validated adjacent map context is available.",
    strongestAmbiguity: "The source could not be evaluated reliably.",
    abstentionReason:
      status === "unavailable"
        ? "The bounded live map analysis was unavailable."
        : "The live map output did not pass strict validation after one repair.",
    evidence: [
      {
        id: `evidence:${input.caseId}:map:abstention`,
        sourceId: input.asset.id,
        observation: "The specialist abstained; no visual claim is made.",
        strength: "weak",
      },
    ],
  });
}

function fallbackAerial(
  input: AerialAnalysisInput,
  status: "abstained" | "unavailable",
): AerialFinding {
  return AerialFindingSchema.parse({
    status,
    imageQuality: "unusable",
    candidateScore: 0,
    visibleSurfaceCues: [],
    landUseContext: "No validated modern-image context is available.",
    confounders: [],
    strongestAlternativeExplanation:
      "The source could not be evaluated reliably.",
    abstentionReason:
      status === "unavailable"
        ? "The bounded live aerial analysis was unavailable."
        : "The live aerial output did not pass strict validation after one repair.",
    evidence: [
      {
        id: `evidence:${input.caseId}:aerial:abstention`,
        sourceId: input.asset.id,
        observation: "The specialist abstained; no visual claim is made.",
        strength: "weak",
      },
    ],
  });
}

function fallbackSkeptic(
  input: SkepticAnalysisInput,
  status: "abstained" | "unavailable",
): SkepticFinding {
  return SkepticFindingSchema.parse({
    status,
    verdict: "UNRESOLVED",
    strongestNonWellAlternative:
      "No validated skeptical alternative is available.",
    contradictoryEvidence: [],
    missingEvidence: ["A validated skeptic review is required."],
    anchoringRisk:
      "Without a skeptic review, visual agreement may be overweighted.",
    recommendedNextCheck: "Hold for human desk review.",
    confidence: 0,
    reviewedSourceIds: collectFindingSourceIds(input),
  });
}

function isAbort(error: unknown): boolean {
  return (
    (error instanceof DOMException && error.name === "AbortError") ||
    (error instanceof Error && error.name === "AbortError")
  );
}

function validatePublicOutput<T>(value: T): T {
  assertSafePublicCopy(JSON.stringify(value));
  return value;
}

export class LiveAiProvider implements AiProvider {
  readonly mode = "live" as const;
  readonly #transport: LiveTransport;
  readonly #assetBaseUrl: string;
  readonly #timeoutMs: number;
  readonly #now: () => number;
  readonly #metadata: SafeProviderCallMetadata[] = [];

  constructor(options: LiveAiProviderOptions) {
    this.#transport = options.transport;
    this.#assetBaseUrl = options.assetBaseUrl;
    this.#timeoutMs = options.timeoutMs;
    this.#now = options.now ?? Date.now;
  }

  getSafeMetadata(): readonly SafeProviderCallMetadata[] {
    return this.#metadata.map((entry) => ({
      ...entry,
      usage: entry.usage === undefined ? undefined : { ...entry.usage },
    }));
  }

  async #callStructured<T>(call: StructuredCall<T>): Promise<T> {
    const startedAt = this.#now();
    let lastResponse: LiveTransportResult | undefined;

    for (const attempt of ["initial", "repair"] as const) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), this.#timeoutMs);
      const request: LiveStructuredRequest = {
        agent: call.agent,
        runId: call.runId,
        model: "gpt-5.6-sol",
        instructions:
          attempt === "initial"
            ? call.instructions
            : `${call.instructions} The prior output failed strict validation. Repair the structure once; do not add unsupported claims.`,
        inputText: call.inputText,
        imageUrl: call.imageUrl,
        schema: call.schema as z.ZodType<unknown>,
        schemaName: call.schemaName,
        attempt,
        signal: controller.signal,
      };

      try {
        lastResponse = await this.#transport.generate(request);
      } catch (error) {
        clearTimeout(timeout);
        this.#metadata.push({
          agent: call.agent,
          runId: call.runId,
          model: "gpt-5.6-sol",
          durationMs: Math.max(0, this.#now() - startedAt),
          status: "unavailable",
        });
        if (isAbort(error)) return call.fallback("unavailable");
        return call.fallback("unavailable");
      } finally {
        clearTimeout(timeout);
      }

      try {
        const output = call.validate(lastResponse.output);
        this.#metadata.push({
          agent: call.agent,
          runId: call.runId,
          model: lastResponse.model,
          responseId: lastResponse.responseId,
          requestId: lastResponse.requestId,
          usage: lastResponse.usage,
          durationMs: Math.max(0, this.#now() - startedAt),
          status: attempt === "initial" ? "completed" : "repaired",
        });
        return output;
      } catch {
        if (attempt === "initial") continue;
      }
    }

    this.#metadata.push({
      agent: call.agent,
      runId: call.runId,
      model: lastResponse?.model ?? "gpt-5.6-sol",
      responseId: lastResponse?.responseId,
      requestId: lastResponse?.requestId,
      usage: lastResponse?.usage,
      durationMs: Math.max(0, this.#now() - startedAt),
      status: "abstained",
    });
    return call.fallback("abstained");
  }

  async analyzeMap(input: MapAnalysisInput): Promise<MapFinding> {
    const envelope = buildMapRequestEnvelope(input, this.#assetBaseUrl);
    return this.#callStructured({
      agent: envelope.agent,
      runId: input.runId,
      instructions: envelope.instructions,
      inputText: JSON.stringify(envelope.input),
      imageUrl: envelope.input.imageUrl,
      schema: MapFindingSchema,
      schemaName: "ghostwell_map_finding",
      validate: (output) =>
        validatePublicOutput(
          parseWithKnownSources(MapFindingSchema, output, [input.asset.id]),
        ),
      fallback: (status) => fallbackMap(input, status),
    });
  }

  async analyzeAerial(input: AerialAnalysisInput): Promise<AerialFinding> {
    const envelope = buildAerialRequestEnvelope(input, this.#assetBaseUrl);
    return this.#callStructured({
      agent: envelope.agent,
      runId: input.runId,
      instructions: envelope.instructions,
      inputText: JSON.stringify(envelope.input),
      imageUrl: envelope.input.imageUrl,
      schema: AerialFindingSchema,
      schemaName: "ghostwell_aerial_finding",
      validate: (output) =>
        validatePublicOutput(
          parseWithKnownSources(AerialFindingSchema, output, [input.asset.id]),
        ),
      fallback: (status) => fallbackAerial(input, status),
    });
  }

  async challengeEvidence(
    input: SkepticAnalysisInput,
  ): Promise<SkepticFinding> {
    const envelope = buildSkepticRequestEnvelope(input);
    const knownSourceIds = collectFindingSourceIds(input);
    return this.#callStructured({
      agent: envelope.agent,
      runId: input.runId,
      instructions: envelope.instructions,
      inputText: JSON.stringify(envelope.input),
      schema: SkepticFindingSchema,
      schemaName: "ghostwell_skeptic_finding",
      validate: (output) =>
        validatePublicOutput(
          parseWithKnownSources(SkepticFindingSchema, output, knownSourceIds),
        ),
      fallback: (status) => fallbackSkeptic(input, status),
    });
  }

  async generateMissionBrief(input: MissionBriefInput): Promise<MissionBrief> {
    const knownSourceIds = input.supportingEvidence.map(
      ({ sourceId }) => sourceId,
    );
    const fallback = (): MissionBrief => {
      throw new Error(
        "Live mission output was unavailable; no mission brief was generated.",
      );
    };
    return this.#callStructured({
      agent: "mission_brief",
      runId: input.runId,
      instructions:
        "Draft a bounded field-verification brief from the authorized evidence references. Do not add coordinates, hazards, legal conclusions, or new evidence. Preserve human authorization and stop conditions. Return only the strict structured brief.",
      inputText: JSON.stringify(input),
      schema: MissionBriefSchema,
      schemaName: "ghostwell_mission_brief",
      validate: (output) =>
        validatePublicOutput(
          parseWithKnownSources(MissionBriefSchema, output, knownSourceIds),
        ),
      fallback,
    });
  }
}
