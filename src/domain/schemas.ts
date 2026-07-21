import { z } from "zod";

const NonEmptyStringSchema = z.string().trim().min(1);
const IdentifierSchema = NonEmptyStringSchema.max(160);
const IsoDateSchema = z.iso.date();
const IsoDateTimeSchema = z.iso.datetime({ offset: true });

export const ScoreSchema = z.number().finite().min(0).max(1);

export const RunModeSchema = z.enum(["recorded", "live"]);

export const RunStageSchema = z.enum([
  "INITIALIZED",
  "SPECIALISTS_RUNNING",
  "SPECIALISTS_COMPLETE",
  "EVIDENCE_VALIDATED",
  "SKEPTIC_COMPLETE",
  "GATE_EVALUATED",
  "AWAITING_APPROVAL",
  "APPROVED",
  "MISSION_READY",
  "FAILED",
]);

export const AssetTypeSchema = z.enum([
  "historical_map",
  "aerial",
  "registry",
  "field",
  "synthetic",
]);

export const ProvenanceLabelSchema = z.enum([
  "Real public source",
  "Curated derivative",
  "Synthetic demonstration",
  "Recorded model output",
]);

export const ProvenanceSchema = z
  .strictObject({
    sourceId: IdentifierSchema,
    sourceName: NonEmptyStringSchema,
    sourceUrl: z.url(),
    acquisitionDate: IsoDateSchema.optional(),
    accessedAt: IsoDateSchema,
    snapshotDate: IsoDateSchema.optional(),
    licenseOrUsageNote: NonEmptyStringSchema,
    assetType: AssetTypeSchema,
    provenanceLabel: ProvenanceLabelSchema,
    disclosure: NonEmptyStringSchema.optional(),
  })
  .superRefine((provenance, context) => {
    const requiresDisclosure =
      provenance.provenanceLabel === "Synthetic demonstration" ||
      provenance.provenanceLabel === "Recorded model output";

    if (requiresDisclosure && provenance.disclosure === undefined) {
      context.addIssue({
        code: "custom",
        message: `${provenance.provenanceLabel} provenance requires a public disclosure.`,
        path: ["disclosure"],
      });
    }
  });

export const CaseAssetSchema = z.strictObject({
  id: IdentifierSchema,
  sourceId: IdentifierSchema,
  assetType: AssetTypeSchema,
  uri: NonEmptyStringSchema,
  mediaType: NonEmptyStringSchema,
  altText: NonEmptyStringSchema,
});

export const GeneralizedLocationSchema = z.strictObject({
  county: NonEmptyStringSchema,
  state: NonEmptyStringSchema,
  country: NonEmptyStringSchema,
});

export const CoordinateSchema = z.strictObject({
  latitude: z.number().finite().min(-90).max(90),
  longitude: z.number().finite().min(-180).max(180),
});

const CaseObjectSchema = z.strictObject({
  id: IdentifierSchema,
  title: NonEmptyStringSchema,
  summary: NonEmptyStringSchema,
  archetype: IdentifierSchema,
  publicLocation: GeneralizedLocationSchema,
  provenance: z.array(ProvenanceSchema).min(1),
  assets: z.array(CaseAssetSchema).min(1),
});

type CaseObject = z.infer<typeof CaseObjectSchema>;

function validateCaseSources(
  value: CaseObject,
  context: z.RefinementCtx,
): void {
  const knownSourceIds = new Set(
    value.provenance.map(({ sourceId }) => sourceId),
  );

  if (knownSourceIds.size !== value.provenance.length) {
    context.addIssue({
      code: "custom",
      message: "Case provenance sourceId values must be unique.",
      path: ["provenance"],
    });
  }

  value.assets.forEach((asset, index) => {
    if (!knownSourceIds.has(asset.sourceId)) {
      context.addIssue({
        code: "custom",
        message: `Unknown case asset sourceId: ${asset.sourceId}`,
        path: ["assets", index, "sourceId"],
      });
    }
  });
}

export const CaseSchema = CaseObjectSchema.superRefine(validateCaseSources);
export const PublicCaseSchema = CaseSchema;

export const ServerCaseSchema = CaseObjectSchema.extend({
  candidateCoordinates: CoordinateSchema,
}).superRefine(validateCaseSources);

export const PublicCaseSummarySchema = z.strictObject({
  id: IdentifierSchema,
  title: NonEmptyStringSchema,
  summary: NonEmptyStringSchema,
  archetype: IdentifierSchema,
  publicLocation: GeneralizedLocationSchema,
});

export const EvidenceRegionSchema = z
  .strictObject({
    x: ScoreSchema,
    y: ScoreSchema,
    width: ScoreSchema.positive(),
    height: ScoreSchema.positive(),
  })
  .superRefine((region, context) => {
    if (region.x + region.width > 1) {
      context.addIssue({
        code: "custom",
        message: "Evidence region exceeds the normalized horizontal boundary.",
        path: ["width"],
      });
    }
    if (region.y + region.height > 1) {
      context.addIssue({
        code: "custom",
        message: "Evidence region exceeds the normalized vertical boundary.",
        path: ["height"],
      });
    }
  });

export const EvidenceItemSchema = z.strictObject({
  id: IdentifierSchema,
  sourceId: IdentifierSchema,
  observation: NonEmptyStringSchema,
  region: EvidenceRegionSchema.optional(),
  strength: z.enum(["weak", "moderate", "strong"]),
});

export const FindingStatusSchema = z.enum([
  "completed",
  "abstained",
  "unavailable",
]);

export const ImageQualitySchema = z.enum(["good", "fair", "poor", "unusable"]);

export const MapFindingSchema = z.strictObject({
  status: FindingStatusSchema,
  imageQuality: ImageQualitySchema,
  symbolClassification: z.enum([
    "LIKELY_WELL_SYMBOL",
    "POSSIBLE_WELL_SYMBOL",
    "UNLIKELY_WELL_SYMBOL",
    "INSUFFICIENT_EVIDENCE",
  ]),
  confidenceScore: ScoreSchema,
  symbolDescription: NonEmptyStringSchema,
  adjacentMapContext: NonEmptyStringSchema,
  strongestAmbiguity: NonEmptyStringSchema,
  abstentionReason: NonEmptyStringSchema.nullable(),
  evidence: z.array(EvidenceItemSchema).min(1),
});

export const AerialFindingSchema = z.strictObject({
  status: FindingStatusSchema,
  imageQuality: ImageQualitySchema,
  candidateScore: ScoreSchema,
  visibleSurfaceCues: z.array(NonEmptyStringSchema),
  landUseContext: NonEmptyStringSchema,
  confounders: z.array(NonEmptyStringSchema),
  strongestAlternativeExplanation: NonEmptyStringSchema,
  abstentionReason: NonEmptyStringSchema.nullable(),
  evidence: z.array(EvidenceItemSchema).min(1),
});

export const RegistryRelationshipSchema = z.enum([
  "POSSIBLE_DUPLICATE",
  "NO_DOCUMENTED_MATCH_WITHIN_100M",
  "AMBIGUOUS",
  "NO_DATA",
]);

export const CoordinateQualitySchema = z.enum([
  "high",
  "medium",
  "low",
  "unknown",
]);

export const RegistryResultSchema = z.strictObject({
  sourceId: IdentifierSchema,
  sourceName: NonEmptyStringSchema,
  snapshotDate: IsoDateSchema,
  nearestRecordDistanceM: z.number().finite().nonnegative().nullable(),
  recordsWithin100M: z.number().int().nonnegative(),
  recordsWithin500M: z.number().int().nonnegative(),
  coordinateQuality: CoordinateQualitySchema,
  relationship: RegistryRelationshipSchema,
});

export const SkepticFindingSchema = z.strictObject({
  status: FindingStatusSchema,
  verdict: z.enum([
    "LIKELY_FALSE_POSITIVE",
    "UNRESOLVED",
    "PLAUSIBLE_CANDIDATE",
  ]),
  strongestNonWellAlternative: NonEmptyStringSchema,
  contradictoryEvidence: z.array(EvidenceItemSchema),
  missingEvidence: z.array(NonEmptyStringSchema),
  anchoringRisk: NonEmptyStringSchema,
  recommendedNextCheck: NonEmptyStringSchema,
  confidence: ScoreSchema,
  reviewedSourceIds: z.array(IdentifierSchema).min(1),
});

export const GateDispositionSchema = z.enum([
  "REJECTED",
  "DESK_REVIEW",
  "FIELD_VERIFICATION_RECOMMENDED",
]);

export const GateRuleStatusSchema = z.enum([
  "passed",
  "failed",
  "not_applicable",
]);

const GateValueSchema = z.union([
  NonEmptyStringSchema,
  z.number().finite(),
  z.boolean(),
  z.null(),
]);

export const GateRuleSchema = z.strictObject({
  ruleId: IdentifierSchema,
  status: GateRuleStatusSchema,
  observedValue: GateValueSchema,
  threshold: GateValueSchema,
  rationale: NonEmptyStringSchema,
});

export const GateResultSchema = z.strictObject({
  id: IdentifierSchema,
  caseId: IdentifierSchema,
  runId: IdentifierSchema,
  evaluatedAt: IsoDateTimeSchema,
  evaluationAuthority: z.literal("server-policy"),
  inputFingerprint: NonEmptyStringSchema.max(256),
  policyVersion: IdentifierSchema,
  disposition: GateDispositionSchema,
  rules: z.array(GateRuleSchema).min(1),
});

export const ApprovalEventSchema = z.strictObject({
  id: IdentifierSchema,
  caseId: IdentifierSchema,
  runId: IdentifierSchema,
  gateResultId: IdentifierSchema,
  approvedAt: IsoDateTimeSchema,
  approvedBy: IdentifierSchema,
  recordedBy: z.literal("server"),
  decision: z.literal("APPROVED"),
  safeSummary: NonEmptyStringSchema.max(280),
});

export const MissionEvidenceReferenceSchema = z.strictObject({
  evidenceId: IdentifierSchema,
  sourceId: IdentifierSchema,
  summary: NonEmptyStringSchema,
});

export const MissionSignOffFieldSchema = z.strictObject({
  label: NonEmptyStringSchema,
  required: z.boolean(),
});

export const MissionBriefSchema = z.strictObject({
  id: IdentifierSchema,
  caseId: IdentifierSchema,
  runId: IdentifierSchema,
  gateResultId: IdentifierSchema,
  approvalId: IdentifierSchema,
  generatedAt: IsoDateTimeSchema,
  missionTitle: NonEmptyStringSchema,
  generalizedLocation: GeneralizedLocationSchema,
  objective: NonEmptyStringSchema,
  supportingEvidence: z.array(MissionEvidenceReferenceSchema).min(1),
  unresolvedQuestions: z.array(NonEmptyStringSchema).min(1),
  authorizationPrerequisites: z.array(NonEmptyStringSchema).min(1),
  safetyStatement: NonEmptyStringSchema,
  stopConditions: z.array(NonEmptyStringSchema).min(1),
  prohibitedActions: z.array(NonEmptyStringSchema).min(1),
  signOffFields: z.array(MissionSignOffFieldSchema).min(1),
});

export const AuditEventTypeSchema = z.enum([
  "run.initialized",
  "specialists.started",
  "map.completed",
  "aerial.completed",
  "registry.resolved",
  "specialists.validated",
  "skeptic.completed",
  "gate.evaluated",
  "approval.recorded",
  "mission.generated",
  "run.failed",
]);

export const AuditEventSchema = z.strictObject({
  id: IdentifierSchema,
  caseId: IdentifierSchema,
  runId: IdentifierSchema,
  timestamp: IsoDateTimeSchema,
  actor: IdentifierSchema,
  eventType: AuditEventTypeSchema,
  safeSummary: NonEmptyStringSchema.max(280),
  inputRefs: z.array(IdentifierSchema),
  outputRef: IdentifierSchema.optional(),
  latencyMs: z.number().finite().nonnegative().optional(),
  mode: RunModeSchema,
});

export const PublicRunEventTypeSchema = z.enum([
  "run.initialized",
  "specialists.started",
  "map.completed",
  "aerial.completed",
  "registry.resolved",
  "specialists.validated",
  "skeptic.completed",
  "gate.evaluated",
  "approval.required",
  "approval.recorded",
  "mission.generated",
  "run.failed",
]);

export const PublicRunEventSchema = z.strictObject({
  id: IdentifierSchema,
  runId: IdentifierSchema,
  caseId: IdentifierSchema,
  sequence: z.number().int().nonnegative(),
  timestamp: IsoDateTimeSchema,
  mode: RunModeSchema,
  stage: RunStageSchema,
  eventType: PublicRunEventTypeSchema,
  safeSummary: NonEmptyStringSchema.max(280),
  outputRef: IdentifierSchema.optional(),
  disposition: GateDispositionSchema.optional(),
});

type SourceReference = {
  path: PropertyKey[];
  sourceId: string;
};

function collectSourceReferences(
  value: unknown,
  path: PropertyKey[] = [],
): SourceReference[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      collectSourceReferences(item, [...path, index]),
    );
  }

  if (typeof value !== "object" || value === null) {
    return [];
  }

  return Object.entries(value).flatMap(([key, entry]) => {
    if (key === "sourceId" && typeof entry === "string") {
      return [{ path: [...path, key], sourceId: entry }];
    }
    if (key === "reviewedSourceIds" && Array.isArray(entry)) {
      return entry.flatMap((sourceId, index) =>
        typeof sourceId === "string"
          ? [{ path: [...path, key, index], sourceId }]
          : [],
      );
    }
    return collectSourceReferences(entry, [...path, key]);
  });
}

export function parseWithKnownSources<TSchema extends z.ZodType>(
  schema: TSchema,
  input: unknown,
  knownSourceIds: readonly string[],
): z.infer<TSchema> {
  const knownSources = new Set(
    z.array(IdentifierSchema).min(1).parse(knownSourceIds),
  );

  return schema
    .superRefine((value, context) => {
      const references = collectSourceReferences(value);
      if (references.length === 0) {
        context.addIssue({
          code: "custom",
          message: "Model output must reference at least one known sourceId.",
        });
      }

      references.forEach(({ path, sourceId }) => {
        if (!knownSources.has(sourceId)) {
          context.addIssue({
            code: "custom",
            message: `Unknown sourceId: ${sourceId}`,
            path,
          });
        }
      });
    })
    .parse(input);
}

export const RunFailureSchema = z.strictObject({
  code: IdentifierSchema,
  safeMessage: NonEmptyStringSchema.max(280),
  failedAt: IsoDateTimeSchema,
});

const InvestigationRunObjectSchema = z.strictObject({
  id: IdentifierSchema,
  caseId: IdentifierSchema,
  mode: RunModeSchema,
  stage: RunStageSchema,
  knownSourceIds: z.array(IdentifierSchema).min(1),
  startedAt: IsoDateTimeSchema,
  updatedAt: IsoDateTimeSchema,
  mapFinding: MapFindingSchema.optional(),
  aerialFinding: AerialFindingSchema.optional(),
  registryResult: RegistryResultSchema.optional(),
  skepticFinding: SkepticFindingSchema.optional(),
  gateResult: GateResultSchema.optional(),
  approval: ApprovalEventSchema.optional(),
  missionBrief: MissionBriefSchema.optional(),
  failure: RunFailureSchema.optional(),
});

type InvestigationRunObject = z.infer<typeof InvestigationRunObjectSchema>;
type RunOutputKey =
  | "mapFinding"
  | "aerialFinding"
  | "registryResult"
  | "skepticFinding"
  | "gateResult"
  | "approval"
  | "missionBrief"
  | "failure";

const specialistKeys = [
  "mapFinding",
  "aerialFinding",
  "registryResult",
] as const satisfies readonly RunOutputKey[];

const downstreamKeys = [
  "skepticFinding",
  "gateResult",
  "approval",
  "missionBrief",
] as const satisfies readonly RunOutputKey[];

function requireRunFields(
  run: InvestigationRunObject,
  fields: readonly RunOutputKey[],
  context: z.RefinementCtx,
): void {
  fields.forEach((field) => {
    if (run[field] === undefined) {
      context.addIssue({
        code: "custom",
        message: `${run.stage} requires ${field}.`,
        path: [field],
      });
    }
  });
}

function forbidRunFields(
  run: InvestigationRunObject,
  fields: readonly RunOutputKey[],
  context: z.RefinementCtx,
): void {
  fields.forEach((field) => {
    if (run[field] !== undefined) {
      context.addIssue({
        code: "custom",
        message: `${run.stage} cannot contain ${field}.`,
        path: [field],
      });
    }
  });
}

function requireMatchingRunIdentity(
  run: InvestigationRunObject,
  value: { caseId: string; runId: string } | undefined,
  field: "gateResult" | "approval" | "missionBrief",
  context: z.RefinementCtx,
): void {
  if (value === undefined) {
    return;
  }
  if (value.caseId !== run.caseId) {
    context.addIssue({
      code: "custom",
      message: `${field}.caseId must match the investigation run.`,
      path: [field, "caseId"],
    });
  }
  if (value.runId !== run.id) {
    context.addIssue({
      code: "custom",
      message: `${field}.runId must match the investigation run.`,
      path: [field, "runId"],
    });
  }
}

export const InvestigationRunSchema = InvestigationRunObjectSchema.superRefine(
  (run, context) => {
    const knownSources = new Set(run.knownSourceIds);
    if (knownSources.size !== run.knownSourceIds.length) {
      context.addIssue({
        code: "custom",
        message: "knownSourceIds must be unique.",
        path: ["knownSourceIds"],
      });
    }

    const sourceBoundOutputs = {
      mapFinding: run.mapFinding,
      aerialFinding: run.aerialFinding,
      registryResult: run.registryResult,
      skepticFinding: run.skepticFinding,
      missionBrief: run.missionBrief,
    };
    collectSourceReferences(sourceBoundOutputs).forEach(
      ({ path, sourceId }) => {
        if (!knownSources.has(sourceId)) {
          context.addIssue({
            code: "custom",
            message: `Unknown run sourceId: ${sourceId}`,
            path,
          });
        }
      },
    );

    requireMatchingRunIdentity(run, run.gateResult, "gateResult", context);
    requireMatchingRunIdentity(run, run.approval, "approval", context);
    requireMatchingRunIdentity(run, run.missionBrief, "missionBrief", context);

    if (run.skepticFinding !== undefined) {
      requireRunFields(run, specialistKeys, context);
    }
    if (run.gateResult !== undefined && run.skepticFinding === undefined) {
      context.addIssue({
        code: "custom",
        message: "A gate result requires a validated skeptic finding.",
        path: ["gateResult"],
      });
    }
    if (run.approval !== undefined) {
      if (run.gateResult === undefined) {
        context.addIssue({
          code: "custom",
          message: "An approval requires a server gate result.",
          path: ["approval"],
        });
      } else {
        if (run.gateResult.disposition !== "FIELD_VERIFICATION_RECOMMENDED") {
          context.addIssue({
            code: "custom",
            message:
              "Approval is invalid unless field verification is recommended.",
            path: ["approval"],
          });
        }
        if (run.approval.gateResultId !== run.gateResult.id) {
          context.addIssue({
            code: "custom",
            message: "Approval must reference this run's gate result.",
            path: ["approval", "gateResultId"],
          });
        }
      }
    }
    if (run.missionBrief !== undefined) {
      if (run.approval === undefined || run.gateResult === undefined) {
        context.addIssue({
          code: "custom",
          message: "A mission brief requires both server gate and approval.",
          path: ["missionBrief"],
        });
      } else {
        if (run.missionBrief.gateResultId !== run.gateResult.id) {
          context.addIssue({
            code: "custom",
            message: "Mission brief must reference this run's gate result.",
            path: ["missionBrief", "gateResultId"],
          });
        }
        if (run.missionBrief.approvalId !== run.approval.id) {
          context.addIssue({
            code: "custom",
            message: "Mission brief must reference this run's approval.",
            path: ["missionBrief", "approvalId"],
          });
        }
      }
    }

    switch (run.stage) {
      case "INITIALIZED":
        forbidRunFields(
          run,
          [...specialistKeys, ...downstreamKeys, "failure"],
          context,
        );
        break;
      case "SPECIALISTS_RUNNING":
        forbidRunFields(run, [...downstreamKeys, "failure"], context);
        break;
      case "SPECIALISTS_COMPLETE":
      case "EVIDENCE_VALIDATED":
        requireRunFields(run, specialistKeys, context);
        forbidRunFields(run, [...downstreamKeys, "failure"], context);
        break;
      case "SKEPTIC_COMPLETE":
        requireRunFields(run, [...specialistKeys, "skepticFinding"], context);
        forbidRunFields(
          run,
          ["gateResult", "approval", "missionBrief", "failure"],
          context,
        );
        break;
      case "GATE_EVALUATED":
        requireRunFields(
          run,
          [...specialistKeys, "skepticFinding", "gateResult"],
          context,
        );
        forbidRunFields(run, ["approval", "missionBrief", "failure"], context);
        if (run.gateResult?.disposition === "FIELD_VERIFICATION_RECOMMENDED") {
          context.addIssue({
            code: "custom",
            message: "A recommended gate result must enter AWAITING_APPROVAL.",
            path: ["stage"],
          });
        }
        break;
      case "AWAITING_APPROVAL":
        requireRunFields(
          run,
          [...specialistKeys, "skepticFinding", "gateResult"],
          context,
        );
        forbidRunFields(run, ["approval", "missionBrief", "failure"], context);
        if (run.gateResult?.disposition !== "FIELD_VERIFICATION_RECOMMENDED") {
          context.addIssue({
            code: "custom",
            message:
              "AWAITING_APPROVAL requires FIELD_VERIFICATION_RECOMMENDED.",
            path: ["gateResult", "disposition"],
          });
        }
        break;
      case "APPROVED":
        requireRunFields(
          run,
          [...specialistKeys, "skepticFinding", "gateResult", "approval"],
          context,
        );
        forbidRunFields(run, ["missionBrief", "failure"], context);
        break;
      case "MISSION_READY":
        requireRunFields(
          run,
          [
            ...specialistKeys,
            "skepticFinding",
            "gateResult",
            "approval",
            "missionBrief",
          ],
          context,
        );
        forbidRunFields(run, ["failure"], context);
        break;
      case "FAILED":
        requireRunFields(run, ["failure"], context);
        forbidRunFields(run, ["missionBrief"], context);
        break;
    }
  },
);
