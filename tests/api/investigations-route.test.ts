import { afterEach, describe, expect, it } from "vitest";

import {
  createInvestigationSseResponse,
  POST,
} from "../../app/api/investigations/route";
import { resetRunStoreForTests } from "../../src/server/runs/investigation-runner";

const originalLiveFlag = process.env.LIVE_AI_ENABLED;
const originalApiKey = process.env.OPENAI_API_KEY;

afterEach(() => {
  resetRunStoreForTests();
  if (originalLiveFlag === undefined) delete process.env.LIVE_AI_ENABLED;
  else process.env.LIVE_AI_ENABLED = originalLiveFlag;
  if (originalApiKey === undefined) delete process.env.OPENAI_API_KEY;
  else process.env.OPENAI_API_KEY = originalApiKey;
});

function request(body: unknown, accept = "application/json"): Request {
  return new Request("https://ghostwell.example/api/investigations", {
    method: "POST",
    headers: { "content-type": "application/json", accept },
    body: JSON.stringify(body),
  });
}

describe("POST /api/investigations", () => {
  it("returns a safe recorded JSON snapshot without credentials", async () => {
    delete process.env.OPENAI_API_KEY;
    delete process.env.LIVE_AI_ENABLED;

    const response = await POST(
      request({ caseId: "gw-strong-candidate", mode: "recorded" }),
    );
    const body = (await response.json()) as {
      run: { id: string; gateResult: { disposition: string } };
      events: unknown[];
      providerMetadata: unknown[];
    };

    expect(response.status).toBe(200);
    expect(body.run.id).toBe("recorded:gw-strong-candidate:v1");
    expect(body.run.gateResult.disposition).toBe(
      "FIELD_VERIFICATION_RECOMMENDED",
    );
    expect(body.events).toHaveLength(9);
    expect(body.providerMetadata).toEqual([]);
    expect(JSON.stringify(body)).not.toMatch(
      /latitude|longitude|coordinates|raw.?prompt|private reasoning|chain.?of.?thought/i,
    );
  });

  it("streams only bounded SSE event and snapshot payloads", async () => {
    const response = await POST(
      request(
        { caseId: "gw-documented-duplicate", mode: "recorded" },
        "text/event-stream",
      ),
    );
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/event-stream");
    expect(body).toContain("event: run.initialized");
    expect(body).toContain("event: run.snapshot");
    expect(body).not.toMatch(
      /latitude|longitude|coordinates|raw.?prompt|private reasoning|chain.?of.?thought/i,
    );
  });

  it("inspects every SSE frame before committing a streaming response", () => {
    const unsafeResult = {
      events: [
        {
          id: "event:unsafe",
          eventType: "agent.completed",
          payload: {
            summary: "RGB imagery confirms an undocumented well.",
          },
        },
      ],
      run: {},
      providerMetadata: [],
    } as unknown as Parameters<typeof createInvestigationSseResponse>[0];

    expect(() => createInvestigationSseResponse(unsafeResult)).toThrow(
      /Unsafe public copy blocked/,
    );
  });

  it("fails closed when live mode is disabled while leaving recorded mode available", async () => {
    delete process.env.LIVE_AI_ENABLED;
    delete process.env.OPENAI_API_KEY;

    const liveResponse = await POST(
      request({ caseId: "gw-strong-candidate", mode: "live" }),
    );
    const recordedResponse = await POST(
      request({ caseId: "gw-strong-candidate", mode: "recorded" }),
    );

    expect(liveResponse.status).toBe(503);
    expect(await liveResponse.json()).toEqual({
      error: "LIVE_MODE_UNAVAILABLE",
      safeMessage:
        "Live analysis is unavailable. Recorded Demo remains available.",
    });
    expect(recordedResponse.status).toBe(200);
  });

  it("rejects unknown fields and unknown cases", async () => {
    expect(
      (
        await POST(
          request({
            caseId: "gw-strong-candidate",
            mode: "recorded",
            gateDisposition: "FIELD_VERIFICATION_RECOMMENDED",
          }),
        )
      ).status,
    ).toBe(400);
    expect(
      (await POST(request({ caseId: "gw-does-not-exist", mode: "recorded" })))
        .status,
    ).toBe(404);
  });
});
