import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

const readSource = (...segments: string[]) =>
  readFile(path.join(root, ...segments), "utf8");

describe("Round 1 visual acceptance contracts", () => {
  it("reserves a non-overlapping hero caption and provides a readable mobile evidence sequence", async () => {
    const homepage = await readSource("app", "page.tsx");

    expect(homepage).toContain('className="hero-lens__frame"');
    expect(homepage).toContain('className="mobile-lens-guide"');
    expect(homepage).toContain("Historical map");
    expect(homepage).toContain("Current aerial");
    expect(homepage).toContain("Public registry");
    expect(homepage).toContain("Perception ≠ permission");
  });

  it("gives the initial recorded run the sole primary action and prevents next-stage precedence", async () => {
    const workspace = await readSource(
      "components",
      "investigation",
      "InvestigationWorkspace.tsx",
    );

    expect(workspace).toMatch(
      /className="control-primary"[\s\S]*?Run recorded investigation/,
    );
    expect(workspace).toMatch(
      /className="control-tertiary"[\s\S]*?disabled=\{[\s\S]*?!isRunning[\s\S]*?\}[\s\S]*?>[\s\S]*?Next stage/,
    );
    expect(workspace).toContain("Decision surfaces follow validated evidence");
  });

  it("states the queued specialist condition without dimming the role contract", async () => {
    const rail = await readSource(
      "components",
      "investigation",
      "AgentRail.tsx",
    );

    expect(rail).toContain("QUEUED — RUN NOT STARTED");
  });

  it("uses the complete registration-mark asset in presentation mode", async () => {
    const presentation = await readSource(
      "components",
      "presentation",
      "PresentationController.tsx",
    );

    expect(presentation).toContain(
      "/visuals/ghostwell-registration-mark-light.svg",
    );
  });

  it("shows all seven bounded workstreams, including the independent visual critic", async () => {
    const [buildPage, worktreeMap, styles] = await Promise.all([
      readSource("app", "build-with-codex", "page.tsx"),
      readSource("public", "visuals", "codex-worktree-map-v3.svg"),
      readSource("app", "globals.css"),
    ]);

    expect(buildPage).toContain('["G", "Visual critic"');
    expect(buildPage).toContain("Seven bounded workstreams");
    expect(buildPage).not.toContain("Six bounded agents");
    expect(worktreeMap).toContain("Seven isolated worktrees");
    expect(worktreeMap).toContain("AGENT G");
    expect(styles).toMatch(
      /\.worktree-ledger\s*\{[\s\S]*?grid-template-columns:\s*repeat\(7, 1fr\)/,
    );
  });
});
