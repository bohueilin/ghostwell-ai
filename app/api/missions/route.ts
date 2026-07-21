import { z } from "zod";

import { preparePublicOutput } from "../../../src/guardrails/public-copy";
import {
  MissionConflictError,
  generateAuthorizedMission,
} from "../../../src/server/runs/mission-service";

const MissionRequestSchema = z.strictObject({
  runId: z.string().trim().min(1).max(160),
  approvalId: z.string().trim().min(1).max(160),
});

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(preparePublicOutput(data)), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let input: z.infer<typeof MissionRequestSchema>;
  try {
    input = MissionRequestSchema.parse(await request.json());
  } catch {
    return json(
      {
        error: "INVALID_MISSION_REQUEST",
        safeMessage: "Mission generation requires a runId and approvalId only.",
      },
      400,
    );
  }

  try {
    return json(await generateAuthorizedMission(input), 200);
  } catch (error) {
    if (error instanceof MissionConflictError) {
      return json(
        {
          error: "MISSION_NOT_AUTHORIZED",
          safeMessage:
            "Mission generation requires a current server gate and matching human approval.",
        },
        409,
      );
    }
    return json(
      {
        error: "MISSION_GENERATION_FAILED",
        safeMessage: "No mission brief was generated.",
      },
      500,
    );
  }
}
