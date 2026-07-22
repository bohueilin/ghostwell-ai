import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

const DEPLOYED_CANDIDATE = "ddd47d0294b89f0d179ff5ab320540a443bed7de";
const IMMUTABLE_ROLLBACK = "66d6540476bf8f4105db77b29c91bf2df3a8105c";
const DEPLOYED_CANDIDATE_LINE = `**Deployed candidate:** \`${DEPLOYED_CANDIDATE}\``;
const IMMUTABLE_ROLLBACK_LINE = `**Immutable rollback:** \`${IMMUTABLE_ROLLBACK}\``;
const MAIN_SOURCE_URL = "https://github.com/bohueilin/ghostwell-ai/tree/main";
const STALE_PUBLICATION_STATE =
  /improve\/judge-first-retrofit|default branch may lag|(?:not(?: yet)?|no claim(?: that)?|do not imply)[^\n]{0,100}\bmerged\b[^\n]{0,60}(?:the default branch|`?main`?)/i;

const CANONICAL_ARTIFACTS = [
  "README.md",
  "STATUS.md",
  "SUBMISSION_CHECKLIST.md",
  "submission/DEVPOST.md",
  "submission/FINAL_RELEASE_RECORD.md",
  "submission/JUDGE_TEST_INSTRUCTIONS.md",
  "submission/SCREENSHOT_MANIFEST.md",
] as const;

const MAIN_PUBLICATION_ARTIFACTS = [
  "README.md",
  "STATUS.md",
  "SUBMISSION_CHECKLIST.md",
  "GHOSTWELL_AI_STATUS_IMPROVEMENT_DIAGNOSIS_AND_FORWARD_PLAN.md",
  "submission/ACCOUNT_BOUND_UPLOAD_HANDOFF.md",
  "submission/DEVPOST.md",
  "submission/FINAL_RELEASE_RECORD.md",
  "submission/JUDGE_TEST_INSTRUCTIONS.md",
  "submission/YOUTUBE_DESCRIPTION.md",
  "submission/YOUTUBE_DESCRIPTION_V2.md",
] as const;

const V2_PRODUCTION_PACKAGE = [
  "submission/VIDEO_SCRIPT_V2.md",
  "submission/VOICEOVER_TELEPROMPTER_V2.md",
  "submission/GhostWell-AI-Demo-v2.srt",
  "submission/SHOTLIST_V2.md",
  "submission/YOUTUBE_DESCRIPTION_V2.md",
  "submission/VIDEO_THUMBNAIL_V2.png",
] as const;

async function readArtifact(relativePath: string): Promise<string> {
  return readFile(path.join(root, relativePath), "utf8");
}

async function readCanonicalArtifacts() {
  return Promise.all(
    CANONICAL_ARTIFACTS.map(
      async (relativePath) =>
        [relativePath, await readArtifact(relativePath)] as const,
    ),
  );
}

function artifactLines(markdown: string): string[] {
  return markdown
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

async function pathExists(relativePath: string): Promise<boolean> {
  try {
    await stat(path.join(root, relativePath));
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}

describe("canonical submission artifacts", () => {
  it("publishes main as the canonical judge-facing source without stale branch caveats", async () => {
    const artifacts = await Promise.all(
      MAIN_PUBLICATION_ARTIFACTS.map(
        async (relativePath) =>
          [relativePath, await readArtifact(relativePath)] as const,
      ),
    );
    const missingMainSource = artifacts
      .filter(([, markdown]) => !markdown.includes(MAIN_SOURCE_URL))
      .map(([relativePath]) => relativePath);
    const staleClaims = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown)
        .filter((line) => STALE_PUBLICATION_STATE.test(line))
        .map((line) => `${relativePath}: ${line}`),
    );

    expect(missingMainSource).toEqual([]);
    expect(staleClaims).toEqual([]);
  });

  it("pins the Devpost repository and exact deployed-source fields", async () => {
    const devpostLines = artifactLines(
      await readArtifact("submission/DEVPOST.md"),
    );

    expect(devpostLines).toContain(`- **Repository:** ${MAIN_SOURCE_URL}`);
    expect(devpostLines).toContain(
      `- **Exact deployed source:** https://github.com/bohueilin/ghostwell-ai/tree/${DEPLOYED_CANDIDATE}`,
    );
  });

  it("detects stale default-branch caveat variants", () => {
    const staleExamples = [
      "The default branch may lag this submission branch.",
      "Do not imply Version 3 is already merged to the default branch.",
      "No claim that it is merged to `main`.",
    ];

    expect(
      staleExamples.filter((line) => !STALE_PUBLICATION_STATE.test(line)),
    ).toEqual([]);
  });

  it("identifies the exact deployed candidate everywhere judges look", async () => {
    const artifacts = await readCanonicalArtifacts();
    const missingCandidate = artifacts
      .filter(
        ([, markdown]) =>
          !artifactLines(markdown).includes(DEPLOYED_CANDIDATE_LINE),
      )
      .map(([relativePath]) => relativePath);

    expect(missingCandidate).toEqual([]);
  });

  it("identifies the immutable rollback everywhere judges look", async () => {
    const artifacts = await readCanonicalArtifacts();
    const missingRollback = artifacts
      .filter(
        ([, markdown]) =>
          !artifactLines(markdown).includes(IMMUTABLE_ROLLBACK_LINE),
      )
      .map(([relativePath]) => relativePath);

    expect(missingRollback).toEqual([]);
  });

  it("labels every current-state reference to Version 2 or the rollback SHA as history", async () => {
    const artifacts = await readCanonicalArtifacts();
    const staleReference = new RegExp(
      `(?:\\bVersion 2\\b|${IMMUTABLE_ROLLBACK.slice(0, 7)})`,
      "i",
    );
    const currentStateClaim =
      /\b(?:current|deployed|deployment|release source|active release|live release)\b/i;
    const allowedHistoricalLabel =
      /\b(?:rollback|immutable release|baseline|historical evidence)\b/i;
    const unlabeledClaims = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown)
        .filter(
          (line) =>
            staleReference.test(line) &&
            currentStateClaim.test(line) &&
            !allowedHistoricalLabel.test(line),
        )
        .map((line) => `${relativePath}: ${line}`),
    );

    expect(unlabeledClaims).toEqual([]);
  });

  it("records all 18 full-tree advisories", async () => {
    const artifacts = await readCanonicalArtifacts();
    const canonicalLines = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown).map((line) => `${relativePath}: ${line}`),
    );

    expect(
      canonicalLines.some((line) =>
        /full(?: dependency)? tree[^\n]*18 advisories[^\n]*1 low\s*\/\s*9 moderate\s*\/\s*8 high\s*\/\s*0 critical/i.test(
          line,
        ),
      ),
      "canonical artifacts must report all 18 full-tree advisories",
    ).toBe(true);
  });

  it("records all 10 production-scoped advisories", async () => {
    const artifacts = await readCanonicalArtifacts();
    const canonicalLines = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown).map((line) => `${relativePath}: ${line}`),
    );

    expect(
      canonicalLines.some((line) =>
        /--omit=dev[^\n]*10 advisories[^\n]*0 low\s*\/\s*7 moderate\s*\/\s*3 high\s*\/\s*0 critical/i.test(
          line,
        ),
      ),
      "canonical artifacts must report all 10 production-scoped advisories",
    ).toBe(true);
  });

  it("qualifies production-path reachability", async () => {
    const artifacts = await readCanonicalArtifacts();
    const canonicalLines = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown).map((line) => `${relativePath}: ${line}`),
    );

    expect(
      canonicalLines.some((line) =>
        line.endsWith(
          "Static review alone does not prove or disprove exploitability of every production path.",
        ),
      ),
      "canonical artifacts must qualify production-path reachability",
    ).toBe(true);
  });

  it("records why no force-fix was applied", async () => {
    const artifacts = await readCanonicalArtifacts();
    const canonicalLines = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown).map((line) => `${relativePath}: ${line}`),
    );

    expect(
      canonicalLines.some((line) =>
        line.endsWith(
          "No `npm audit fix --force` was applied because the proposed remediation includes breaking and unreviewed changes.",
        ),
      ),
      "canonical artifacts must explain why no force-fix was applied",
    ).toBe(true);
  });

  it("rejects zero-high dependency claims", async () => {
    const artifacts = await readCanonicalArtifacts();

    const zeroHighClaims = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown)
        .filter(
          (line) =>
            /\b(?:dependency|dependencies|npm audit|advisories|vulnerabilities)\b/i.test(
              line,
            ) &&
            /(?:\b0\s+high\b|\bzero\s+high\b|\bno\s+high\b|\b0\s+high\/critical\b)/i.test(
              line,
            ),
        )
        .map((line) => `${relativePath}: ${line}`),
    );

    expect(zeroHighClaims).toEqual([]);
  });

  it("keeps the Devpost narrative centered on the judge-facing product thesis", async () => {
    const devpost = (await readArtifact("submission/DEVPOST.md"))
      .replace(/[*_`]/g, "")
      .toLowerCase();
    const requiredTerms = [
      "infrastructure problem",
      "multimodal gpt-5.6 specialists",
      "skeptic agent",
      "deterministic policy",
      "human authorization",
      "trace",
      "codex-assisted delivery",
    ];

    const missingTerms = requiredTerms.filter(
      (requiredTerm) => !devpost.includes(requiredTerm),
    );

    expect(missingTerms).toEqual([]);
  });

  it("keeps release-engineering mechanics out of the Devpost story", async () => {
    const devpost = await readArtifact("submission/DEVPOST.md");
    const excludedDetails = [
      ["platform cookie allowlists", /(?:platform\s+)?cookie allowlists?/i],
      ["network-idle behavior", /network[- ]idle/i],
      ["occupied test ports", /occupied (?:test )?ports?/i],
      ["archive storage", /archive storage/i],
      ["child-process output", /child[- ]process output/i],
      ["exact command allowlists", /exact command allowlists?/i],
    ] as const;
    const presentDetails = excludedDetails
      .filter(([, pattern]) => pattern.test(devpost))
      .map(([label]) => label);

    expect(presentDetails).toEqual([]);
  });

  it("keeps every V2 production-package component present and non-empty", async () => {
    const invalidArtifacts: string[] = [];

    for (const relativePath of V2_PRODUCTION_PACKAGE) {
      try {
        const metadata = await stat(path.join(root, relativePath));
        if (!metadata.isFile() || metadata.size === 0) {
          invalidArtifacts.push(relativePath);
        }
      } catch {
        invalidArtifacts.push(relativePath);
      }
    }

    expect(invalidArtifacts).toEqual([]);
  });

  it("keeps the unproduced V2 MP4 absent", async () => {
    await expect(
      pathExists("submission/GhostWell-AI-Demo-v2.mp4"),
    ).resolves.toBe(false);
  });

  it("never claims that a V2 MP4 was produced", async () => {
    const artifacts = await readCanonicalArtifacts();
    const v2Mp4Mentions = artifacts.flatMap(([relativePath, markdown]) =>
      artifactLines(markdown)
        .filter((line) => /\bV2 MP4\b/i.test(line))
        .map((line) => `${relativePath}: ${line}`),
    );
    const positiveClaims = v2Mp4Mentions.filter(
      (line) =>
        /\b(?:produced|generated|rendered|exported|verified|ready|present|available|complete)\b/i.test(
          line,
        ) &&
        !/\b(?:no|not|never|absent|unavailable|does not|did not|without)\b/i.test(
          line,
        ),
    );

    expect(v2Mp4Mentions.length).toBeGreaterThan(0);
    expect(positiveClaims).toEqual([]);
  });

  it("retains V1 unless a materially better natural human V2 wins a blinded comparison", async () => {
    const releaseRecord = await readArtifact(
      "submission/FINAL_RELEASE_RECORD.md",
    );
    const recommendation = artifactLines(releaseRecord).find((line) =>
      /retain[^\n]*\bV1\b/i.test(line),
    );

    expect(recommendation).toBeDefined();
    expect(recommendation).toMatch(
      /retain[^\n]*\bV1\b[^\n]*(?:unless|replace only|only if)[^\n]*natural human(?:-narrated)?[^\n]*\bV2\b[^\n]*materially (?:better|clearer|outperforms)[^\n]*blinded (?:comprehension )?comparison[^\n]*do not delay submission otherwise/i,
    );
  });

  it("prohibits a synthetic replacement MP4", async () => {
    const releaseRecord = await readArtifact(
      "submission/FINAL_RELEASE_RECORD.md",
    );

    expect(releaseRecord).toContain(
      "No synthetic replacement MP4 is authorized.",
    );
  });
});
