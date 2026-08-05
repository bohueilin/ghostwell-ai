import aerialConfounder from "../../../public/demo/recorded/gw-aerial-confounder.json";
import disagreement from "../../../public/demo/recorded/gw-disagreement.json";
import documentedDuplicate from "../../../public/demo/recorded/gw-documented-duplicate.json";
import negativeControl from "../../../public/demo/recorded/gw-negative-control.json";
import poorModernImagery from "../../../public/demo/recorded/gw-poor-modern-imagery.json";
import strongCandidate from "../../../public/demo/recorded/gw-strong-candidate.json";
import {
  AerialFindingSchema,
  MapFindingSchema,
  MissionBriefSchema,
  RegistryResultSchema,
  SkepticFindingSchema,
  parseWithKnownSources,
} from "../../domain/schemas";
import type {
  AerialFinding,
  MapFinding,
  RegistryResult,
  SkepticFinding,
} from "../../domain/types";
import type {
  AerialAnalysisInput,
  AiProvider,
  MapAnalysisInput,
  MissionBriefInput,
  SkepticAnalysisInput,
} from "../../domain/services";
import { RecordedFixtureSchema, type RecordedFixture } from "./fixture-schema";

const RAW_FIXTURES: Readonly<Record<string, unknown>> = {
  "gw-aerial-confounder": aerialConfounder,
  "gw-disagreement": disagreement,
  "gw-documented-duplicate": documentedDuplicate,
  "gw-negative-control": negativeControl,
  "gw-poor-modern-imagery": poorModernImagery,
  "gw-strong-candidate": strongCandidate,
};

export interface RecordedInvestigation {
  caseId: string;
  expectedDisposition: RecordedFixture["outputs"]["gate"]["disposition"];
  mapFinding: MapFinding;
  aerialFinding: AerialFinding;
  registryResult: RegistryResult;
  skepticFinding: SkepticFinding;
}

function imageQuality(
  status: RecordedFixture["outputs"]["map"]["status"],
  confidence: number,
): MapFinding["imageQuality"] {
  if (status === "insufficient_evidence") return "unusable";
  if (confidence >= 0.75) return "good";
  if (confidence >= 0.5) return "fair";
  return "poor";
}

function requireFixture(caseId: string): RecordedFixture {
  const raw = RAW_FIXTURES[caseId];
  if (raw === undefined) {
    throw new RangeError(`Unknown recorded GhostWell case id: ${caseId}`);
  }
  const fixture = RecordedFixtureSchema.parse(raw);
  if (fixture.caseId !== caseId) {
    throw new Error(`Recorded fixture case mismatch for ${caseId}.`);
  }
  return fixture;
}

function adaptMap(fixture: RecordedFixture): MapFinding {
  const output = fixture.outputs.map;
  const sourceId = output.sourceIds[0]!;
  const knownSourceIds = output.sourceIds;
  const abstained = output.status === "insufficient_evidence";

  return parseWithKnownSources(
    MapFindingSchema,
    {
      status: abstained ? "abstained" : "completed",
      imageQuality: imageQuality(output.status, output.confidence),
      symbolClassification: abstained
        ? "INSUFFICIENT_EVIDENCE"
        : output.strength === "strong"
          ? "LIKELY_WELL_SYMBOL"
          : output.strength === "moderate"
            ? "POSSIBLE_WELL_SYMBOL"
            : "UNLIKELY_WELL_SYMBOL",
      confidenceScore: output.confidence,
      symbolDescription: output.observation,
      adjacentMapContext:
        "The recorded demonstration preserves only bounded visible map context.",
      strongestAmbiguity:
        "The mark may represent an ordinary cartographic feature or print artifact.",
      abstentionReason: abstained
        ? "The recorded image quality is insufficient for a reliable map classification."
        : null,
      evidence: [
        {
          id: `evidence:${fixture.caseId}:map:1`,
          sourceId,
          observation: output.observation,
          strength: output.strength,
        },
      ],
    },
    knownSourceIds,
  );
}

function adaptAerial(fixture: RecordedFixture): AerialFinding {
  const output = fixture.outputs.aerial;
  const sourceId = output.sourceIds[0]!;
  const abstained = output.status === "insufficient_evidence";

  return parseWithKnownSources(
    AerialFindingSchema,
    {
      status: abstained ? "abstained" : "completed",
      imageQuality: imageQuality(output.status, output.confidence),
      // AerialFindingSchema requires a bounded number even when abstained;
      // consumers must consult status before reading this score.
      candidateScore: output.confidence,
      visibleSurfaceCues: [output.observation],
      landUseContext:
        "Only visible surface context in the synthetic demonstration is considered.",
      confounders: [fixture.outputs.skeptic.strongestAlternative],
      strongestAlternativeExplanation:
        fixture.outputs.skeptic.strongestAlternative,
      abstentionReason: abstained
        ? "The recorded modern image is insufficient for independent visual comparison."
        : null,
      evidence: [
        {
          id: `evidence:${fixture.caseId}:aerial:1`,
          sourceId,
          observation: output.observation,
          strength: output.strength,
        },
      ],
    },
    output.sourceIds,
  );
}

function adaptRegistry(fixture: RecordedFixture): RegistryResult {
  return RegistryResultSchema.parse(fixture.outputs.registry);
}

function adaptSkeptic(fixture: RecordedFixture): SkepticFinding {
  const mapSourceId = fixture.outputs.map.sourceIds[0]!;
  const aerialSourceId = fixture.outputs.aerial.sourceIds[0]!;
  const registrySourceId = fixture.outputs.registry.sourceId;
  const reviewedSourceIds = [mapSourceId, aerialSourceId, registrySourceId];

  return parseWithKnownSources(
    SkepticFindingSchema,
    {
      status: "completed",
      verdict: fixture.outputs.skeptic.verdict,
      strongestNonWellAlternative: fixture.outputs.skeptic.strongestAlternative,
      contradictoryEvidence: fixture.outputs.skeptic.contradictoryEvidence.map(
        (observation, index) => ({
          id: `evidence:${fixture.caseId}:skeptic:${index + 1}`,
          sourceId: aerialSourceId,
          observation,
          strength: "moderate" as const,
        }),
      ),
      missingEvidence: fixture.outputs.skeptic.missingEvidence,
      anchoringRisk:
        "Reviewers may anchor on visual similarity without resolving ordinary alternatives.",
      recommendedNextCheck: fixture.outputs.skeptic.recommendedNextCheck,
      confidence: fixture.outputs.skeptic.confidence,
      reviewedSourceIds,
    },
    reviewedSourceIds,
  );
}

export function loadRecordedInvestigation(
  caseId: string,
): RecordedInvestigation {
  const fixture = requireFixture(caseId);
  return {
    caseId,
    expectedDisposition: fixture.outputs.gate.disposition,
    mapFinding: adaptMap(fixture),
    aerialFinding: adaptAerial(fixture),
    registryResult: adaptRegistry(fixture),
    skepticFinding: adaptSkeptic(fixture),
  };
}

export class RecordedAiProvider implements AiProvider {
  readonly mode = "recorded" as const;
  readonly #fixture: RecordedInvestigation;

  constructor(readonly caseId: string) {
    this.#fixture = loadRecordedInvestigation(caseId);
  }

  #assertCase(inputCaseId: string): void {
    if (inputCaseId !== this.caseId) {
      throw new Error(
        `Recorded provider case mismatch: expected ${this.caseId}, received ${inputCaseId}.`,
      );
    }
  }

  async analyzeMap(input: MapAnalysisInput): Promise<MapFinding> {
    this.#assertCase(input.caseId);
    return structuredClone(this.#fixture.mapFinding);
  }

  async analyzeAerial(input: AerialAnalysisInput): Promise<AerialFinding> {
    this.#assertCase(input.caseId);
    return structuredClone(this.#fixture.aerialFinding);
  }

  async challengeEvidence(
    input: SkepticAnalysisInput,
  ): Promise<SkepticFinding> {
    this.#assertCase(input.caseId);
    return structuredClone(this.#fixture.skepticFinding);
  }

  async generateMissionBrief(input: MissionBriefInput) {
    this.#assertCase(input.caseId);
    return MissionBriefSchema.parse({
      id: `mission:${input.runId}`,
      caseId: input.caseId,
      runId: input.runId,
      gateResultId: input.gateResult.id,
      approvalId: input.approval.id,
      generatedAt: "2026-07-20T18:07:00.000Z",
      missionTitle: "Authorized candidate field verification",
      generalizedLocation: input.publicLocation,
      objective:
        "Collect an authorized field observation to determine whether regulated follow-up is warranted.",
      supportingEvidence: [...input.supportingEvidence],
      unresolvedQuestions: [
        "What does an authorized field observation establish about the candidate?",
      ],
      authorizationPrerequisites: [
        "Confirm land-access authority and an approved site-specific work plan.",
        "Use trained personnel and required protective equipment.",
      ],
      safetyStatement:
        "This brief does not establish site safety; authorized personnel must follow the approved safety plan and applicable regulations.",
      stopConditions: [
        "Stop if access authority, required training, or the approved work plan cannot be verified.",
        "Stop and escalate if conditions differ materially from the reviewed plan.",
      ],
      prohibitedActions: [
        "Do not disturb equipment, soil, or infrastructure.",
        "Do not enter restricted property without documented authorization.",
      ],
      signOffFields: [
        { label: "Authorized program reviewer", required: true },
        { label: "Field lead", required: true },
      ],
    });
  }
}
