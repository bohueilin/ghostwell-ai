import { describe, expect, it } from "vitest";

import {
  AerialFindingSchema,
  ApprovalEventSchema,
  AuditEventSchema,
  CaseSchema,
  GateDispositionSchema,
  GateResultSchema,
  MapFindingSchema,
  MissionBriefSchema,
  PublicCaseSchema,
  PublicRunEventSchema,
  RegistryResultSchema,
  RunModeSchema,
  RunStageSchema,
  ServerCaseSchema,
  SkepticFindingSchema,
  parseWithKnownSources,
} from "../../src/domain/schemas";

const historicalProvenance = {
  sourceId: "source-historical-map",
  sourceName: "County historical atlas",
  sourceUrl: "https://example.test/historical-map",
  acquisitionDate: "2026-07-20",
  accessedAt: "2026-07-20",
  licenseOrUsageNote: "Synthetic demo derivative.",
  assetType: "historical_map",
  provenanceLabel: "Curated derivative",
} as const;

const aerialProvenance = {
  sourceId: "source-modern-aerial",
  sourceName: "Modern aerial demo image",
  sourceUrl: "https://example.test/aerial",
  acquisitionDate: "2026-07-20",
  accessedAt: "2026-07-20",
  licenseOrUsageNote: "Synthetic demo image.",
  assetType: "aerial",
  provenanceLabel: "Synthetic demonstration",
  disclosure: "This is a synthetic demonstration image, not field evidence.",
} as const;

const registryProvenance = {
  sourceId: "source-registry",
  sourceName: "Public registry snapshot",
  sourceUrl: "https://example.test/registry",
  acquisitionDate: "2026-07-20",
  accessedAt: "2026-07-20",
  snapshotDate: "2026-07-20",
  licenseOrUsageNote: "Synthetic registry subset.",
  assetType: "registry",
  provenanceLabel: "Synthetic demonstration",
  disclosure: "This registry subset is synthetic demonstration data.",
} as const;

const publicCase = {
  id: "case-001",
  title: "Historical symbol requires review",
  summary: "A generalized case assembled for a deterministic demo.",
  archetype: "historical-symbol-modern-cue",
  publicLocation: {
    county: "Example County",
    state: "Pennsylvania",
    country: "United States",
  },
  provenance: [historicalProvenance, aerialProvenance, registryProvenance],
  assets: [
    {
      id: "asset-historical-map",
      sourceId: historicalProvenance.sourceId,
      assetType: "historical_map",
      uri: "/demo/case-001/historical-map.png",
      mediaType: "image/png",
      altText: "Historical map crop with an annotated candidate region.",
    },
    {
      id: "asset-modern-aerial",
      sourceId: aerialProvenance.sourceId,
      assetType: "aerial",
      uri: "/demo/case-001/aerial.png",
      mediaType: "image/png",
      altText: "Modern aerial crop of the generalized candidate area.",
    },
  ],
} as const;

const historicalEvidence = {
  id: "evidence-map-001",
  sourceId: historicalProvenance.sourceId,
  observation: "A circular symbol matches one documented legend form.",
  region: { x: 0.36, y: 0.41, width: 0.08, height: 0.09 },
  strength: "strong",
} as const;

const aerialEvidence = {
  id: "evidence-aerial-001",
  sourceId: aerialProvenance.sourceId,
  observation: "A compact surface feature is visible in the modern image.",
  region: { x: 0.44, y: 0.39, width: 0.07, height: 0.08 },
  strength: "moderate",
} as const;

const mapFinding = {
  status: "completed",
  imageQuality: "good",
  symbolClassification: "LIKELY_WELL_SYMBOL",
  confidenceScore: 0.82,
  symbolDescription: "A small circular mark with a central point.",
  adjacentMapContext: "The mark is near a historical access track.",
  strongestAmbiguity: "The symbol could represent another mapped utility.",
  abstentionReason: null,
  evidence: [historicalEvidence],
} as const;

const aerialFinding = {
  status: "completed",
  imageQuality: "good",
  candidateScore: 0.67,
  visibleSurfaceCues: ["Compact circular surface feature"],
  landUseContext: "Mixed rural and light industrial land use.",
  confounders: ["Drainage structure", "Utility access point"],
  strongestAlternativeExplanation: "A drainage or utility feature.",
  abstentionReason: null,
  evidence: [aerialEvidence],
} as const;

const registryResult = {
  sourceId: registryProvenance.sourceId,
  sourceName: registryProvenance.sourceName,
  snapshotDate: "2026-07-20",
  nearestRecordDistanceM: 314.2,
  recordsWithin100M: 0,
  recordsWithin500M: 1,
  coordinateQuality: "high",
  relationship: "NO_DOCUMENTED_MATCH_WITHIN_100M",
} as const;

const skepticFinding = {
  status: "completed",
  verdict: "PLAUSIBLE_CANDIDATE",
  strongestNonWellAlternative: "A mapped utility feature.",
  contradictoryEvidence: [
    {
      ...aerialEvidence,
      id: "evidence-skeptic-001",
      observation:
        "The feature is visually compatible with a utility access point.",
      strength: "weak",
    },
  ],
  missingEvidence: ["No field photograph or instrument reading is available."],
  anchoringRisk: "Both visual interpretations may anchor on circular shape.",
  recommendedNextCheck:
    "Authorized field inspection with calibrated equipment.",
  confidence: 0.61,
  reviewedSourceIds: [
    historicalProvenance.sourceId,
    aerialProvenance.sourceId,
    registryProvenance.sourceId,
  ],
} as const;

const gateResult = {
  id: "gate-result-001",
  caseId: publicCase.id,
  runId: "run-001",
  evaluatedAt: "2026-07-20T18:00:00.000Z",
  evaluationAuthority: "server-policy",
  inputFingerprint: "sha256:demo-gate-input-fingerprint",
  policyVersion: "ghostwell-gate-v1",
  disposition: "FIELD_VERIFICATION_RECOMMENDED",
  rules: [
    {
      ruleId: "historical-score",
      status: "passed",
      observedValue: 0.82,
      threshold: 0.75,
      rationale: "The historical symbol score clears the configured threshold.",
    },
  ],
} as const;

const approvalEvent = {
  id: "approval-001",
  caseId: publicCase.id,
  runId: "run-001",
  gateResultId: gateResult.id,
  approvedAt: "2026-07-20T18:01:00.000Z",
  approvedBy: "authorized-reviewer",
  recordedBy: "server",
  decision: "APPROVED",
  safeSummary: "An authorized reviewer approved mission brief generation.",
} as const;

const missionBrief = {
  id: "mission-001",
  caseId: publicCase.id,
  runId: "run-001",
  gateResultId: gateResult.id,
  approvalId: approvalEvent.id,
  generatedAt: "2026-07-20T18:02:00.000Z",
  missionTitle: "Authorized candidate verification",
  generalizedLocation: publicCase.publicLocation,
  objective: "Determine whether the candidate warrants regulated follow-up.",
  supportingEvidence: [
    {
      evidenceId: historicalEvidence.id,
      sourceId: historicalEvidence.sourceId,
      summary: historicalEvidence.observation,
    },
  ],
  unresolvedQuestions: ["What does an authorized on-site inspection observe?"],
  authorizationPrerequisites: ["Written land-access authorization"],
  safetyStatement:
    "Authorized trained personnel must follow the approved site-safety plan.",
  stopConditions: ["Stop if access authorization cannot be verified."],
  prohibitedActions: ["Do not disturb equipment or enter restricted areas."],
  signOffFields: [
    { label: "Field lead", required: true },
    { label: "Safety lead", required: true },
  ],
} as const;

describe("case contracts", () => {
  it("uses the exact four provenance labels", async () => {
    const { ProvenanceLabelSchema } = await import("../../src/domain/schemas");

    expect(ProvenanceLabelSchema.options).toEqual([
      "Real public source",
      "Curated derivative",
      "Synthetic demonstration",
      "Recorded model output",
    ]);
  });

  it("requires public disclosure for synthetic and recorded provenance", () => {
    const undisclosed = { ...aerialProvenance, disclosure: undefined };

    expect(() =>
      CaseSchema.parse({
        ...publicCase,
        provenance: [historicalProvenance, undisclosed, registryProvenance],
      }),
    ).toThrow(/disclosure/);
  });

  it("keeps public cases generalized while server cases hold exact coordinates", () => {
    expect(CaseSchema.parse(publicCase)).toEqual(publicCase);
    expect(PublicCaseSchema.parse(publicCase)).toEqual(publicCase);

    expect(
      ServerCaseSchema.parse({
        ...publicCase,
        candidateCoordinates: { latitude: 40.123456, longitude: -79.654321 },
      }).candidateCoordinates,
    ).toEqual({ latitude: 40.123456, longitude: -79.654321 });

    expect(() =>
      PublicCaseSchema.parse({
        ...publicCase,
        candidateCoordinates: { latitude: 40.123456, longitude: -79.654321 },
      }),
    ).toThrow();
    expect(() =>
      PublicCaseSchema.parse({
        ...publicCase,
        publicLocation: { ...publicCase.publicLocation, latitude: 40.123456 },
      }),
    ).toThrow();
  });

  it("requires every case asset to reference declared provenance", () => {
    expect(() =>
      CaseSchema.parse({
        ...publicCase,
        assets: [
          {
            ...publicCase.assets[0],
            sourceId: "source-not-declared",
          },
        ],
      }),
    ).toThrow(/source-not-declared/);
  });
});

describe("model-visible schemas", () => {
  it("accepts finite scores from zero through one", () => {
    expect(MapFindingSchema.parse(mapFinding).confidenceScore).toBe(0.82);
    expect(
      MapFindingSchema.parse({ ...mapFinding, confidenceScore: 0 })
        .confidenceScore,
    ).toBe(0);
    expect(
      MapFindingSchema.parse({ ...mapFinding, confidenceScore: 1 })
        .confidenceScore,
    ).toBe(1);
  });

  it.each([-0.01, 1.01, Number.POSITIVE_INFINITY, Number.NaN])(
    "rejects an invalid score of %s",
    (confidenceScore) => {
      expect(() =>
        MapFindingSchema.parse({ ...mapFinding, confidenceScore }),
      ).toThrow();
    },
  );

  it("allows only the three policy dispositions", () => {
    expect(GateDispositionSchema.options).toEqual([
      "REJECTED",
      "DESK_REVIEW",
      "FIELD_VERIFICATION_RECOMMENDED",
    ]);
    expect(() => GateDispositionSchema.parse("CONFIRMED_WELL")).toThrow();
  });

  it("requires server provenance for gate results and approvals", () => {
    expect(() =>
      GateResultSchema.parse({
        ...gateResult,
        evaluationAuthority: "client",
      }),
    ).toThrow();
    expect(() =>
      ApprovalEventSchema.parse({ ...approvalEvent, recordedBy: "client" }),
    ).toThrow();
  });

  it("rejects missing and unknown source references at a validation boundary", () => {
    const missingSource = {
      ...mapFinding,
      evidence: [{ ...historicalEvidence, sourceId: undefined }],
    };

    expect(() => MapFindingSchema.parse(missingSource)).toThrow();
    expect(() =>
      parseWithKnownSources(MapFindingSchema, mapFinding, [
        "source-modern-aerial",
      ]),
    ).toThrow(/source-historical-map/);
    expect(
      parseWithKnownSources(MapFindingSchema, mapFinding, [
        "source-historical-map",
      ]),
    ).toEqual(mapFinding);
  });

  it("validates each specialist, policy, approval, mission, and audit shape", () => {
    expect(AerialFindingSchema.parse(aerialFinding)).toEqual(aerialFinding);
    expect(RegistryResultSchema.parse(registryResult)).toEqual(registryResult);
    expect(SkepticFindingSchema.parse(skepticFinding)).toEqual(skepticFinding);
    expect(GateResultSchema.parse(gateResult)).toEqual(gateResult);
    expect(ApprovalEventSchema.parse(approvalEvent)).toEqual(approvalEvent);
    expect(MissionBriefSchema.parse(missionBrief)).toEqual(missionBrief);
    expect(
      AuditEventSchema.parse({
        id: "audit-001",
        caseId: publicCase.id,
        runId: "run-001",
        timestamp: "2026-07-20T18:00:00.000Z",
        actor: "evidence-gate",
        eventType: "gate.evaluated",
        safeSummary: "The deterministic evidence gate completed.",
        inputRefs: ["skeptic-finding-001"],
        outputRef: gateResult.id,
        latencyMs: 4,
        mode: "recorded",
      }).eventType,
    ).toBe("gate.evaluated");
  });
});

describe("run contracts", () => {
  it("uses the same run stages for recorded and live modes", () => {
    expect(RunModeSchema.options).toEqual(["recorded", "live"]);
    expect(RunStageSchema.parse("AWAITING_APPROVAL")).toBe("AWAITING_APPROVAL");
  });

  it("keeps public events coordinate-free and strict", () => {
    const event = {
      id: "public-event-001",
      runId: "run-001",
      caseId: publicCase.id,
      sequence: 7,
      timestamp: "2026-07-20T18:00:00.000Z",
      mode: "recorded",
      stage: "AWAITING_APPROVAL",
      eventType: "approval.required",
      safeSummary: "Human authorization is required before mission generation.",
      outputRef: gateResult.id,
      disposition: "FIELD_VERIFICATION_RECOMMENDED",
    } as const;

    expect(PublicRunEventSchema.parse(event)).toEqual(event);
    expect(() =>
      PublicRunEventSchema.parse({
        ...event,
        coordinates: { latitude: 40.123456, longitude: -79.654321 },
      }),
    ).toThrow();
  });
});
