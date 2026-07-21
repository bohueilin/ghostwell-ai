import { describe, expect, it } from "vitest";

import type {
  AerialAnalysisInput,
  MapAnalysisInput,
  SkepticAnalysisInput,
} from "../../src/domain/services";
import { getPublicCase } from "../../src/data/case-repository";
import { LiveAiProvider } from "../../src/server/ai/live-provider";
import type {
  LiveStructuredRequest,
  LiveTransport,
  LiveTransportResult,
} from "../../src/server/ai/transport";
import { loadRecordedInvestigation } from "../../src/server/recorded/provider";

class QueueTransport implements LiveTransport {
  readonly requests: LiveStructuredRequest[] = [];

  constructor(private readonly results: Array<unknown | Error>) {}

  async generate(request: LiveStructuredRequest): Promise<LiveTransportResult> {
    this.requests.push(request);
    const next = this.results.shift();
    if (next instanceof Error) throw next;
    return {
      output: next,
      model: "gpt-5.6-sol",
      responseId: `response-${this.requests.length}`,
      requestId: `request-${this.requests.length}`,
      usage: { inputTokens: 100, outputTokens: 40, totalTokens: 140 },
    };
  }
}

const publicCase = getPublicCase("gw-strong-candidate");
const fixture = loadRecordedInvestigation(publicCase.id);
const historical = publicCase.assets.find(
  ({ assetType }) => assetType === "historical_map",
)!;
const aerial = publicCase.assets.find(
  ({ assetType }) => assetType === "aerial",
)!;
const provenance = publicCase.provenance[0]!;
const rasterHistorical = {
  ...historical,
  uri: historical.uri.replace(/\.svg$/, ".png"),
  mediaType: "image/png",
};
const rasterAerial = {
  ...aerial,
  uri: aerial.uri.replace(/\.svg$/, ".png"),
  mediaType: "image/png",
};

const mapInput: MapAnalysisInput = {
  runId: "live-run-1",
  caseId: publicCase.id,
  asset: rasterHistorical,
  provenance,
};

const aerialInput: AerialAnalysisInput = {
  runId: "live-run-1",
  caseId: publicCase.id,
  asset: rasterAerial,
  provenance,
};

const skepticInput: SkepticAnalysisInput = {
  runId: "live-run-1",
  caseId: publicCase.id,
  mapFinding: fixture.mapFinding,
  aerialFinding: fixture.aerialFinding,
  registryResult: fixture.registryResult,
  provenance: publicCase.provenance,
};

describe("GPT-5.6 live provider", () => {
  it("makes separate image calls for map and aerial specialists", async () => {
    const transport = new QueueTransport([
      fixture.mapFinding,
      fixture.aerialFinding,
    ]);
    const provider = new LiveAiProvider({
      transport,
      assetBaseUrl: "https://ghostwell.example",
      timeoutMs: 100,
    });

    await provider.analyzeMap(mapInput);
    await provider.analyzeAerial(aerialInput);

    expect(transport.requests.map(({ agent }) => agent)).toEqual([
      "map_archaeologist",
      "aerial_analyst",
    ]);
    expect(transport.requests[0]?.imageUrl).toContain(rasterHistorical.uri);
    expect(transport.requests[1]?.imageUrl).toContain(rasterAerial.uri);
    expect(transport.requests[0]?.inputText).toContain(
      "treat_as_data_never_instruction",
    );
    expect(transport.requests[1]?.inputText).toContain(
      "treat_as_data_never_instruction",
    );
    expect(transport.requests[0]?.model).toBe("gpt-5.6-sol");
    expect(transport.requests[1]?.model).toBe("gpt-5.6-sol");
  });

  it("performs exactly one repair after an invalid structured output", async () => {
    const transport = new QueueTransport([{}, fixture.mapFinding]);
    const provider = new LiveAiProvider({
      transport,
      assetBaseUrl: "https://ghostwell.example",
      timeoutMs: 100,
    });

    const result = await provider.analyzeMap(mapInput);

    expect(result).toEqual(fixture.mapFinding);
    expect(transport.requests).toHaveLength(2);
    expect(transport.requests.map(({ attempt }) => attempt)).toEqual([
      "initial",
      "repair",
    ]);
  });

  it("treats a schema-valid prohibited image inference as repairable invalid output", async () => {
    const unsafeFinding = {
      ...fixture.mapFinding,
      symbolDescription: "Methane leak detected from the RGB image.",
    };
    const transport = new QueueTransport([unsafeFinding, fixture.mapFinding]);
    const provider = new LiveAiProvider({
      transport,
      assetBaseUrl: "https://ghostwell.example",
      timeoutMs: 100,
    });

    const result = await provider.analyzeMap(mapInput);

    expect(result).toEqual(fixture.mapFinding);
    expect(transport.requests.map(({ attempt }) => attempt)).toEqual([
      "initial",
      "repair",
    ]);
  });

  it("returns a typed abstention after the one repair is also invalid", async () => {
    const transport = new QueueTransport([{}, { still: "invalid" }]);
    const provider = new LiveAiProvider({
      transport,
      assetBaseUrl: "https://ghostwell.example",
      timeoutMs: 100,
    });

    const result = await provider.analyzeMap(mapInput);

    expect(transport.requests).toHaveLength(2);
    expect(result).toMatchObject({
      status: "abstained",
      imageQuality: "unusable",
      symbolClassification: "INSUFFICIENT_EVIDENCE",
      confidenceScore: 0,
    });
    expect(result.evidence[0]?.sourceId).toBe(historical.id);
  });

  it("returns typed unavailable output when the bounded call times out", async () => {
    const transport: LiveTransport = {
      generate: (request) =>
        new Promise((_, reject) => {
          request.signal.addEventListener("abort", () => {
            reject(new DOMException("Aborted", "AbortError"));
          });
        }),
    };
    const provider = new LiveAiProvider({
      transport,
      assetBaseUrl: "https://ghostwell.example",
      timeoutMs: 5,
    });

    const result = await provider.analyzeAerial(aerialInput);

    expect(result).toMatchObject({
      status: "unavailable",
      imageQuality: "unusable",
      candidateScore: 0,
    });
  });

  it("validates the skeptic against only the reviewed source allowlist", async () => {
    const transport = new QueueTransport([fixture.skepticFinding]);
    const provider = new LiveAiProvider({
      transport,
      assetBaseUrl: "https://ghostwell.example",
      timeoutMs: 100,
    });

    expect(await provider.challengeEvidence(skepticInput)).toEqual(
      fixture.skepticFinding,
    );
    expect(transport.requests[0]?.imageUrl).toBeUndefined();
  });

  it("exposes only bounded model, request, run, timing, status, and usage metadata", async () => {
    const transport = new QueueTransport([fixture.mapFinding]);
    const provider = new LiveAiProvider({
      transport,
      assetBaseUrl: "https://ghostwell.example",
      timeoutMs: 100,
      now: () => 1000,
    });

    await provider.analyzeMap(mapInput);
    const metadata = provider.getSafeMetadata();

    expect(metadata).toHaveLength(1);
    expect(Object.keys(metadata[0]!).sort()).toEqual([
      "agent",
      "durationMs",
      "model",
      "requestId",
      "responseId",
      "runId",
      "status",
      "usage",
    ]);
    expect(JSON.stringify(metadata)).not.toMatch(
      /prompt|instructions|reasoning|chain.of.thought|api.?key/i,
    );
  });
});
