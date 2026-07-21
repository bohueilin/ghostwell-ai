import type {
  AerialFinding,
  ApprovalEvent,
  AssetType,
  CaseAsset,
  Coordinate,
  GateResult,
  GeneralizedLocation,
  MapFinding,
  MissionBrief,
  MissionEvidenceReference,
  Provenance,
  PublicCase,
  PublicCaseSummary,
  PublicRunEvent,
  RegistryResult,
  RunMode,
  ServerCase,
  SkepticFinding,
} from "./types";

export interface CaseRepository {
  listPublicCases(): Promise<readonly PublicCaseSummary[]>;
  getPublicCase(caseId: string): Promise<PublicCase | null>;
  getServerCase(caseId: string): Promise<ServerCase | null>;
}

export interface MapAnalysisInput {
  runId: string;
  caseId: string;
  asset: CaseAsset;
  provenance: Provenance;
}

export interface AerialAnalysisInput {
  runId: string;
  caseId: string;
  asset: CaseAsset;
  provenance: Provenance;
}

export interface SkepticAnalysisInput {
  runId: string;
  caseId: string;
  mapFinding: MapFinding;
  aerialFinding: AerialFinding;
  registryResult: RegistryResult;
  provenance: readonly Provenance[];
}

export interface MissionBriefInput {
  runId: string;
  caseId: string;
  publicLocation: GeneralizedLocation;
  gateResult: GateResult;
  approval: ApprovalEvent;
  supportingEvidence: readonly MissionEvidenceReference[];
}

/**
 * Recorded and live providers implement this same output port. Provider-specific
 * request construction, repair attempts, and tracing remain outside the domain.
 */
export interface AiProvider {
  readonly mode: RunMode;
  analyzeMap(input: MapAnalysisInput): Promise<MapFinding>;
  analyzeAerial(input: AerialAnalysisInput): Promise<AerialFinding>;
  challengeEvidence(input: SkepticAnalysisInput): Promise<SkepticFinding>;
  generateMissionBrief(input: MissionBriefInput): Promise<MissionBrief>;
}

export interface RegistryResolutionInput {
  caseId: string;
  candidateCoordinates: Coordinate;
  provenance: Provenance;
}

export interface RegistryResolver {
  resolveRegistry(input: RegistryResolutionInput): Promise<RegistryResult>;
}

export interface GateEvaluationInput {
  caseId: string;
  runId: string;
  mapFinding: MapFinding;
  aerialFinding: AerialFinding;
  registryResult: RegistryResult;
  skepticFinding: SkepticFinding;
  independentSourceTypes: readonly AssetType[];
}

export interface EvidenceGate {
  evaluate(input: GateEvaluationInput): GateResult;
}

export interface InvestigationEventStream {
  publish(event: PublicRunEvent): Promise<void>;
  events(runId: string): AsyncIterable<PublicRunEvent>;
}
