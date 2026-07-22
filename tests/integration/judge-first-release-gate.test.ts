import { execFileSync, spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const CANDIDATE_SHA = "a".repeat(40);
const OTHER_SHA = "b".repeat(40);
const FALLBACK_SHA = "66d6540476bf8f4105db77b29c91bf2df3a8105c";
const NOW = "2026-07-21T19:00:00.000Z";
const FRESH_TIMESTAMP = "2026-07-21T18:30:00.000Z";

type Evidence = {
  candidateSha: string;
  timestamp: string;
  type: string;
  detail: string;
};

type ReleaseCheck = {
  id: string;
  status: string;
  evidence: Evidence[];
  decisionToken?: string;
  materialSuperiority?: Record<string, unknown>;
};

function evidence(overrides: Partial<Evidence> = {}): Evidence {
  return {
    candidateSha: CANDIDATE_SHA,
    timestamp: FRESH_TIMESTAMP,
    type: "command",
    detail: "npm test: 243 tests passed",
    ...overrides,
  };
}

function allPassChecks(checkIds: readonly string[]): ReleaseCheck[] {
  return checkIds.map((id) => ({
    id,
    status: "PASS",
    evidence: [
      evidence({
        type: id === "video-replacement" ? "media-attestation" : "command",
        detail:
          id === "video-replacement"
            ? "Retained submission/GhostWell-AI-Demo.mp4 at SHA-256 533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6."
            : `Verified ${id}.`,
      }),
    ],
    ...(id === "video-replacement"
      ? { decisionToken: "V1_RETAINED_NATURAL_VOICE_UNAVAILABLE" }
      : {}),
  }));
}

function input(checkIds: readonly string[]) {
  return {
    schemaVersion: "ghostwell-judge-first-release-gate-v1",
    candidateSha: CANDIDATE_SHA,
    immutableFallbackSha: FALLBACK_SHA,
    generatedAt: NOW,
    checks: allPassChecks(checkIds),
  };
}

describe("judge-first exact-candidate release gate", () => {
  it("publishes the exact closed set of release checks", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");

    expect(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS).toEqual([
      "hero-conceptual-label",
      "first-viewport-comprehension",
      "truthful-worked-case-cta",
      "responsive-hero-crop",
      "coordinate-safety",
      "authorization-mission-integrity",
      "recorded-live-clarity",
      "format-lint-type",
      "unit-integration",
      "browser-e2e",
      "rendered-routes",
      "production-build",
      "accessibility-reflow",
      "claims-provenance",
      "metadata-discovery",
      "secret-scan",
      "candidate-signed-out-smoke",
      "independent-visual-review",
      "video-replacement",
    ]);
    expect(gate.EVIDENCE_FRESHNESS_WINDOW_MS).toBe(24 * 60 * 60 * 1000);
    expect(gate.EVIDENCE_FUTURE_TOLERANCE_MS).toBe(5 * 60 * 1000);
  });

  it("emits deterministic exact-SHA JSON and Markdown for a complete PASS", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const report = gate.buildJudgeFirstReleaseReport(releaseInput, {
      headSha: CANDIDATE_SHA,
      now: NOW,
    });
    const json = gate.renderJudgeFirstReleaseJson(report);
    const markdown = gate.renderJudgeFirstReleaseMarkdown(report);

    expect(report).toMatchObject({
      schemaVersion: "ghostwell-judge-first-release-gate-v1",
      candidateSha: CANDIDATE_SHA,
      immutableFallbackSha: FALLBACK_SHA,
      overallStatus: "PASS",
      summary: { total: 19, passed: 19, failed: 0 },
    });
    expect(gate.renderJudgeFirstReleaseJson(report)).toBe(json);
    expect(gate.renderJudgeFirstReleaseMarkdown(report)).toBe(markdown);
    expect(JSON.parse(json)).toEqual(report);
    expect(markdown).toContain(CANDIDATE_SHA);
    expect(markdown).toContain(FALLBACK_SHA);
    expect(markdown).toContain("V1_RETAINED_NATURAL_VOICE_UNAVAILABLE");
    expect(markdown).not.toContain("undefined");
  });

  it("rejects missing, unknown, and duplicate check IDs", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const completeInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);

    expect(() =>
      gate.buildJudgeFirstReleaseReport(
        { ...completeInput, checks: completeInput.checks.slice(1) },
        { headSha: CANDIDATE_SHA, now: NOW },
      ),
    ).toThrow(/Missing release check/);
    expect(() =>
      gate.buildJudgeFirstReleaseReport(
        {
          ...completeInput,
          checks: [
            ...completeInput.checks,
            { id: "invented-check", status: "PASS", evidence: [evidence()] },
          ],
        },
        { headSha: CANDIDATE_SHA, now: NOW },
      ),
    ).toThrow(/Unknown release check/);
    expect(() =>
      gate.buildJudgeFirstReleaseReport(
        {
          ...completeInput,
          checks: [...completeInput.checks, completeInput.checks[0]],
        },
        { headSha: CANDIDATE_SHA, now: NOW },
      ),
    ).toThrow(/Duplicate release check/);
  });

  it("rejects a short, non-HEAD, or malformed candidate and the wrong fallback", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const completeInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);

    expect(() =>
      gate.buildJudgeFirstReleaseReport(
        { ...completeInput, candidateSha: "a".repeat(12) },
        { headSha: "a".repeat(12), now: NOW },
      ),
    ).toThrow(/full lowercase Git SHA/);
    expect(() =>
      gate.buildJudgeFirstReleaseReport(completeInput, {
        headSha: OTHER_SHA,
        now: NOW,
      }),
    ).toThrow(/does not equal repository HEAD/);
    expect(() =>
      gate.buildJudgeFirstReleaseReport(
        { ...completeInput, immutableFallbackSha: OTHER_SHA },
        { headSha: CANDIDATE_SHA, now: NOW },
      ),
    ).toThrow(/immutable fallback/);
  });

  it("rejects accepted-risk status and reports an explicit FAIL as failed closed", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const completeInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const acceptedRisk = structuredClone(completeInput);
    acceptedRisk.checks[0].status = "ACCEPTED DEADLINE RISK";
    expect(() =>
      gate.buildJudgeFirstReleaseReport(acceptedRisk, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/supports only PASS or FAIL/);

    const failed = structuredClone(completeInput);
    failed.checks[0].status = "FAIL";
    const report = gate.buildJudgeFirstReleaseReport(failed, {
      headSha: CANDIDATE_SHA,
      now: NOW,
    });
    expect(report.overallStatus).toBe("FAIL");
    expect(report.summary).toEqual({ total: 19, passed: 18, failed: 1 });
  });

  it.each([
    ["empty evidence", []],
    ["empty evidence detail", [evidence({ detail: " " })]],
    ["mismatched evidence SHA", [evidence({ candidateSha: OTHER_SHA })]],
    ["invalid evidence timestamp", [evidence({ timestamp: "not-a-date" })]],
    ["stale evidence", [evidence({ timestamp: "2026-07-20T18:59:59.999Z" })]],
    ["future evidence", [evidence({ timestamp: "2026-07-21T19:05:00.001Z" })]],
    ["unknown evidence type", [evidence({ type: "trust-me" })]],
  ])("rejects %s", async (_name, invalidEvidence) => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const completeInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    completeInput.checks[0].evidence = invalidEvidence;

    expect(() =>
      gate.buildJudgeFirstReleaseReport(completeInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/evidence/i);
  });

  it("requires explicit valid V1-retention evidence", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const completeInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const video = completeInput.checks.find(
      ({ id }) => id === "video-replacement",
    );
    if (!video) throw new Error("Test fixture is missing video-replacement.");

    delete video.decisionToken;
    expect(() =>
      gate.buildJudgeFirstReleaseReport(completeInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/video decision token/);
  });

  it("rejects incomplete V2 superiority claims but accepts complete explicit proof", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const incomplete = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const incompleteVideo = incomplete.checks.find(
      ({ id }) => id === "video-replacement",
    );
    if (!incompleteVideo) throw new Error("Missing video fixture.");
    incompleteVideo.decisionToken = "V2_REPLACEMENT_MATERIALLY_SUPERIOR";
    incompleteVideo.materialSuperiority = { bothReviewersPreferV2: true };
    expect(() =>
      gate.buildJudgeFirstReleaseReport(incomplete, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/material-superiority evidence/);

    const complete = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const completeVideo = complete.checks.find(
      ({ id }) => id === "video-replacement",
    );
    if (!completeVideo) throw new Error("Missing video fixture.");
    completeVideo.decisionToken = "V2_REPLACEMENT_MATERIALLY_SUPERIOR";
    completeVideo.materialSuperiority = {
      narrationProvenance: {
        narratorId: "human-narrator-a",
        consentArtifact: "external://voice-provenance/consent-a",
        recordedAt: "2026-07-21T17:00:00.000Z",
        sourceMasterSha256: "d".repeat(64),
      },
      candidateArtifact: "submission/GhostWell-AI-Demo-v2.mp4",
      candidateSha256: "c".repeat(64),
      bothReviewersPreferV2: true,
      reviewers: [
        {
          id: "reviewer-a",
          v1Scores: {
            naturalness: 4,
            comprehension: 4,
            pacing: 4,
            emotionalCredibility: 4,
          },
          v2Scores: {
            naturalness: 5,
            comprehension: 5,
            pacing: 5,
            emotionalCredibility: 5,
          },
          recall: 3,
          prefersV2: true,
        },
        {
          id: "reviewer-b",
          v1Scores: {
            naturalness: 4,
            comprehension: 4,
            pacing: 4,
            emotionalCredibility: 4,
          },
          v2Scores: {
            naturalness: 5,
            comprehension: 5,
            pacing: 5,
            emotionalCredibility: 5,
          },
          recall: 3,
          prefersV2: true,
        },
      ],
      technicalSafetyPassed: true,
    };
    completeVideo.evidence = [
      evidence({
        type: "media-attestation",
        detail: `Verified submission/GhostWell-AI-Demo-v2.mp4 at SHA-256 ${"c".repeat(64)} with complete technical and safety gates.`,
      }),
      evidence({
        type: "artifact",
        detail: `Human narration consent external://voice-provenance/consent-a and clean source master ${"d".repeat(64)} verified.`,
      }),
      evidence({
        type: "independent-review",
        detail:
          "reviewer-a independently preferred V2 with complete score and recall evidence.",
      }),
      evidence({
        type: "independent-review",
        detail:
          "reviewer-b independently preferred V2 with complete score and recall evidence.",
      }),
    ];

    expect(
      gate.buildJudgeFirstReleaseReport(complete, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }).overallStatus,
    ).toBe("PASS");
  });

  it("requires --input, writes both exact-SHA reports, and exits nonzero on FAIL", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "ghostwell-judge-first-cli-"),
    );
    const headSha = execFileSync("git", ["rev-parse", "HEAD"], {
      encoding: "utf8",
    }).trim();
    const generatedAt = new Date().toISOString();
    const exactInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    exactInput.candidateSha = headSha;
    exactInput.generatedAt = generatedAt;
    exactInput.checks = exactInput.checks.map((check) => ({
      ...check,
      evidence: check.evidence.map((item) => ({
        ...item,
        candidateSha: headSha,
        timestamp: generatedAt,
      })),
    }));

    const scriptPath = join(
      process.cwd(),
      "scripts/qa/judge-first-release-gate.mjs",
    );
    const passInputPath = join(temporaryDirectory, "pass-input.json");
    const passJsonPath = join(temporaryDirectory, "pass-report.json");
    const passMarkdownPath = join(temporaryDirectory, "pass-report.md");
    const failInputPath = join(temporaryDirectory, "fail-input.json");
    const failJsonPath = join(temporaryDirectory, "fail-report.json");
    const failMarkdownPath = join(temporaryDirectory, "fail-report.md");

    try {
      await writeFile(passInputPath, JSON.stringify(exactInput), "utf8");
      const pass = spawnSync(
        process.execPath,
        [
          scriptPath,
          "--input",
          passInputPath,
          "--json-out",
          passJsonPath,
          "--markdown-out",
          passMarkdownPath,
        ],
        { cwd: process.cwd(), encoding: "utf8" },
      );
      expect(pass.status).toBe(0);
      const [passJson, passMarkdown] = await Promise.all([
        readFile(passJsonPath, "utf8"),
        readFile(passMarkdownPath, "utf8"),
      ]);
      expect(JSON.parse(passJson)).toMatchObject({
        candidateSha: headSha,
        immutableFallbackSha: FALLBACK_SHA,
        overallStatus: "PASS",
      });
      expect(passMarkdown).toContain(`Exact candidate: \`${headSha}\``);
      expect(passMarkdown).toContain(`Immutable fallback: \`${FALLBACK_SHA}\``);

      const missingInput = spawnSync(process.execPath, [scriptPath], {
        cwd: process.cwd(),
        encoding: "utf8",
      });
      expect(missingInput.status).not.toBe(0);
      expect(missingInput.stderr).toContain("--input is required");

      const failedInput = structuredClone(exactInput);
      failedInput.checks[0].status = "FAIL";
      await writeFile(failInputPath, JSON.stringify(failedInput), "utf8");
      const failed = spawnSync(
        process.execPath,
        [
          scriptPath,
          "--input",
          failInputPath,
          "--json-out",
          failJsonPath,
          "--markdown-out",
          failMarkdownPath,
        ],
        { cwd: process.cwd(), encoding: "utf8" },
      );
      expect(failed.status).toBe(1);
      expect(JSON.parse(await readFile(failJsonPath, "utf8"))).toMatchObject({
        candidateSha: headSha,
        overallStatus: "FAIL",
        fallbackDecision: "RETAIN_IMMUTABLE_BASELINE",
      });
      expect(await readFile(failMarkdownPath, "utf8")).toContain(
        "Overall status: **FAIL**",
      );
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });
});
