import { z } from "zod";

import { preparePublicOutput } from "../../../src/guardrails/public-copy";
import { LiveAiConfigurationError } from "../../../src/server/ai/config";
import {
  LiveModeUnavailableError,
  startInvestigation,
} from "../../../src/server/runs/investigation-runner";

const InvestigationRequestSchema = z.strictObject({
  caseId: z.string().trim().min(1).max(160),
  mode: z.enum(["recorded", "live"]).default("recorded"),
  stream: z.boolean().optional(),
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

export function createInvestigationSseResponse(
  result: Awaited<ReturnType<typeof startInvestigation>>,
): Response {
  const encoder = new TextEncoder();
  const frames = result.events.map((event) => {
    const safeEvent = preparePublicOutput(event);
    return `id: ${safeEvent.id}\nevent: ${safeEvent.eventType}\ndata: ${JSON.stringify(safeEvent)}\n\n`;
  });
  const safeSnapshot = preparePublicOutput({
    run: result.run,
    providerMetadata: result.providerMetadata,
  });
  frames.push(`event: run.snapshot\ndata: ${JSON.stringify(safeSnapshot)}\n\n`);
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) controller.enqueue(encoder.encode(frame));
      controller.close();
    },
  });
  return new Response(stream, {
    status: 200,
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-store",
      connection: "keep-alive",
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let input: z.infer<typeof InvestigationRequestSchema>;
  try {
    input = InvestigationRequestSchema.parse(await request.json());
  } catch {
    return json(
      {
        error: "INVALID_INVESTIGATION_REQUEST",
        safeMessage: "Provide a known caseId and recorded or live mode.",
      },
      400,
    );
  }

  try {
    const result = await startInvestigation({
      caseId: input.caseId,
      mode: input.mode,
      assetBaseUrl: new URL(request.url).origin,
    });
    const wantsStream =
      input.stream === true ||
      request.headers.get("accept")?.includes("text/event-stream") === true;
    return wantsStream
      ? createInvestigationSseResponse(result)
      : json(result, 200);
  } catch (error) {
    if (
      error instanceof LiveModeUnavailableError ||
      error instanceof LiveAiConfigurationError
    ) {
      return json(
        {
          error: "LIVE_MODE_UNAVAILABLE",
          safeMessage:
            "Live analysis is unavailable. Recorded Demo remains available.",
        },
        503,
      );
    }
    if (error instanceof RangeError) {
      return json(
        {
          error: "CASE_NOT_FOUND",
          safeMessage: "The requested demonstration case was not found.",
        },
        404,
      );
    }
    return json(
      {
        error: "INVESTIGATION_FAILED",
        safeMessage: "The investigation stopped safely before completion.",
      },
      500,
    );
  }
}
