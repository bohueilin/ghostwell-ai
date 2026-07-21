import { z } from "zod";

const IdentifierSchema = z.string().trim().min(1).max(160);
const RecordedObservationSchema = z.strictObject({
  status: z.enum(["complete", "insufficient_evidence"]),
  observation: z.string().trim().min(1).max(800),
  strength: z.enum(["weak", "moderate", "strong"]),
  confidence: z.number().finite().min(0).max(1),
  sourceIds: z.array(IdentifierSchema).min(1),
});

export const RecordedFixtureSchema = z.strictObject({
  schemaVersion: z.literal(1),
  caseId: IdentifierSchema,
  mode: z.literal("recorded"),
  provenanceLabel: z.literal("Recorded model output"),
  provenanceArtifactId: IdentifierSchema,
  outputs: z.strictObject({
    map: RecordedObservationSchema,
    aerial: RecordedObservationSchema,
    registry: z.strictObject({
      sourceId: IdentifierSchema,
      sourceName: z.string().trim().min(1),
      snapshotDate: z.iso.date(),
      nearestRecordDistanceM: z.number().finite().nonnegative().nullable(),
      recordsWithin100M: z.number().int().nonnegative(),
      recordsWithin500M: z.number().int().nonnegative(),
      coordinateQuality: z.enum(["high", "medium", "low", "unknown"]),
      relationship: z.enum([
        "POSSIBLE_DUPLICATE",
        "NO_DOCUMENTED_MATCH_WITHIN_100M",
        "AMBIGUOUS",
        "NO_DATA",
      ]),
    }),
    skeptic: z.strictObject({
      verdict: z.enum([
        "LIKELY_FALSE_POSITIVE",
        "UNRESOLVED",
        "PLAUSIBLE_CANDIDATE",
      ]),
      strongestAlternative: z.string().trim().min(1).max(800),
      contradictoryEvidence: z.array(z.string().trim().min(1).max(800)),
      missingEvidence: z.array(z.string().trim().min(1).max(800)),
      recommendedNextCheck: z.string().trim().min(1).max(800),
      confidence: z.number().finite().min(0).max(1),
    }),
    gate: z.strictObject({
      disposition: z.enum([
        "REJECTED",
        "DESK_REVIEW",
        "FIELD_VERIFICATION_RECOMMENDED",
      ]),
      safeSummary: z.string().trim().min(1).max(800),
      ruleIds: z.array(IdentifierSchema).min(1),
    }),
  }),
});

export type RecordedFixture = z.infer<typeof RecordedFixtureSchema>;
