import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const readmePath = path.join(root, "README.md");

const HERO_ASSET = "public/visuals/ghostwell-cinematic-hero-wide-v1.webp";
const ARCHITECTURE_ASSET = "public/visuals/agent-boundary-flow-v3.svg";
const PRODUCT_PROOF_ASSETS = {
  "docs/visual-reviews/round-5/case-evidence-desktop.png":
    "f4dc56f6dd05582864817045f086e9c8aae830ed3698dd433eec7b4bc3ece9c6",
  "docs/visual-reviews/round-5/case-skeptic-desktop.png":
    "19faff00ad90a3caf4b6400ebe6bf6971967094ce9de104a3b1a957cfd3c7e10",
  "docs/visual-reviews/round-5/case-policy-desktop.png":
    "64ccf849acfc46dfe6b6a930aeb9a0cda3b71b3ca7193534b9bcfdb83fb22fb9",
  "docs/visual-reviews/round-5/case-trace-desktop.png":
    "47c9f869bdb5673d5133de6db137392d8e2d0c845b7ed0a751f3aab31b24b001",
} as const;

const TECHNICAL_SECTIONS = [
  "## Why this problem",
  "## How it works",
  "## Two reliable runtime modes",
  "## Architecture",
  "## Product surfaces",
  "## Run locally",
  "## Quality gates",
  "## Safety limitations",
  "## Sample data and provenance",
  "## How Codex and GPT-5.6 were used",
  "## Repository map",
  "## License",
] as const;

describe("README judge path", () => {
  it("opens with the visual product, trust invariant, truthful actions, and disclosure", async () => {
    const readme = await readFile(readmePath, "utf8");
    const whyProblemIndex = readme.indexOf("## Why this problem");
    const firstViewport = readme.slice(0, whyProblemIndex);

    expect(whyProblemIndex).toBeGreaterThan(0);
    expect(firstViewport).toContain(HERO_ASSET);
    expect(firstViewport).toMatch(
      /Conceptual illustration[^\n]*(?:not site evidence|not documentary evidence)/i,
    );
    expect(firstViewport).toContain('<h1 align="center">GhostWell AI</h1>');
    expect(firstViewport).toContain("Find what the map forgot.");
    expect(firstViewport).toContain(
      "GhostWell reconciles historical maps, aerial imagery, and public records to help infrastructure teams prioritize safe field verification.",
    );
    expect(firstViewport).toContain(
      "Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.",
    );
    expect(firstViewport).toContain(
      "https://ghostwell-ai.bohueilin.chatgpt.site/",
    );
    expect(firstViewport).toContain(
      "https://ghostwell-ai.bohueilin.chatgpt.site/present",
    );
    expect(firstViewport).toContain(
      "https://ghostwell-ai.bohueilin.chatgpt.site/case/gw-strong-candidate",
    );
    expect(firstViewport).toContain(
      "Synthetic, generalized demonstration. No operational location disclosed.",
    );
    expect(firstViewport).toContain("TypeScript-strict");
    expect(firstViewport).toContain("Judge_Path-credential--free");
  });

  it("shows verified product proof, the tour, differentiation, and judge path before setup", async () => {
    const readme = await readFile(readmePath, "utf8");
    const productProofIndex = readme.indexOf("## Product proof");
    const tourIndex = readme.indexOf("## See the system in 90 seconds");
    const differenceIndex = readme.indexOf("## Why GhostWell is different");
    const judgePathIndex = readme.indexOf("## Start here");
    const setupIndex = readme.indexOf("## Run locally");

    expect(productProofIndex).toBeGreaterThan(0);
    expect(tourIndex).toBeGreaterThan(productProofIndex);
    expect(differenceIndex).toBeGreaterThan(tourIndex);
    expect(judgePathIndex).toBeGreaterThan(differenceIndex);
    expect(setupIndex).toBeGreaterThan(judgePathIndex);

    const productProofSection = readme.slice(productProofIndex, tourIndex);
    const tourSection = readme.slice(tourIndex, differenceIndex);
    const differenceSection = readme.slice(differenceIndex, judgePathIndex);

    expect(productProofSection).toContain(
      "All six named rules and their pass states remain visible.",
    );
    expect(productProofSection).not.toContain(
      "Every rule shows its observed value, pass state, and rationale.",
    );

    for (const stage of [
      "The forgotten record",
      "Historical evidence",
      "Aerial evidence",
      "Registry check",
      "Skeptic challenge",
      "Policy gate",
      "Human authorization",
      "Trace and outcome",
    ]) {
      expect(tourSection).toContain(stage);
    }

    expect(differenceSection).toContain("Common one-pass multimodal pattern");
    expect(differenceSection).toContain(
      "Recommendation and permission blur together",
    );
    expect(tourSection).toContain(
      "This public tour stops at the pending Recorded Demo authorization boundary. No reviewer identity or approval event is asserted, and no mission is exposed.",
    );
    expect(tourSection).not.toContain(
      "user-confirmed Recorded Demo review event",
    );
  });

  it("uses the exact-candidate proof media and keeps every local README asset below two megabytes", async () => {
    const readme = await readFile(readmePath, "utf8");

    for (const relativePath of [
      HERO_ASSET,
      ARCHITECTURE_ASSET,
      ...Object.keys(PRODUCT_PROOF_ASSETS),
    ]) {
      const metadata = await stat(path.join(root, relativePath));
      expect(metadata.isFile(), relativePath).toBe(true);
      expect(
        metadata.size,
        `${relativePath} must stay below 2 MB`,
      ).toBeLessThan(2_000_000);
      expect(readme, `${relativePath} must be used in README`).toContain(
        relativePath,
      );
    }

    for (const [relativePath, expectedSha256] of Object.entries(
      PRODUCT_PROOF_ASSETS,
    )) {
      const bytes = await readFile(path.join(root, relativePath));
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(
        expectedSha256,
      );
    }

    const imageTags = readme.match(/<img\b[^>]*>/g) ?? [];
    expect(imageTags).toHaveLength(11);
    for (const tag of imageTags) {
      expect(tag).toMatch(/\balt="[^"]+"/);
    }
  });

  it("preserves the technical README and rejects placeholder or malformed links", async () => {
    const readme = await readFile(readmePath, "utf8");

    for (const heading of TECHNICAL_SECTIONS) {
      expect(readme).toContain(heading);
    }

    expect(readme).not.toContain("gw-demo-001");
    expect(readme).not.toContain("chatgpt.com/c/");
    expect(readme).not.toMatch(/\[\[[^\]]+\]\([^)]+\)\]\([^)]+\)/);

    const markdownTargets = [
      ...readme.matchAll(/\[[^\]]*\]\(([^)\s]+)[^)]*\)/g),
    ].map(([, target]) => target);
    const htmlTargets = [...readme.matchAll(/\b(?:href|src)="([^"]+)"/g)].map(
      ([, target]) => target,
    );
    const localTargets = new Set(
      [...markdownTargets, ...htmlTargets].filter(
        (target) => !/^(?:https?:|mailto:)/.test(target),
      ),
    );

    for (const target of localTargets) {
      if (target.startsWith("#")) {
        expect(target).toBe("#run-locally");
        expect(readme).toContain("## Run locally");
        continue;
      }

      const [relativePath] = target.split("#");
      const metadata = await stat(path.join(root, relativePath));
      expect(metadata.isFile(), `README target must exist: ${target}`).toBe(
        true,
      );
    }
  });
});
