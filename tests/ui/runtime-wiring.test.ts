import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("investigation runtime wiring", () => {
  it("uses the governed server lifecycle instead of client-authored completion", async () => {
    const workspace = await readFile(
      path.join(
        process.cwd(),
        "components",
        "investigation",
        "InvestigationWorkspace.tsx",
      ),
      "utf8",
    );

    expect(workspace).toContain("startInvestigation(");
    expect(workspace).toContain("recordApproval(");
    expect(workspace).toContain("generateMission(");
    expect(workspace).toContain("runtimeResult?.run.gateResult");
    expect(workspace).toContain("missionResult !== null");
    expect(workspace).not.toContain("setApproved(true)");
  });

  it("renders server findings and policy values through optional typed props", async () => {
    const [rail, policy] = await Promise.all(
      [
        ["components", "investigation", "AgentRail.tsx"],
        ["components", "investigation", "PolicyLedger.tsx"],
      ].map((segments) =>
        readFile(path.join(process.cwd(), ...segments), "utf8"),
      ),
    );

    expect(rail).toContain("run?: InvestigationRun");
    expect(policy).toContain("gateResult?: GateResult");
  });
});
