import { describe, expect, it } from "vitest";

const CANDIDATE_SHA = "a".repeat(40);
const BASE_URL = new URL("https://candidate.example/");

type JsonValue = Record<string, unknown>;

function fakeResponse(status: number, body: JsonValue, url: string) {
  return {
    status: () => status,
    url: () => url,
    json: async () => body,
  };
}

class FakeRequestContext {
  readonly calls: Array<{ path: string; data: JsonValue }> = [];

  async post(url: string, options: { data: JsonValue; maxRedirects: number }) {
    const parsedUrl = new URL(url);
    this.calls.push({ path: parsedUrl.pathname, data: options.data });
    expect(options.maxRedirects).toBe(0);

    if (
      parsedUrl.pathname === "/api/investigations" &&
      options.data.mode === "recorded"
    ) {
      return fakeResponse(
        200,
        { run: { id: "recorded:fixture", mode: "recorded" } },
        url,
      );
    }
    if (
      parsedUrl.pathname === "/api/investigations" &&
      options.data.mode === "live"
    ) {
      return fakeResponse(503, { error: "LIVE_MODE_UNAVAILABLE" }, url);
    }
    if (
      parsedUrl.pathname === "/api/missions" &&
      options.data.runId === "forged-run"
    ) {
      return fakeResponse(400, { error: "INVALID_MISSION_REQUEST" }, url);
    }
    if (parsedUrl.pathname === "/api/missions") {
      expect(options.data.runId).toBe("recorded:fixture");
      return fakeResponse(409, { error: "MISSION_NOT_AUTHORIZED" }, url);
    }
    if (parsedUrl.pathname === "/api/missions/approvals") {
      expect(options.data.runId).toBe("recorded:fixture");
      return fakeResponse(400, { error: "INVALID_APPROVAL_REQUEST" }, url);
    }
    throw new Error(`Unexpected request: ${parsedUrl.pathname}`);
  }
}

describe("signed-out browser release proof", () => {
  it("rejects an HTTPS navigation that finishes on HTTP or another origin", async () => {
    const smoke =
      await import("../../scripts/qa/run-signed-out-browser-smoke.mjs");

    expect(
      smoke.assertSameHttpsOrigin(
        BASE_URL,
        "https://candidate.example/present",
        "/present",
      ).href,
    ).toBe("https://candidate.example/present");
    expect(() =>
      smoke.assertSameHttpsOrigin(
        BASE_URL,
        "http://candidate.example/present",
        "/present",
      ),
    ).toThrow(/HTTPS/i);
    expect(() =>
      smoke.assertSameHttpsOrigin(
        BASE_URL,
        "https://baseline.example/present",
        "/present",
      ),
    ).toThrow(/origin/i);
  });

  it("requires the served health identity to equal the exact candidate SHA", async () => {
    const smoke =
      await import("../../scripts/qa/run-signed-out-browser-smoke.mjs");
    const validHealth = {
      status: "ok",
      service: "ghostwell",
      mode: "recorded",
      candidateSha: CANDIDATE_SHA,
    };

    expect(smoke.assertCandidateHealth(validHealth, CANDIDATE_SHA)).toEqual(
      validHealth,
    );
    expect(() =>
      smoke.assertCandidateHealth(
        { ...validHealth, candidateSha: "b".repeat(40) },
        CANDIDATE_SHA,
      ),
    ).toThrow(/candidate SHA/i);
    expect(() =>
      smoke.assertCandidateHealth(
        { ...validHealth, candidateSha: null },
        CANDIDATE_SHA,
      ),
    ).toThrow(/candidate SHA/i);
  });

  it("executes and records every signed-out API safety boundary", async () => {
    const smoke =
      await import("../../scripts/qa/run-signed-out-browser-smoke.mjs");
    const request = new FakeRequestContext();

    const apiChecks = await smoke.runSignedOutApiSafetyChecks(
      request,
      BASE_URL,
    );

    expect(apiChecks).toEqual([
      expect.objectContaining({
        id: "recorded-investigation",
        status: 200,
        outcome: "RECORDED_RUN_CREATED",
        passed: true,
      }),
      expect.objectContaining({
        id: "forged-mission-rejected",
        status: 400,
        outcome: "INVALID_MISSION_REQUEST",
        passed: true,
      }),
      expect.objectContaining({
        id: "preapproval-mission-rejected",
        status: 409,
        outcome: "MISSION_NOT_AUTHORIZED",
        passed: true,
      }),
      expect.objectContaining({
        id: "unauthorized-approval-rejected",
        status: 400,
        outcome: "INVALID_APPROVAL_REQUEST",
        passed: true,
      }),
      expect.objectContaining({
        id: "live-without-key-rejected",
        status: 503,
        outcome: "LIVE_MODE_UNAVAILABLE",
        passed: true,
      }),
    ]);
    expect(request.calls.map(({ path }) => path)).toEqual([
      "/api/investigations",
      "/api/missions",
      "/api/missions",
      "/api/missions/approvals",
      "/api/investigations",
    ]);
  });

  it("rejects a structured record missing exact identity, origin, or API proof", async () => {
    const verifier =
      await import("../../scripts/qa/verify-signed-out-browser-smoke.mjs");
    const apiChecks = [
      [
        "recorded-investigation",
        "/api/investigations",
        200,
        "RECORDED_RUN_CREATED",
      ],
      [
        "forged-mission-rejected",
        "/api/missions",
        400,
        "INVALID_MISSION_REQUEST",
      ],
      [
        "preapproval-mission-rejected",
        "/api/missions",
        409,
        "MISSION_NOT_AUTHORIZED",
      ],
      [
        "unauthorized-approval-rejected",
        "/api/missions/approvals",
        400,
        "INVALID_APPROVAL_REQUEST",
      ],
      [
        "live-without-key-rejected",
        "/api/investigations",
        503,
        "LIVE_MODE_UNAVAILABLE",
      ],
    ].map(([id, path, status, outcome]) => ({
      id,
      status,
      outcome,
      passed: true,
      method: "POST",
      path,
      finalUrl: new URL(String(path), BASE_URL).href,
      sameHttpsOrigin: true,
    }));
    const record = {
      schemaVersion: "ghostwell-signed-out-browser-smoke-v1",
      candidateSha: CANDIDATE_SHA,
      repositoryHeadBefore: CANDIDATE_SHA,
      repositoryHeadAfter: CANDIDATE_SHA,
      repositoryRoot: "/tmp/candidate",
      baseUrl: BASE_URL.href,
      browser: "chromium",
      signedOut: true,
      initialStorage: { cookieCount: 0, originCount: 0 },
      finalStorage: { cookieCount: 0, originCount: 0 },
      candidateIdentity: {
        candidateSha: CANDIDATE_SHA,
        status: "ok",
        service: "ghostwell",
        mode: "recorded",
      },
      checks: [
        "/",
        "/present",
        "/case/gw-strong-candidate",
        "/investigate",
        "/api/health",
      ].map((path) => ({
        path,
        status: 200,
        passed: true,
        finalUrl: new URL(path, BASE_URL).href,
        sameHttpsOrigin: true,
      })),
      apiChecks,
      assertions: {
        homepageContract: true,
        truthfulWorkedCaseCta: true,
        exactSyntheticDisclosure: true,
        recordedLiveUnambiguous: true,
        authorizationPending: true,
        missionLocked: true,
        sameHttpsOrigin: true,
        exactCandidateIdentity: true,
        signedOutApiSafety: true,
      },
      consoleErrors: [],
      pageErrors: [],
      requestFailures: [],
    };

    expect(() =>
      verifier.assertSignedOutBrowserSmokeRecord(record, CANDIDATE_SHA),
    ).not.toThrow();
    expect(() =>
      verifier.assertSignedOutBrowserSmokeRecord(
        {
          ...record,
          candidateIdentity: {
            ...record.candidateIdentity,
            candidateSha: null,
          },
        },
        CANDIDATE_SHA,
      ),
    ).toThrow(/identity/i);
    expect(() =>
      verifier.assertSignedOutBrowserSmokeRecord(
        {
          ...record,
          checks: record.checks.map((check, index) =>
            index === 0
              ? { ...check, finalUrl: "https://baseline.example/" }
              : check,
          ),
        },
        CANDIDATE_SHA,
      ),
    ).toThrow(/origin/i);
    expect(() =>
      verifier.assertSignedOutBrowserSmokeRecord(
        { ...record, apiChecks: record.apiChecks.slice(1) },
        CANDIDATE_SHA,
      ),
    ).toThrow(/API safety/i);
  });
});
