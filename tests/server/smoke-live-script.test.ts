import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

describe("optional live smoke script", () => {
  it("skips truthfully without making a call unless explicitly enabled", () => {
    const output = execFileSync(
      process.execPath,
      [resolve("scripts/smoke-live.mjs")],
      {
        encoding: "utf8",
        env: {
          ...process.env,
          GHOSTWELL_LIVE_SMOKE: "false",
          OPENAI_API_KEY: "must-not-be-needed-by-the-client-script",
        },
      },
    );

    expect(output).toMatch(/SKIP.*GHOSTWELL_LIVE_SMOKE=true/i);
    expect(output).not.toContain("must-not-be-needed-by-the-client-script");
  });
});
