import { z } from "zod";

import {
  AerialFindingSchema,
  ApprovalEventSchema,
  AssetTypeSchema,
  AuditEventSchema,
  AuditEventTypeSchema,
  CaseAssetSchema,
  CaseSchema,
  CoordinateQualitySchema,
  CoordinateSchema,
  EvidenceItemSchema,
  EvidenceRegionSchema,
  FindingStatusSchema,
  GateDispositionSchema,
  GateResultSchema,
  GateRuleSchema,
  GateRuleStatusSchema,
  GeneralizedLocationSchema,
  ImageQualitySchema,
  InvestigationRunSchema,
  MapFindingSchema,
  MissionBriefSchema,
  MissionEvidenceReferenceSchema,
  MissionSignOffFieldSchema,
  ProvenanceSchema,
  ProvenanceLabelSchema,
  PublicCaseSchema,
  PublicCaseSummarySchema,
  PublicRunEventSchema,
  PublicRunEventTypeSchema,
  RegistryRelationshipSchema,
  RegistryResultSchema,
  RunModeSchema,
  RunFailureSchema,
  RunStageSchema,
  ScoreSchema,
  ServerCaseSchema,
  SkepticFindingSchema,
} from "./schemas";

export type Score = z.infer<typeof ScoreSchema>;
export type RunMode = z.infer<typeof RunModeSchema>;
export type RunStage = z.infer<typeof RunStageSchema>;
export type RunFailure = z.infer<typeof RunFailureSchema>;
export type AssetType = z.infer<typeof AssetTypeSchema>;
export type ProvenanceLabel = z.infer<typeof ProvenanceLabelSchema>;
export type Provenance = z.infer<typeof ProvenanceSchema>;
export type CaseAsset = z.infer<typeof CaseAssetSchema>;
export type GeneralizedLocation = z.infer<typeof GeneralizedLocationSchema>;
export type Coordinate = z.infer<typeof CoordinateSchema>;
export type Case = z.infer<typeof CaseSchema>;
export type PublicCase = z.infer<typeof PublicCaseSchema>;
export type ServerCase = z.infer<typeof ServerCaseSchema>;
export type PublicCaseSummary = z.infer<typeof PublicCaseSummarySchema>;
export type EvidenceRegion = z.infer<typeof EvidenceRegionSchema>;
export type EvidenceItem = z.infer<typeof EvidenceItemSchema>;
export type FindingStatus = z.infer<typeof FindingStatusSchema>;
export type ImageQuality = z.infer<typeof ImageQualitySchema>;
export type MapFinding = z.infer<typeof MapFindingSchema>;
export type AerialFinding = z.infer<typeof AerialFindingSchema>;
export type RegistryRelationship = z.infer<typeof RegistryRelationshipSchema>;
export type CoordinateQuality = z.infer<typeof CoordinateQualitySchema>;
export type RegistryResult = z.infer<typeof RegistryResultSchema>;
export type SkepticFinding = z.infer<typeof SkepticFindingSchema>;
export type GateDisposition = z.infer<typeof GateDispositionSchema>;
export type GateRuleStatus = z.infer<typeof GateRuleStatusSchema>;
export type GateRule = z.infer<typeof GateRuleSchema>;
export type GateResult = z.infer<typeof GateResultSchema>;
export type ApprovalEvent = z.infer<typeof ApprovalEventSchema>;
export type MissionEvidenceReference = z.infer<
  typeof MissionEvidenceReferenceSchema
>;
export type MissionSignOffField = z.infer<typeof MissionSignOffFieldSchema>;
export type MissionBrief = z.infer<typeof MissionBriefSchema>;
export type AuditEventType = z.infer<typeof AuditEventTypeSchema>;
export type AuditEvent = z.infer<typeof AuditEventSchema>;
export type PublicRunEventType = z.infer<typeof PublicRunEventTypeSchema>;
export type PublicRunEvent = z.infer<typeof PublicRunEventSchema>;
export type InvestigationRun = z.infer<typeof InvestigationRunSchema>;
