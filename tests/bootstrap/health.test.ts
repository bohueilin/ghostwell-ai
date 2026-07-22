import { describe, expect, it } from "vitest";

import { healthPayload, resolveCandidateSha } from "../../src/server/health";

const CANDIDATE_SHA = "a".repeat(40);

describe("healthPayload", () => {
  it("returns only the public service health contract", () => {
    expect(
      healthPayload({ liveEnabled: false, candidateSha: CANDIDATE_SHA }),
    ).toEqual({
      status: "ok",
      service: "ghostwell",
      mode: "recorded",
      candidateSha: CANDIDATE_SHA,
    });

    expect(
      healthPayload({ liveEnabled: true, candidateSha: CANDIDATE_SHA }),
    ).toEqual({
      status: "ok",
      service: "ghostwell",
      mode: "live-capable",
      candidateSha: CANDIDATE_SHA,
    });
  });

  it("exposes only a full lowercase candidate SHA from the server environment", () => {
    expect(
      resolveCandidateSha({ GHOSTWELL_CANDIDATE_SHA: CANDIDATE_SHA }),
    ).toBe(CANDIDATE_SHA);
    expect(
      resolveCandidateSha({ GHOSTWELL_CANDIDATE_SHA: "a".repeat(12) }),
    ).toBe(null);
    expect(
      resolveCandidateSha({ GHOSTWELL_CANDIDATE_SHA: "A".repeat(40) }),
    ).toBe(null);
    expect(resolveCandidateSha({ OPENAI_API_KEY: "not-public" })).toBe(null);
  });
});
