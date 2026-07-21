import { describe, expect, it } from "vitest";

import { healthPayload } from "../../src/server/health";

describe("healthPayload", () => {
  it("returns only the public service health contract", () => {
    expect(healthPayload({ liveEnabled: false })).toEqual({
      status: "ok",
      service: "ghostwell",
      mode: "recorded",
    });

    expect(healthPayload({ liveEnabled: true })).toEqual({
      status: "ok",
      service: "ghostwell",
      mode: "live-capable",
    });
  });
});
