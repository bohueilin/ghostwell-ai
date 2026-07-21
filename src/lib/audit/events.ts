import { z } from "zod";

import {
  AuditEventSchema,
  AuditEventTypeSchema,
  RunModeSchema,
} from "../../domain/schemas";
import type { AuditEvent, AuditEventType, RunMode } from "../../domain/types";

const IdentifierSchema = z.string().trim().min(1).max(160);

const SafeAuditInputSchema = z.strictObject({
  id: IdentifierSchema,
  caseId: IdentifierSchema,
  runId: IdentifierSchema,
  timestamp: z.iso.datetime({ offset: true }),
  actor: IdentifierSchema,
  eventType: AuditEventTypeSchema,
  summary: z.string().trim().min(1).max(2_000),
  inputRefs: z.array(IdentifierSchema),
  outputRef: IdentifierSchema.optional(),
  latencyMs: z.number().finite().nonnegative().optional(),
  mode: RunModeSchema,
});

export interface SafeAuditInput {
  readonly id: string;
  readonly caseId: string;
  readonly runId: string;
  readonly timestamp: string;
  readonly actor: string;
  readonly eventType: AuditEventType;
  readonly summary: string;
  readonly inputRefs: readonly string[];
  readonly outputRef?: string;
  readonly latencyMs?: number;
  readonly mode: RunMode;
}

const unsafeSummaryPatterns = [
  /<\/?think>/i,
  /\b(?:private\s+)?chain[-\s]of[-\s]thought\b/i,
  /\bprivate reasoning\b/i,
  /\braw prompt\b/i,
  /\b(?:system|developer) prompt\b/i,
  /\b(?:latitude|longitude)\b/i,
  /\bconfirmed undocumented well\b/i,
  /\bmethane leak detected\b/i,
  /\bsafe site\b/i,
  /\bno risk\b/i,
];

const exactCoordinatePairPattern =
  /[-+]?\d{1,2}\.\d{4,}\s*[,/]\s*[-+]?\d{1,3}\.\d{4,}/;

const regulatoryApprovalPhrasePattern = /\bregulatory approval\b/i;
const regulatoryApprovalLimitations = [
  /\b(?:does|do|did) not (?:establish|grant|confer|constitute|imply|represent) regulatory approval\b/gi,
  /\b(?:is|are|was|were) not (?:a )?regulatory approval\b/gi,
  /\bno regulatory approval\b/gi,
];

function containsPositiveRegulatoryApprovalClaim(summary: string): boolean {
  const withoutLimitations = regulatoryApprovalLimitations.reduce(
    (remaining, limitation) => remaining.replace(limitation, ""),
    summary,
  );

  return regulatoryApprovalPhrasePattern.test(withoutLimitations);
}

export class UnsafeAuditSummaryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UnsafeAuditSummaryError";
  }
}

export function assertSafeAuditSummary(summary: string): string {
  const normalized = summary.replace(/\s+/g, " ").trim();

  if (normalized.length === 0 || normalized.length > 280) {
    throw new UnsafeAuditSummaryError(
      "Audit summary must contain between 1 and 280 public-safe characters.",
    );
  }
  if (
    exactCoordinatePairPattern.test(normalized) ||
    containsPositiveRegulatoryApprovalClaim(normalized) ||
    unsafeSummaryPatterns.some((pattern) => pattern.test(normalized))
  ) {
    throw new UnsafeAuditSummaryError(
      "Audit summary contains private or prohibited public content.",
    );
  }

  return normalized;
}

export function createAuditEvent(input: SafeAuditInput): AuditEvent {
  const parsed = SafeAuditInputSchema.parse(input);
  const safeSummary = assertSafeAuditSummary(parsed.summary);

  return AuditEventSchema.parse({
    id: parsed.id,
    caseId: parsed.caseId,
    runId: parsed.runId,
    timestamp: parsed.timestamp,
    actor: parsed.actor,
    eventType: parsed.eventType,
    safeSummary,
    inputRefs: parsed.inputRefs,
    outputRef: parsed.outputRef,
    latencyMs: parsed.latencyMs,
    mode: parsed.mode,
  });
}
