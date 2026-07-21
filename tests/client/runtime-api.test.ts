import { afterEach, describe, expect, it, vi } from "vitest";
import { POST as startRoute } from "../../app/api/investigations/route";
import {
  generateMission,
  recordApproval,
  RuntimeApiError,
  startInvestigation,
  type FetchLike,
} from "../../src/client/runtime-api";
import { resetRunStoreForTests } from "../../src/server/runs/investigation-runner";

const response = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

afterEach(() => resetRunStoreForTests());

describe("client runtime API", () => {
  it("starts only a case-scoped recorded or live run", async () => {
    const upstream = await startRoute(
      new Request("https://ghostwell.example/api/investigations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          caseId: "gw-strong-candidate",
          mode: "recorded",
        }),
      }),
    );
    const payload = await upstream.json();
    const fetcher = vi
      .fn<FetchLike>()
      .mockResolvedValue(response(payload, upstream.status));

    const result = await startInvestigation(
      { caseId: "gw-strong-candidate", mode: "recorded" },
      fetcher,
    );

    expect(result.run.gateResult?.disposition).toBe(
      "FIELD_VERIFICATION_RECOMMENDED",
    );
    expect(fetcher).toHaveBeenCalledOnce();
    expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
      caseId: "gw-strong-candidate",
      mode: "recorded",
    });
  });

  it("surfaces only the server-safe error and rejects malformed success payloads", async () => {
    const unavailable = vi.fn<FetchLike>().mockResolvedValue(
      response(
        {
          error: "LIVE_MODE_UNAVAILABLE",
          safeMessage:
            "Live analysis is unavailable. Recorded Demo remains available.",
        },
        503,
      ),
    );

    await expect(
      startInvestigation(
        { caseId: "gw-strong-candidate", mode: "live" },
        unavailable,
      ),
    ).rejects.toEqual(
      expect.objectContaining<Partial<RuntimeApiError>>({
        status: 503,
        code: "LIVE_MODE_UNAVAILABLE",
        message:
          "Live analysis is unavailable. Recorded Demo remains available.",
      }),
    );

    await expect(
      startInvestigation(
        { caseId: "gw-strong-candidate", mode: "recorded" },
        vi.fn<FetchLike>().mockResolvedValue(response({ run: "untyped" })),
      ),
    ).rejects.toThrow("The server returned an invalid runtime payload.");
  });

  it("keeps approval and mission requests identity-scoped without client policy input", async () => {
    const fetcher = vi.fn<FetchLike>().mockResolvedValue(
      response(
        {
          error: "MISSION_NOT_AUTHORIZED",
          safeMessage: "The server kept the mission boundary closed.",
        },
        409,
      ),
    );

    await expect(recordApproval("run-1", fetcher)).rejects.toBeInstanceOf(
      RuntimeApiError,
    );
    await expect(
      generateMission("run-1", "approval-1", fetcher),
    ).rejects.toBeInstanceOf(RuntimeApiError);

    expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
      runId: "run-1",
      humanConfirmed: true,
    });
    expect(JSON.parse(String(fetcher.mock.calls[1]?.[1]?.body))).toEqual({
      runId: "run-1",
      approvalId: "approval-1",
    });
  });
});
