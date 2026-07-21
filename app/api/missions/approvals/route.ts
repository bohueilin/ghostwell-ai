import { z } from "zod";

import { redactPublicOutput } from "../../../../src/guardrails/public-copy";
import {
  MissionConflictError,
  MissionForbiddenError,
  recordHumanApproval,
} from "../../../../src/server/runs/mission-service";

const ApprovalRequestSchema = z.strictObject({
  runId: z.string().trim().min(1).max(160),
  humanConfirmed: z.boolean(),
  actorRole: z.enum(["authorized_program_reviewer", "public_visitor"]),
  approvedBy: z.string().trim().min(1).max(160),
});

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(redactPublicOutput(data)), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let input: z.infer<typeof ApprovalRequestSchema>;
  try {
    input = ApprovalRequestSchema.parse(await request.json());
  } catch {
    return json(
      {
        error: "INVALID_APPROVAL_REQUEST",
        safeMessage: "Approval requires an explicit scoped human attestation.",
      },
      400,
    );
  }

  try {
    return json(recordHumanApproval(input), 200);
  } catch (error) {
    if (error instanceof MissionForbiddenError) {
      return json(
        {
          error: "APPROVER_NOT_AUTHORIZED",
          safeMessage: "This actor cannot authorize mission generation.",
        },
        403,
      );
    }
    if (error instanceof MissionConflictError) {
      return json(
        {
          error: "APPROVAL_NOT_ALLOWED",
          safeMessage:
            "Server policy does not permit approval for this investigation.",
        },
        409,
      );
    }
    return json(
      {
        error: "APPROVAL_FAILED",
        safeMessage: "Approval was not recorded.",
      },
      500,
    );
  }
}
