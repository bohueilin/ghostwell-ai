import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("development watcher isolation", () => {
  it("ignores nested agent worktrees so their dependency graphs cannot corrupt HMR", async () => {
    const config = await readFile(
      path.join(process.cwd(), "vite.config.ts"),
      "utf8",
    );

    expect(config).toContain('ignored: ["**/.worktrees/**"]');
  });
});
