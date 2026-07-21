import { z } from "zod";
import {
  ApprovalEventSchema,
  InvestigationRunSchema,
  MissionBriefSchema,
  PublicRunEventSchema,
} from "../domain/schemas";

export type FetchLike = (
  input: string | URL | Request,
  init?: RequestInit,
) => Promise<Response>;

const InvestigationResponseSchema = z.strictObject({
  run: InvestigationRunSchema,
  events: z.array(PublicRunEventSchema),
  providerMetadata: z.array(z.unknown()),
});

const ApprovalResponseSchema = z.strictObject({
  run: InvestigationRunSchema,
  approval: ApprovalEventSchema,
  events: z.array(PublicRunEventSchema),
});

const MissionResponseSchema = z.strictObject({
  run: InvestigationRunSchema,
  mission: MissionBriefSchema,
  events: z.array(PublicRunEventSchema),
});

const SafeErrorSchema = z
  .object({
    error: z.string().trim().min(1).max(160),
    safeMessage: z.string().trim().min(1).max(280),
  })
  .strip();

export type InvestigationApiResult = z.infer<
  typeof InvestigationResponseSchema
>;
export type ApprovalApiResult = z.infer<typeof ApprovalResponseSchema>;
export type MissionApiResult = z.infer<typeof MissionResponseSchema>;

export class RuntimeApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, safeMessage: string) {
    super(safeMessage);
    this.name = "RuntimeApiError";
    this.status = status;
    this.code = code;
  }
}

async function requestJson<T>(
  path: string,
  body: unknown,
  schema: z.ZodType<T>,
  fetcher: FetchLike,
): Promise<T> {
  let response: Response;
  try {
    response = await fetcher(path, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
      },
      cache: "no-store",
      body: JSON.stringify(body),
    });
  } catch {
    throw new RuntimeApiError(
      0,
      "RUNTIME_UNREACHABLE",
      "The investigation service is unreachable. Recorded Demo remains available.",
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new RuntimeApiError(
      response.status,
      "INVALID_RUNTIME_PAYLOAD",
      "The server returned an invalid runtime payload.",
    );
  }

  if (!response.ok) {
    const safeError = SafeErrorSchema.safeParse(payload);
    throw new RuntimeApiError(
      response.status,
      safeError.success ? safeError.data.error : "RUNTIME_REQUEST_FAILED",
      safeError.success
        ? safeError.data.safeMessage
        : "The request stopped safely before completion.",
    );
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new RuntimeApiError(
      502,
      "INVALID_RUNTIME_PAYLOAD",
      "The server returned an invalid runtime payload.",
    );
  }
  return parsed.data;
}

const browserFetch: FetchLike = (input, init) => fetch(input, init);

export function startInvestigation(
  input: { caseId: string; mode: "recorded" | "live" },
  fetcher: FetchLike = browserFetch,
): Promise<InvestigationApiResult> {
  return requestJson(
    "/api/investigations",
    { caseId: input.caseId, mode: input.mode },
    InvestigationResponseSchema,
    fetcher,
  );
}

export function recordApproval(
  runId: string,
  fetcher: FetchLike = browserFetch,
): Promise<ApprovalApiResult> {
  return requestJson(
    "/api/missions/approvals",
    {
      runId,
      humanConfirmed: true,
    },
    ApprovalResponseSchema,
    fetcher,
  );
}

export function generateMission(
  runId: string,
  approvalId: string,
  fetcher: FetchLike = browserFetch,
): Promise<MissionApiResult> {
  return requestJson(
    "/api/missions",
    { runId, approvalId },
    MissionResponseSchema,
    fetcher,
  );
}
