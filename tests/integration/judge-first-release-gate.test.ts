import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { describe, expect, it } from "vitest";
import sharp from "sharp";

const CANDIDATE_SHA = "a".repeat(40);
const OTHER_SHA = "b".repeat(40);
const FALLBACK_SHA = "66d6540476bf8f4105db77b29c91bf2df3a8105c";
const NOW = "2026-07-21T19:00:00.000Z";
const FRESH_TIMESTAMP = "2026-07-21T18:30:00.000Z";
const V1_VIDEO_ARTIFACT = "submission/GhostWell-AI-Demo.mp4";
const V1_VIDEO_SHA256 =
  "533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6";

type Evidence = {
  candidateSha: string;
  timestamp: string;
  type: string;
  detail: string;
  artifactPath?: string;
  artifactScope?: "evidence" | "repository";
  sha256?: string;
  command?: string[];
  exitCode?: number;
  environment?: Record<string, string>;
  reviewerId?: string;
  score?: number;
  categoryScores?: Record<string, number>;
  p0Count?: number;
  reviewKind?: "visual";
  capture?: {
    id: string;
    route: string;
    mode: "viewport";
    viewport: {
      width: number;
      height: number;
      deviceScaleFactor: number;
    };
  };
};

const FIXTURE_ARTIFACT_SHA256 = "c".repeat(64);

const VALID_VISUAL_CATEGORY_SCORES = {
  immediateComprehension: 10,
  originalityArtDirection: 9,
  typographyHierarchy: 9,
  compositionWhitespace: 9,
  evidenceSemantics: 10,
  interactionMotion: 9,
  productCompleteness: 9,
  responsiveAccessibility: 9,
  videoReadiness: 10,
  restraintCredibility: 10,
};

type ReleaseCheck = {
  id: string;
  status: string;
  evidence: Evidence[];
  decisionToken?: string;
  materialSuperiority?: Record<string, unknown>;
};

function evidence(overrides: Partial<Evidence> = {}): Evidence {
  const item: Evidence = {
    candidateSha: CANDIDATE_SHA,
    timestamp: FRESH_TIMESTAMP,
    type: "command",
    detail: "npm test: 243 tests passed",
    ...overrides,
  };
  if (item.type === "command") {
    item.artifactPath ??= "logs/command.log";
    item.artifactScope ??= "evidence";
    item.sha256 ??= FIXTURE_ARTIFACT_SHA256;
    item.command ??= ["npm", "test"];
    item.exitCode ??= 0;
  } else if (item.type !== "decision-record") {
    item.artifactPath ??= "artifacts/evidence.png";
    item.artifactScope ??=
      item.type === "media-attestation" ? "repository" : "evidence";
    item.sha256 ??= FIXTURE_ARTIFACT_SHA256;
    if (item.type === "screenshot") {
      item.capture ??= {
        id: "home-desktop-1440x1000",
        route: "/",
        mode: "viewport",
        viewport: {
          width: 1440,
          height: 1000,
          deviceScaleFactor: 1,
        },
      };
    }
  }
  return item;
}

function validEvidenceForCheck(id: string): Evidence[] {
  const evidenceByCheck: Record<string, Evidence[]> = {
    "hero-conceptual-label": [
      evidence({
        type: "screenshot",
        detail:
          'Screenshot artifact screenshots/judge-first/home-desktop.png shows the homepage hero label "Conceptual illustration."',
      }),
    ],
    "first-viewport-comprehension": [
      evidence({
        type: "capture-manifest",
        artifactPath: "screenshots/manifest.json",
        detail:
          "Exact candidate capture manifest binds the review to the screenshot set.",
      }),
      evidence({
        type: "independent-review",
        detail:
          "Five-second review artifact docs/visual-reviews/candidate/comprehension.md identifies the problem, product, and trust boundary.",
        reviewKind: "visual",
        reviewerId: "independent-reviewer-a",
        score: 94,
        categoryScores: VALID_VISUAL_CATEGORY_SCORES,
        p0Count: 0,
      }),
    ],
    "truthful-worked-case-cta": [
      evidence({
        type: "browser-smoke",
        detail:
          'Browser smoke on the homepage verified "View a worked case" and "Synthetic, generalized demonstration".',
      }),
      evidence({
        command: ["node", "scripts/qa/verify-signed-out-browser-smoke.mjs"],
        environment: {
          PLAYWRIGHT_BASE_URL: "https://127.0.0.1:3443/",
        },
        detail:
          "Candidate-bound signed-out HTTPS truthful worked-case CTA verification passed.",
      }),
    ],
    "responsive-hero-crop": [
      evidence({
        type: "screenshot",
        detail:
          "Desktop and mobile responsive crop evidence: desktop screenshot artifact screenshots/judge-first/home-desktop.png preserves the evidence ring.",
      }),
      evidence({
        type: "screenshot",
        detail:
          "Desktop and mobile responsive crop evidence: mobile screenshot artifact screenshots/judge-first/home-mobile.png preserves the evidence ring.",
        capture: {
          id: "home-mobile-390x844",
          route: "/",
          mode: "viewport",
          viewport: {
            width: 390,
            height: 844,
            deviceScaleFactor: 1,
          },
        },
      }),
    ],
    "coordinate-safety": [
      evidence({
        command: ["npm", "test", "--", "tests/data/cases.test.ts"],
        detail:
          "npm test -- tests/data/cases.test.ts passed; output confirms no public coordinates.",
      }),
    ],
    "authorization-mission-integrity": [
      evidence({
        command: [
          "npm",
          "run",
          "test:e2e",
          "--",
          "tests/e2e/presentation-layout.spec.ts",
        ],
        detail:
          "npm run test:e2e -- tests/e2e/presentation-layout.spec.ts passed; authorization remains separate and mission details remain server-gated.",
      }),
    ],
    "recorded-live-clarity": [
      evidence({
        type: "browser-smoke",
        detail:
          "Signed-out browser smoke found Recorded Demo and Live labels unambiguous on /present and /case/gw-strong-candidate.",
      }),
      evidence({
        command: ["node", "scripts/qa/verify-signed-out-browser-smoke.mjs"],
        environment: {
          PLAYWRIGHT_BASE_URL: "https://127.0.0.1:3443/",
        },
        detail:
          "Candidate-bound signed-out HTTPS Recorded Demo and Live verification passed.",
      }),
    ],
    "format-lint-type": [
      evidence({
        command: ["npm", "run", "format:check"],
        detail: "npm run format:check passed.",
      }),
      evidence({
        command: ["npm", "run", "lint"],
        detail: "npm run lint passed.",
      }),
      evidence({
        command: ["npm", "run", "typecheck"],
        detail: "npm run typecheck passed.",
      }),
    ],
    "unit-integration": [
      evidence({
        command: ["npm", "test"],
        detail: "npm test passed: 35 files / 243 tests.",
      }),
    ],
    "browser-e2e": [
      evidence({
        command: ["npm", "run", "test:e2e"],
        detail: "npm run test:e2e passed: 62 browser tests.",
      }),
    ],
    "rendered-routes": [
      evidence({
        command: ["npm", "run", "test:rendered"],
        detail: "npm run test:rendered passed: 16 rendered routes.",
      }),
    ],
    "production-build": [
      evidence({
        command: ["npm", "run", "build"],
        detail: "npm run build passed for the exact candidate.",
      }),
    ],
    "accessibility-reflow": [
      evidence({
        command: [
          "npm",
          "run",
          "test:e2e",
          "--",
          "tests/e2e/presentation-layout.spec.ts",
        ],
        detail:
          "npm run test:e2e -- tests/e2e/presentation-layout.spec.ts passed accessibility and reflow checks.",
      }),
      evidence({
        type: "screenshot",
        detail:
          "Screenshot artifact screenshots/judge-first/home-195px.png shows 195 CSS px reflow with no horizontal overflow.",
        capture: {
          id: "home-reflow-195x422-css-dpr2",
          route: "/",
          mode: "viewport",
          viewport: {
            width: 195,
            height: 422,
            deviceScaleFactor: 2,
          },
        },
      }),
    ],
    "claims-provenance": [
      evidence({
        command: ["npm", "test", "--", "tests/guardrails/public-copy.test.ts"],
        detail:
          "npm test -- tests/guardrails/public-copy.test.ts passed the prohibited claims and provenance checks.",
      }),
    ],
    "metadata-discovery": [
      evidence({
        command: ["npm", "test", "--", "tests/discovery/metadata.test.ts"],
        detail:
          "npm test -- tests/discovery/metadata.test.ts passed metadata, JSON-LD, sitemap, robots, llms.txt, and AI summary checks.",
      }),
    ],
    "secret-scan": [
      evidence({
        command: ["node", "scripts/qa/scan-tracked-secrets.mjs"],
        detail:
          "Repository secret scan command completed against tracked files and history with 0 findings.",
      }),
    ],
    "candidate-signed-out-smoke": [
      evidence({
        type: "browser-smoke",
        detail:
          "Signed-out browser smoke passed at https://127.0.0.1:3443/ for homepage, /present, /case/gw-strong-candidate, and /health; authorization and mission boundaries remained gated.",
      }),
      evidence({
        command: ["node", "scripts/qa/verify-signed-out-browser-smoke.mjs"],
        environment: {
          PLAYWRIGHT_BASE_URL: "https://127.0.0.1:3443/",
        },
        detail:
          "Candidate-bound signed-out HTTPS verification passed for homepage, /present, /case/gw-strong-candidate, /health, authorization, and mission boundaries.",
      }),
    ],
    "independent-visual-review": [
      evidence({
        type: "capture-manifest",
        artifactPath: "screenshots/manifest.json",
        detail:
          "Exact candidate capture manifest binds every reviewed screenshot identity and hash.",
      }),
      evidence({
        type: "independent-review",
        detail:
          "Same-SHA candidate review artifact docs/visual-reviews/candidate/review.md reports no baseline regression.",
        reviewKind: "visual",
        reviewerId: "independent-reviewer-a",
        score: 94,
        categoryScores: VALID_VISUAL_CATEGORY_SCORES,
        p0Count: 0,
      }),
    ],
    "video-replacement": [
      evidence({
        type: "media-attestation",
        detail: `Verified ${V1_VIDEO_ARTIFACT} at SHA-256 ${V1_VIDEO_SHA256}.`,
        artifactPath: V1_VIDEO_ARTIFACT,
        artifactScope: "repository",
        sha256: V1_VIDEO_SHA256,
      }),
      evidence({
        type: "command",
        command: [
          "/bin/test",
          "!",
          "-e",
          "submission/GhostWell-AI-Demo-v2.mp4",
        ],
        detail:
          "Candidate-bound command `test ! -e submission/GhostWell-AI-Demo-v2.mp4` exited 0 and proved the V2 MP4 is absent.",
      }),
      evidence({
        type: "decision-record",
        detail:
          "Decision V1_RETAINED_NATURAL_VOICE_UNAVAILABLE: eligible natural human narration is unavailable.",
      }),
    ],
  };

  const validEvidence = evidenceByCheck[id];
  if (!validEvidence)
    throw new Error(`Missing valid evidence fixture for ${id}.`);
  return validEvidence;
}

function allPassChecks(checkIds: readonly string[]): ReleaseCheck[] {
  return checkIds.map((id) => ({
    id,
    status: "PASS",
    evidence: validEvidenceForCheck(id),
    ...(id === "video-replacement"
      ? { decisionToken: "V1_RETAINED_NATURAL_VOICE_UNAVAILABLE" }
      : {}),
  }));
}

function input(checkIds: readonly string[]) {
  return {
    schemaVersion: "ghostwell-judge-first-release-gate-v2",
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
    expect(Object.keys(gate.JUDGE_FIRST_EVIDENCE_REQUIREMENTS)).toEqual(
      gate.EXPECTED_JUDGE_FIRST_CHECK_IDS,
    );
  });

  it("forces Playwright to start the candidate server instead of reusing another CI server", async () => {
    const config = await readFile(join(process.cwd(), "playwright.config.ts"), {
      encoding: "utf8",
    });

    expect(config).toContain("reuseExistingServer: !process.env.CI");
  });

  it("emits deterministic exact-SHA JSON and Markdown without granting schema-only evidence a PASS", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const report = gate.buildJudgeFirstReleaseReport(releaseInput, {
      headSha: CANDIDATE_SHA,
      now: NOW,
    });
    const json = gate.renderJudgeFirstReleaseJson(report);
    const markdown = gate.renderJudgeFirstReleaseMarkdown(report);

    expect(report).toMatchObject({
      schemaVersion: "ghostwell-judge-first-release-gate-v2",
      candidateSha: CANDIDATE_SHA,
      immutableFallbackSha: FALLBACK_SHA,
      overallStatus: "UNVERIFIED",
      fallbackDecision: "RETAIN_IMMUTABLE_BASELINE",
      evidenceVerification: {
        status: "NOT_VERIFIED",
        uniqueArtifactCount: 0,
      },
      summary: { total: 19, passed: 19, failed: 0 },
    });
    expect(gate.renderJudgeFirstReleaseJson(report)).toBe(json);
    expect(gate.renderJudgeFirstReleaseMarkdown(report)).toBe(markdown);
    expect(JSON.parse(json)).toEqual(report);
    expect(markdown).toContain(CANDIDATE_SHA);
    expect(markdown).toContain(FALLBACK_SHA);
    expect(markdown).toContain("V1_RETAINED_NATURAL_VOICE_UNAVAILABLE");
    expect(markdown).toContain(`artifact=repository:${V1_VIDEO_ARTIFACT}`);
    expect(markdown).toContain(`sha256=${V1_VIDEO_SHA256}`);
    expect(markdown).toContain("reviewer=independent-reviewer-a");
    expect(markdown).toContain("score=94/100");
    expect(markdown).toContain("minimum-category=9/10");
    expect(markdown).toContain("P0=0");
    expect(markdown).not.toContain("undefined");
    expect(
      report.checks
        .find(({ id }: { id: string }) => id === "independent-visual-review")
        ?.evidence.find(
          ({ type }: { type: string }) => type === "independent-review",
        ),
    ).toMatchObject({
      reviewerId: "independent-reviewer-a",
      score: 94,
      categoryScores: VALID_VISUAL_CATEGORY_SCORES,
      p0Count: 0,
    });
    expect(
      report.checks
        .find(({ id }: { id: string }) => id === "video-replacement")
        ?.evidence.find(
          ({ type }: { type: string }) => type === "media-attestation",
        ),
    ).toMatchObject({
      artifactPath: V1_VIDEO_ARTIFACT,
      sha256: V1_VIDEO_SHA256,
    });
  });

  it("never reports marker-only schema evidence as release-eligible", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const report = gate.buildJudgeFirstReleaseReport(releaseInput, {
      headSha: CANDIDATE_SHA,
      now: NOW,
    });

    expect(report.overallStatus).toBe("UNVERIFIED");
    expect(report.fallbackDecision).toBe("RETAIN_IMMUTABLE_BASELINE");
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

  it("rejects generic npm-test evidence for every unrelated PASS check", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const unrelatedCheckIds = gate.EXPECTED_JUDGE_FIRST_CHECK_IDS.filter(
      (checkId: string) => checkId !== "unit-integration",
    );
    const wronglyAccepted = unrelatedCheckIds.filter((checkId: string) => {
      const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
      const check = releaseInput.checks.find(({ id }) => id === checkId);
      if (!check) throw new Error(`Missing ${checkId} fixture.`);
      check.evidence = [
        evidence({ detail: "npm test passed: all tests passed." }),
      ];
      try {
        gate.buildJudgeFirstReleaseReport(releaseInput, {
          headSha: CANDIDATE_SHA,
          now: NOW,
        });
        return true;
      } catch {
        return false;
      }
    });

    expect(wronglyAccepted).toEqual([]);
  });

  it("rejects success prose bound to the wrong command or a nonzero exit", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const wrongCommand = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const wrongFormat = wrongCommand.checks.find(
      ({ id }) => id === "format-lint-type",
    );
    if (!wrongFormat) throw new Error("Missing format-lint-type fixture.");
    wrongFormat.evidence[0].command = ["true"];

    expect(() =>
      gate.buildJudgeFirstReleaseReport(wrongCommand, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/format-lint-type.*npm run format:check/i);

    const failedCommand = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const failedFormat = failedCommand.checks.find(
      ({ id }) => id === "format-lint-type",
    );
    if (!failedFormat) throw new Error("Missing format-lint-type fixture.");
    failedFormat.evidence[0].exitCode = 1;

    expect(() =>
      gate.buildJudgeFirstReleaseReport(failedCommand, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/exitCode must be exactly 0/i);
  });

  it("rejects surplus command evidence even when every required command is present", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const hero = releaseInput.checks.find(
      ({ id }) => id === "hero-conceptual-label",
    );
    if (!hero) throw new Error("Missing hero fixture.");
    hero.evidence.push(
      evidence({
        command: ["node", "-e", "process.stdout.write('surplus')"],
        detail: "Surplus command that is unrelated to the hero gate.",
      }),
    );

    expect(() =>
      gate.buildJudgeFirstReleaseReport(releaseInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/surplus|not allowlisted.*hero-conceptual-label/i);
  });

  it("requires exact structured capture identities for screenshot gates", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const responsive = releaseInput.checks.find(
      ({ id }) => id === "responsive-hero-crop",
    );
    if (!responsive) throw new Error("Missing responsive crop fixture.");
    responsive.evidence[1].capture = {
      id: "home-desktop-1440x1000",
      route: "/",
      mode: "viewport",
      viewport: {
        width: 1440,
        height: 1000,
        deviceScaleFactor: 1,
      },
    };

    expect(() =>
      gate.buildJudgeFirstReleaseReport(releaseInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/responsive-hero-crop.*mobile|capture/i);
  });

  it.each<[string, Partial<Evidence>]>([
    ["path traversal", { artifactPath: "../escape.png" }],
    ["absolute path", { artifactPath: "/tmp/escape.png" }],
    ["invalid hash", { sha256: "not-a-hash" }],
    ["stale repository screenshot", { artifactScope: "repository" }],
  ])(
    "rejects screenshot evidence with %s",
    async (_name, override: Partial<Evidence>) => {
      const gate =
        await import("../../scripts/qa/judge-first-release-gate.mjs");
      const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
      const hero = releaseInput.checks.find(
        ({ id }) => id === "hero-conceptual-label",
      );
      if (!hero) throw new Error("Missing hero fixture.");
      hero.evidence[0] = { ...hero.evidence[0], ...override };

      expect(() =>
        gate.buildJudgeFirstReleaseReport(releaseInput, {
          headSha: CANDIDATE_SHA,
          now: NOW,
        }),
      ).toThrow(/artifact|evidence/i);
    },
  );

  it("rejects tracked-template placeholder evidence for PASS", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const hero = releaseInput.checks.find(
      ({ id }) => id === "hero-conceptual-label",
    );
    if (!hero) throw new Error("Missing hero fixture.");
    hero.evidence[0].detail =
      "PENDING: Conceptual illustration screenshot artifact home.png.";

    expect(() =>
      gate.buildJudgeFirstReleaseReport(releaseInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/placeholder evidence/i);
  });

  it("requires command plus screenshot or review evidence for accessibility reflow", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const commandOnly = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const accessibility = commandOnly.checks.find(
      ({ id }) => id === "accessibility-reflow",
    );
    if (!accessibility) throw new Error("Missing accessibility fixture.");
    accessibility.evidence = accessibility.evidence.filter(
      ({ type }) => type === "command",
    );

    expect(() =>
      gate.buildJudgeFirstReleaseReport(commandOnly, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/accessibility-reflow.*screenshot or independent-review/i);
  });

  it.each([
    ["reviewer identity", { reviewerId: undefined }],
    ["92/100 score", { score: 91 }],
    ["category total", { score: 95 }],
    [
      "category floor",
      {
        categoryScores: {
          ...VALID_VISUAL_CATEGORY_SCORES,
          responsiveAccessibility: 7,
        },
      },
    ],
    [
      "complete category set",
      {
        categoryScores: {
          immediateComprehension: 10,
          originalityArtDirection: 9,
          typographyHierarchy: 9,
          compositionWhitespace: 9,
          evidenceSemantics: 10,
          interactionMotion: 9,
          productCompleteness: 9,
          responsiveAccessibility: 9,
          videoReadiness: 10,
        },
      },
    ],
    ["P0-free result", { p0Count: 1 }],
  ])("requires independent visual review %s", async (_name, override) => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const visualReview = releaseInput.checks.find(
      ({ id }) => id === "independent-visual-review",
    );
    if (!visualReview) throw new Error("Missing visual-review fixture.");
    const reviewIndex = visualReview.evidence.findIndex(
      ({ type }) => type === "independent-review",
    );
    if (reviewIndex < 0) throw new Error("Missing independent-review fixture.");
    visualReview.evidence[reviewIndex] = {
      ...visualReview.evidence[reviewIndex],
      ...override,
    };

    expect(() =>
      gate.buildJudgeFirstReleaseReport(releaseInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/independent-visual-review/i);
  });

  it("binds visual-review identity and scores to the same review artifact", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const visualReview = releaseInput.checks.find(
      ({ id }) => id === "independent-visual-review",
    );
    if (!visualReview) throw new Error("Missing visual-review fixture.");
    visualReview.evidence = [
      evidence({
        type: "independent-review",
        detail: "Detached reviewer score record without an artifact binding.",
        reviewerId: "independent-reviewer-a",
        score: 94,
        categoryScores: VALID_VISUAL_CATEGORY_SCORES,
        p0Count: 0,
      }),
      evidence({
        type: "independent-review",
        detail:
          "Same-SHA candidate review artifact docs/visual-reviews/candidate/review.md reports no baseline regression but has no reviewer or score fields.",
      }),
    ];

    expect(() =>
      gate.buildJudgeFirstReleaseReport(releaseInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/independent-visual-review/i);
  });

  it("rejects surplus generic evidence that could precede a typed review artifact", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const visualReview = releaseInput.checks.find(
      ({ id }) => id === "independent-visual-review",
    );
    if (!visualReview) throw new Error("Missing visual-review fixture.");
    const review = visualReview.evidence.find(
      ({ type }) => type === "independent-review",
    );
    if (!review) throw new Error("Missing independent-review fixture.");
    visualReview.evidence.unshift(
      evidence({
        type: "artifact",
        artifactPath: review.artifactPath,
        sha256: review.sha256,
        detail: "Generic artifact must not suppress typed review parsing.",
      }),
    );

    expect(() =>
      gate.buildJudgeFirstReleaseReport(releaseInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(
      /surplus.*independent-visual-review|independent-visual-review.*surplus/i,
    );
  });

  it("parses and cross-checks the candidate-bound visual-review artifact", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const item = validEvidenceForCheck("independent-visual-review").find(
      ({ type }) => type === "independent-review",
    );
    if (!item) throw new Error("Missing independent-review fixture.");
    const record = {
      schemaVersion: "ghostwell-independent-visual-review-v1",
      candidateSha: CANDIDATE_SHA,
      reviewerId: "independent-reviewer-a",
      reviewedAt: FRESH_TIMESTAMP,
      score: 94,
      categoryScores: Object.fromEntries(
        Object.entries(VALID_VISUAL_CATEGORY_SCORES).reverse(),
      ),
      p0Count: 0,
      baseline: {
        candidateSha: FALLBACK_SHA,
        score: 92,
        noRegression: true,
      },
      fiveSecondAssessment: {
        passed: true,
        problem: "Orphan-well evidence is fragmented across sources.",
        product: "GhostWell reconciles the sources for prioritization.",
        trust: "Specialists verify and humans authorize.",
      },
      captureManifestSha256: "d".repeat(64),
    };

    expect(
      gate.verifyIndependentVisualReviewArtifact(
        Buffer.from(`${JSON.stringify(record)}\n`),
        item,
        CANDIDATE_SHA,
        "d".repeat(64),
      ),
    ).toMatchObject({
      schemaVersion: "ghostwell-independent-visual-review-v1",
      reviewerId: "independent-reviewer-a",
      score: 94,
      p0Count: 0,
      fiveSecondAssessmentPassed: true,
      noBaselineRegression: true,
    });

    const forged = { ...record, score: 100 };
    expect(() =>
      gate.verifyIndependentVisualReviewArtifact(
        Buffer.from(`${JSON.stringify(forged)}\n`),
        item,
        CANDIDATE_SHA,
        "d".repeat(64),
      ),
    ).toThrow(/visual-review artifact/i);

    expect(() =>
      gate.verifyIndependentVisualReviewArtifact(
        Buffer.from(`${JSON.stringify(record)}\n`),
        item,
        CANDIDATE_SHA,
        "e".repeat(64),
      ),
    ).toThrow(/capture manifest|visual-review artifact/i);
  });

  it.each([
    ["verified V1 media attestation", "media-attestation"],
    ["candidate-bound V2-absence command", "command"],
    ["natural-narration decision record", "decision-record"],
  ])("requires V1 retention %s", async (_name, omittedType) => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const video = releaseInput.checks.find(
      ({ id }) => id === "video-replacement",
    );
    if (!video) throw new Error("Missing video fixture.");
    video.evidence = video.evidence.filter(({ type }) => type !== omittedType);

    expect(() =>
      gate.buildJudgeFirstReleaseReport(releaseInput, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/V1 retention/i);
  });

  it.each([
    [
      "suffix path",
      `${V1_VIDEO_ARTIFACT}.backup`,
      V1_VIDEO_SHA256,
      `Verified ${V1_VIDEO_ARTIFACT}.backup at SHA-256 ${V1_VIDEO_SHA256}.`,
    ],
    [
      "prefixed path",
      `archive/${V1_VIDEO_ARTIFACT}`,
      V1_VIDEO_SHA256,
      `Verified archive/${V1_VIDEO_ARTIFACT} at SHA-256 ${V1_VIDEO_SHA256}.`,
    ],
    [
      "lookalike path",
      `${V1_VIDEO_ARTIFACT} `,
      V1_VIDEO_SHA256,
      `Verified ${V1_VIDEO_ARTIFACT} at SHA-256 ${V1_VIDEO_SHA256}.`,
    ],
    [
      "wrong structured hash",
      V1_VIDEO_ARTIFACT,
      "0".repeat(64),
      `Verified ${V1_VIDEO_ARTIFACT} at SHA-256 ${V1_VIDEO_SHA256}.`,
    ],
    [
      "missing structured identity",
      undefined,
      undefined,
      `Verified ${V1_VIDEO_ARTIFACT} at SHA-256 ${V1_VIDEO_SHA256}.`,
    ],
  ])(
    "rejects V1 retention media attestation with %s",
    async (_name, artifactPath, sha256, detail) => {
      const gate =
        await import("../../scripts/qa/judge-first-release-gate.mjs");
      const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
      const video = releaseInput.checks.find(
        ({ id }) => id === "video-replacement",
      );
      if (!video) throw new Error("Missing video fixture.");
      const attestation = video.evidence.find(
        ({ type }) => type === "media-attestation",
      );
      if (!attestation) throw new Error("Missing media-attestation fixture.");
      attestation.artifactPath = artifactPath;
      attestation.sha256 = sha256;
      attestation.detail = detail;

      expect(() =>
        gate.buildJudgeFirstReleaseReport(releaseInput, {
          headSha: CANDIDATE_SHA,
          now: NOW,
        }),
      ).toThrow(
        /V1 retention.*exact artifactPath and sha256|structured artifactPath|lowercase SHA-256/i,
      );
    },
  );

  it.each([
    [
      "candidate-bound absence proof",
      "command",
      "Candidate-bound command checked the candidate and exited 0.",
    ],
    [
      "natural-narration rationale",
      "decision-record",
      "Decision V1_RETAINED_NATURAL_VOICE_UNAVAILABLE was selected.",
    ],
  ])(
    "rejects incomplete V1 retention %s detail",
    async (_name, type, detail) => {
      const gate =
        await import("../../scripts/qa/judge-first-release-gate.mjs");
      const releaseInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
      const video = releaseInput.checks.find(
        ({ id }) => id === "video-replacement",
      );
      if (!video) throw new Error("Missing video fixture.");
      const evidenceItem = video.evidence.find((item) => item.type === type);
      if (!evidenceItem) throw new Error(`Missing ${type} fixture.`);
      evidenceItem.detail = detail;

      expect(() =>
        gate.buildJudgeFirstReleaseReport(releaseInput, {
          headSha: CANDIDATE_SHA,
          now: NOW,
        }),
      ).toThrow(/V1 retention/i);
    },
  );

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
    ).toThrow(/material-superiority evidence|V2 replacement requires/i);

    const complete = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    const completeVideo = complete.checks.find(
      ({ id }) => id === "video-replacement",
    );
    if (!completeVideo) throw new Error("Missing video fixture.");
    completeVideo.decisionToken = "V2_REPLACEMENT_MATERIALLY_SUPERIOR";
    completeVideo.materialSuperiority = {
      narrationProvenance: {
        narratorId: "human-narrator-a",
        consentArtifact: "video/narration-consent.json",
        consentSha256: "e".repeat(64),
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
          artifactPath: "video/reviewer-a.json",
          artifactSha256: "f".repeat(64),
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
          artifactPath: "video/reviewer-b.json",
          artifactSha256: "1".repeat(64),
        },
      ],
      technicalSafetyPassed: true,
    };
    completeVideo.evidence = [
      evidence({
        type: "media-attestation",
        detail: `Verified submission/GhostWell-AI-Demo-v2.mp4 at SHA-256 ${"c".repeat(64)} with complete technical and safety gates.`,
        artifactPath: "submission/GhostWell-AI-Demo-v2.mp4",
        sha256: "c".repeat(64),
      }),
      evidence({
        type: "narration-provenance",
        detail: "Structured human narration provenance and consent artifact.",
        artifactPath: "video/narration-consent.json",
        sha256: "e".repeat(64),
      }),
      evidence({
        type: "video-review",
        detail: "Structured independent V1 versus V2 review by reviewer-a.",
        artifactPath: "video/reviewer-a.json",
        sha256: "f".repeat(64),
      }),
      evidence({
        type: "video-review",
        detail: "Structured independent V1 versus V2 review by reviewer-b.",
        artifactPath: "video/reviewer-b.json",
        sha256: "1".repeat(64),
      }),
    ];

    expect(
      gate.buildJudgeFirstReleaseReport(complete, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }).overallStatus,
    ).toBe("UNVERIFIED");

    const provenanceItem = completeVideo.evidence.find(
      ({ type }) => type === "narration-provenance",
    );
    const reviewerItem = completeVideo.evidence.find(
      ({ type }) => type === "video-review",
    );
    if (!provenanceItem || !reviewerItem) {
      throw new Error("Missing structured V2 evidence fixtures.");
    }
    const provenanceRecord = {
      schemaVersion: "ghostwell-narration-provenance-v1",
      candidateSha: CANDIDATE_SHA,
      narratorId: "human-narrator-a",
      consentGiven: true,
      recordedAt: "2026-07-21T17:00:00.000Z",
      sourceMasterSha256: "d".repeat(64),
      candidateArtifact: "submission/GhostWell-AI-Demo-v2.mp4",
      candidateSha256: "c".repeat(64),
    };
    expect(
      gate.verifyNarrationProvenanceArtifact(
        Buffer.from(JSON.stringify(provenanceRecord)),
        provenanceItem,
        CANDIDATE_SHA,
        completeVideo.materialSuperiority,
      ),
    ).toMatchObject({ consentGiven: true, narratorId: "human-narrator-a" });
    expect(() =>
      gate.verifyNarrationProvenanceArtifact(
        Buffer.from(
          JSON.stringify({ ...provenanceRecord, consentGiven: false }),
        ),
        provenanceItem,
        CANDIDATE_SHA,
        completeVideo.materialSuperiority,
      ),
    ).toThrow(/narration provenance artifact/i);

    const reviewerRecord = {
      schemaVersion: "ghostwell-video-comparison-review-v1",
      candidateSha: CANDIDATE_SHA,
      reviewerId: "reviewer-a",
      reviewedAt: FRESH_TIMESTAMP,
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
    };
    expect(
      gate.verifyVideoComparisonReviewArtifact(
        Buffer.from(JSON.stringify(reviewerRecord)),
        reviewerItem,
        CANDIDATE_SHA,
        completeVideo.materialSuperiority,
      ),
    ).toMatchObject({ reviewerId: "reviewer-a", prefersV2: true });

    const duplicateReview = structuredClone(complete);
    const duplicateVideo = duplicateReview.checks.find(
      ({ id }) => id === "video-replacement",
    );
    if (!duplicateVideo?.materialSuperiority) {
      throw new Error("Missing duplicate V2 fixture.");
    }
    const duplicateMaterial = duplicateVideo.materialSuperiority as {
      reviewers: Array<{
        artifactPath: string;
        artifactSha256: string;
      }>;
    };
    duplicateMaterial.reviewers[1].artifactPath =
      duplicateMaterial.reviewers[0].artifactPath;
    duplicateMaterial.reviewers[1].artifactSha256 =
      duplicateMaterial.reviewers[0].artifactSha256;
    const duplicateEvidence = duplicateVideo.evidence.filter(
      ({ type }) => type === "video-review",
    );
    duplicateEvidence[1].artifactPath = duplicateEvidence[0].artifactPath;
    duplicateEvidence[1].sha256 = duplicateEvidence[0].sha256;
    expect(() =>
      gate.buildJudgeFirstReleaseReport(duplicateReview, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/material-superiority|distinct.*review/i);

    const whitespaceDuplicateReview = structuredClone(complete);
    const whitespaceVideo = whitespaceDuplicateReview.checks.find(
      ({ id }) => id === "video-replacement",
    );
    if (!whitespaceVideo?.materialSuperiority) {
      throw new Error("Missing whitespace-duplicate V2 fixture.");
    }
    const whitespaceMaterial = whitespaceVideo.materialSuperiority as {
      reviewers: Array<{ id: string }>;
    };
    whitespaceMaterial.reviewers[1].id = ` ${whitespaceMaterial.reviewers[0].id} `;
    expect(() =>
      gate.buildJudgeFirstReleaseReport(whitespaceDuplicateReview, {
        headSha: CANDIDATE_SHA,
        now: NOW,
      }),
    ).toThrow(/material-superiority|distinct.*review/i);
  });

  it("requires --input, writes both exact-SHA reports, and exits nonzero on FAIL", async () => {
    const gate = await import("../../scripts/qa/judge-first-release-gate.mjs");
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "ghostwell-judge-first-cli-"),
    );
    const repositoryDirectory = join(temporaryDirectory, "repository");
    const evidenceDirectory = join(temporaryDirectory, "evidence");
    await Promise.all([
      mkdir(join(repositoryDirectory, "submission"), { recursive: true }),
      mkdir(join(repositoryDirectory, "scripts", "qa"), { recursive: true }),
      mkdir(evidenceDirectory, { recursive: true }),
    ]);
    await Promise.all([
      copyFile(
        join(process.cwd(), V1_VIDEO_ARTIFACT),
        join(repositoryDirectory, V1_VIDEO_ARTIFACT),
      ),
      writeFile(
        join(repositoryDirectory, "package.json"),
        JSON.stringify(
          {
            private: true,
            scripts: {
              test: "node -e \"console.log('tests passed')\"",
              "format:check": "node -e \"console.log('format passed')\"",
              lint: "node -e \"console.log('lint passed')\"",
              typecheck: "node -e \"console.log('typecheck passed')\"",
              "test:e2e":
                "node -e \"if(process.env.PLAYWRIGHT_BASE_URL)process.exit(9);console.log('e2e passed')\"",
              "test:rendered": "node -e \"console.log('rendered passed')\"",
              build: "node -e \"console.log('build passed')\"",
            },
          },
          null,
          2,
        ),
      ),
      writeFile(
        join(repositoryDirectory, "scripts/qa/scan-tracked-secrets.mjs"),
        'process.stdout.write("secret scan passed; 0 findings\\n");\n',
      ),
      writeFile(
        join(
          repositoryDirectory,
          "scripts/qa/verify-signed-out-browser-smoke.mjs",
        ),
        'process.stdout.write("signed-out HTTPS browser smoke passed\\n");\n',
      ),
    ]);
    execFileSync("git", ["init", "--quiet"], { cwd: repositoryDirectory });
    execFileSync("git", ["add", "."], { cwd: repositoryDirectory });
    execFileSync(
      "git",
      [
        "-c",
        "user.name=GhostWell Test",
        "-c",
        "user.email=ghostwell-test@example.invalid",
        "commit",
        "--quiet",
        "-m",
        "candidate fixture",
      ],
      { cwd: repositoryDirectory },
    );
    const headSha = execFileSync("git", ["rev-parse", "HEAD"], {
      cwd: repositoryDirectory,
      encoding: "utf8",
    }).trim();
    const generatedAt = new Date().toISOString();
    const fixtureBytes = Buffer.from("candidate-bound evidence fixture\n");
    const screenshotBuffer = (width: number, height: number) =>
      sharp(
        Buffer.from(
          `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#0d1113"/><rect x="0" y="0" width="50%" height="100%" fill="#9f4b2f"/><circle cx="70%" cy="45%" r="${Math.max(24, Math.round(width / 10))}" fill="#f1c46d"/><text x="5%" y="20%" fill="#ffffff" font-size="32">GhostWell candidate evidence</text></svg>`,
        ),
      )
        .png()
        .toBuffer();
    const [desktopScreenshot, mobileScreenshot, reflowScreenshot] =
      await Promise.all([
        screenshotBuffer(1440, 1000),
        screenshotBuffer(390, 844),
        screenshotBuffer(390, 844),
      ]);
    const screenshotArtifacts = new Map([
      [
        "home-desktop-1440x1000",
        { path: "home-desktop-1440x1000.png", bytes: desktopScreenshot },
      ],
      [
        "home-mobile-390x844",
        { path: "home-mobile-390x844.png", bytes: mobileScreenshot },
      ],
      [
        "home-reflow-195x422-css-dpr2",
        {
          path: "home-reflow-195x422-css-dpr2.png",
          bytes: reflowScreenshot,
        },
      ],
    ]);
    const fixtureSha256 = createHash("sha256")
      .update(fixtureBytes)
      .digest("hex");
    const browserSmokeRecord = `${JSON.stringify(
      {
        schemaVersion: "ghostwell-signed-out-browser-smoke-v1",
        candidateSha: headSha,
        repositoryHeadBefore: headSha,
        repositoryHeadAfter: headSha,
        repositoryRoot: realpathSync(repositoryDirectory),
        baseUrl: "https://127.0.0.1:3443/",
        browser: "chromium",
        signedOut: true,
        initialStorage: { cookieCount: 0, originCount: 0 },
        finalStorage: { cookieCount: 0, originCount: 0 },
        candidateIdentity: {
          candidateSha: headSha,
          status: "ok",
          service: "ghostwell",
          mode: "recorded",
        },
        startedAt: generatedAt,
        finishedAt: generatedAt,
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
          finalUrl: new URL(path, "https://127.0.0.1:3443/").href,
          sameHttpsOrigin: true,
        })),
        apiChecks: [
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
          path,
          status,
          outcome,
          method: "POST",
          passed: true,
          finalUrl: new URL(String(path), "https://127.0.0.1:3443/").href,
          sameHttpsOrigin: true,
        })),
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
      },
      null,
      2,
    )}\n`;
    const browserSmokeSha256 = createHash("sha256")
      .update(browserSmokeRecord)
      .digest("hex");
    const captureManifestRecord = `${JSON.stringify(
      {
        schemaVersion: "ghostwell-exact-candidate-capture-v1",
        candidateSha: headSha,
        capturedAt: generatedAt,
        captureCount: 3,
        captures: [
          {
            file: "home-desktop-1440x1000.png",
            route: "/",
            viewport: {
              width: 1440,
              height: 1000,
              deviceScaleFactor: 1,
            },
            pixelDimensions: { width: 1440, height: 1000 },
            candidateSha: headSha,
            sha256: createHash("sha256")
              .update(desktopScreenshot)
              .digest("hex"),
          },
          {
            file: "home-mobile-390x844.png",
            route: "/",
            viewport: { width: 390, height: 844, deviceScaleFactor: 1 },
            pixelDimensions: { width: 390, height: 844 },
            candidateSha: headSha,
            sha256: createHash("sha256").update(mobileScreenshot).digest("hex"),
          },
          {
            file: "home-reflow-195x422-css-dpr2.png",
            route: "/",
            viewport: { width: 195, height: 422, deviceScaleFactor: 2 },
            pixelDimensions: { width: 390, height: 844 },
            candidateSha: headSha,
            sha256: createHash("sha256").update(reflowScreenshot).digest("hex"),
          },
        ],
      },
      null,
      2,
    )}\n`;
    const captureManifestSha256 = createHash("sha256")
      .update(captureManifestRecord)
      .digest("hex");
    const visualReviewRecord = `${JSON.stringify(
      {
        schemaVersion: "ghostwell-independent-visual-review-v1",
        candidateSha: headSha,
        reviewerId: "independent-reviewer-a",
        reviewedAt: generatedAt,
        score: 94,
        categoryScores: VALID_VISUAL_CATEGORY_SCORES,
        p0Count: 0,
        baseline: {
          candidateSha: FALLBACK_SHA,
          score: 92,
          noRegression: true,
        },
        fiveSecondAssessment: {
          passed: true,
          problem: "Orphan-well evidence is fragmented across sources.",
          product: "GhostWell reconciles those sources for prioritization.",
          trust: "Specialists verify and humans authorize.",
        },
        captureManifestSha256,
      },
      null,
      2,
    )}\n`;
    const visualReviewSha256 = createHash("sha256")
      .update(visualReviewRecord)
      .digest("hex");
    const commandArtifacts: Array<[string, string]> = [];
    let commandArtifactIndex = 0;
    const exactInput = input(gate.EXPECTED_JUDGE_FIRST_CHECK_IDS);
    exactInput.candidateSha = headSha;
    exactInput.generatedAt = generatedAt;
    exactInput.checks = exactInput.checks.map((check) => ({
      ...check,
      evidence: check.evidence.map((item) => {
        if (item.type === "command") {
          commandArtifactIndex += 1;
          const artifactPath = `command-${commandArtifactIndex}.json`;
          const stdout = `PASS ${item.command?.join(" ")}\n`;
          const stderr = "";
          const commandRecord = `${JSON.stringify(
            {
              schemaVersion: "ghostwell-command-evidence-v1",
              candidateSha: headSha,
              repositoryHeadBefore: headSha,
              repositoryHeadAfter: headSha,
              repositoryRoot: realpathSync(repositoryDirectory),
              startedAt: generatedAt,
              finishedAt: generatedAt,
              command: item.command,
              environment: item.environment ?? {},
              exitCode: 0,
              signal: null,
              stdout,
              stderr,
              stdoutSha256: createHash("sha256").update(stdout).digest("hex"),
              stderrSha256: createHash("sha256").update(stderr).digest("hex"),
            },
            null,
            2,
          )}\n`;
          commandArtifacts.push([artifactPath, commandRecord]);
          return {
            ...item,
            candidateSha: headSha,
            timestamp: generatedAt,
            artifactPath,
            sha256: createHash("sha256").update(commandRecord).digest("hex"),
          };
        }
        const screenshotArtifact =
          item.type === "screenshot"
            ? screenshotArtifacts.get(item.capture?.id ?? "")
            : undefined;
        if (item.type === "screenshot" && !screenshotArtifact) {
          throw new Error(
            `Missing screenshot fixture for ${item.capture?.id}.`,
          );
        }
        const artifactPath =
          item.artifactScope === "evidence"
            ? item.type === "screenshot"
              ? screenshotArtifact?.path
              : item.type === "browser-smoke"
                ? "browser-smoke.json"
                : item.type === "capture-manifest"
                  ? "capture-manifest.json"
                  : item.type === "independent-review"
                    ? "visual-review.json"
                    : "fixture-evidence.log"
            : item.artifactPath;
        return {
          ...item,
          candidateSha: headSha,
          timestamp: generatedAt,
          artifactPath,
          sha256:
            item.artifactScope === "evidence"
              ? item.type === "screenshot"
                ? createHash("sha256")
                    .update(screenshotArtifact?.bytes ?? Buffer.alloc(0))
                    .digest("hex")
                : item.type === "browser-smoke"
                  ? browserSmokeSha256
                  : item.type === "capture-manifest"
                    ? captureManifestSha256
                    : item.type === "independent-review"
                      ? visualReviewSha256
                      : fixtureSha256
              : item.sha256,
        };
      }),
    }));

    const scriptPath = join(
      process.cwd(),
      "scripts/qa/judge-first-release-gate.mjs",
    );
    const passInputPath = join(evidenceDirectory, "pass-input.json");
    const passJsonPath = join(evidenceDirectory, "pass-report.json");
    const passMarkdownPath = join(evidenceDirectory, "pass-report.md");
    const fakeScreenshotInputPath = join(
      evidenceDirectory,
      "fake-screenshot-input.json",
    );
    const blankScreenshotInputPath = join(
      evidenceDirectory,
      "blank-screenshot-input.json",
    );
    const forgedInputPath = join(evidenceDirectory, "forged-input.json");
    const forgedBrowserInputPath = join(
      evidenceDirectory,
      "forged-browser-input.json",
    );
    const failInputPath = join(evidenceDirectory, "fail-input.json");
    const failJsonPath = join(evidenceDirectory, "fail-report.json");
    const failMarkdownPath = join(evidenceDirectory, "fail-report.md");

    try {
      await writeFile(passInputPath, JSON.stringify(exactInput), "utf8");
      const missingArtifact = spawnSync(
        process.execPath,
        [scriptPath, "--input", passInputPath],
        { cwd: repositoryDirectory, encoding: "utf8" },
      );
      expect(missingArtifact.status).not.toBe(0);
      expect(missingArtifact.stderr).toContain("does not exist");

      const fakeScreenshotBytes = Buffer.from([
        0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      ]);
      const fakeScreenshotInput = structuredClone(exactInput);
      const fakeScreenshotEvidence = fakeScreenshotInput.checks
        .flatMap((check) => check.evidence)
        .find((evidenceItem) => evidenceItem.type === "screenshot");
      if (!fakeScreenshotEvidence) {
        throw new Error("Missing fake screenshot fixture target.");
      }
      fakeScreenshotEvidence.sha256 = createHash("sha256")
        .update(fakeScreenshotBytes)
        .digest("hex");
      await Promise.all([
        writeFile(
          join(evidenceDirectory, fakeScreenshotEvidence.artifactPath ?? ""),
          fakeScreenshotBytes,
        ),
        writeFile(
          fakeScreenshotInputPath,
          JSON.stringify(fakeScreenshotInput),
          "utf8",
        ),
      ]);
      const fakeScreenshot = spawnSync(
        process.execPath,
        [scriptPath, "--input", fakeScreenshotInputPath],
        { cwd: repositoryDirectory, encoding: "utf8" },
      );
      expect(fakeScreenshot.status).not.toBe(0);
      expect(fakeScreenshot.stderr).toContain("not a decodable image");

      const blankScreenshotBytes = await sharp({
        create: {
          width: 1440,
          height: 1000,
          channels: 3,
          background: "#0d1113",
        },
      })
        .png()
        .toBuffer();
      const blankScreenshotInput = structuredClone(exactInput);
      const blankScreenshotEvidence = blankScreenshotInput.checks
        .flatMap((check) => check.evidence)
        .find(
          (evidenceItem) =>
            evidenceItem.type === "screenshot" &&
            evidenceItem.capture?.id === "home-desktop-1440x1000",
        );
      if (!blankScreenshotEvidence) {
        throw new Error("Missing blank screenshot fixture target.");
      }
      blankScreenshotEvidence.sha256 = createHash("sha256")
        .update(blankScreenshotBytes)
        .digest("hex");
      await Promise.all([
        writeFile(
          join(evidenceDirectory, blankScreenshotEvidence.artifactPath ?? ""),
          blankScreenshotBytes,
        ),
        writeFile(
          blankScreenshotInputPath,
          JSON.stringify(blankScreenshotInput),
          "utf8",
        ),
      ]);
      const blankScreenshot = spawnSync(
        process.execPath,
        [scriptPath, "--input", blankScreenshotInputPath],
        { cwd: repositoryDirectory, encoding: "utf8" },
      );
      expect(blankScreenshot.status).not.toBe(0);
      expect(blankScreenshot.stderr).toMatch(/visually blank|pixel variation/i);

      await Promise.all([
        ...[...screenshotArtifacts.values()].map((artifact) =>
          writeFile(join(evidenceDirectory, artifact.path), artifact.bytes),
        ),
        writeFile(
          join(evidenceDirectory, "fixture-evidence.log"),
          fixtureBytes,
        ),
        writeFile(
          join(evidenceDirectory, "browser-smoke.json"),
          browserSmokeRecord,
        ),
        writeFile(
          join(evidenceDirectory, "capture-manifest.json"),
          captureManifestRecord,
        ),
        writeFile(
          join(evidenceDirectory, "visual-review.json"),
          visualReviewRecord,
        ),
        ...commandArtifacts.map(([artifactPath, contents]) =>
          writeFile(join(evidenceDirectory, artifactPath), contents),
        ),
      ]);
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
        {
          cwd: repositoryDirectory,
          encoding: "utf8",
          env: {
            ...process.env,
            PLAYWRIGHT_BASE_URL: "https://baseline.example.invalid/",
          },
        },
      );
      expect(pass.status, pass.stderr).toBe(0);
      const [passJson, passMarkdown] = await Promise.all([
        readFile(passJsonPath, "utf8"),
        readFile(passMarkdownPath, "utf8"),
      ]);
      expect(JSON.parse(passJson)).toMatchObject({
        candidateSha: headSha,
        immutableFallbackSha: FALLBACK_SHA,
        overallStatus: "PASS",
        evidenceVerification: {
          status: "VERIFIED",
        },
      });
      expect(
        JSON.parse(passJson).evidenceVerification.uniqueArtifactCount,
      ).toBeGreaterThan(3);
      expect(
        JSON.parse(passJson).evidenceVerification.uniqueCommandCount,
      ).toBeGreaterThan(8);
      expect(
        JSON.parse(passJson)
          .checks.flatMap((check: { evidence: Evidence[] }) => check.evidence)
          .find((item: Evidence) => item.type === "command")
          .artifactVerification.runtimeExecution,
      ).toMatchObject({ exitCode: 0 });
      expect(passMarkdown).toContain(`Exact candidate: \`${headSha}\``);
      expect(passMarkdown).toContain(`Immutable fallback: \`${FALLBACK_SHA}\``);

      await writeFile(
        join(repositoryDirectory, "dirty-after-candidate.txt"),
        "untracked change\n",
      );
      const dirtyRepository = spawnSync(
        process.execPath,
        [scriptPath, "--input", passInputPath],
        { cwd: repositoryDirectory, encoding: "utf8" },
      );
      expect(dirtyRepository.status).not.toBe(0);
      expect(dirtyRepository.stderr).toContain("Repository must be clean");
      await rm(join(repositoryDirectory, "dirty-after-candidate.txt"));

      const forgedBrowserInput = structuredClone(exactInput);
      const forgedBrowserEvidence = forgedBrowserInput.checks
        .flatMap((check) => check.evidence)
        .find((item) => item.type === "browser-smoke");
      if (!forgedBrowserEvidence) throw new Error("Missing browser evidence.");
      const forgedBrowserRecord = JSON.parse(browserSmokeRecord);
      forgedBrowserRecord.assertions.authorizationPending = false;
      const forgedBrowserContents = `${JSON.stringify(
        forgedBrowserRecord,
        null,
        2,
      )}\n`;
      forgedBrowserEvidence.sha256 = createHash("sha256")
        .update(forgedBrowserContents)
        .digest("hex");
      await Promise.all([
        writeFile(
          join(evidenceDirectory, "browser-smoke.json"),
          forgedBrowserContents,
        ),
        writeFile(
          forgedBrowserInputPath,
          JSON.stringify(forgedBrowserInput),
          "utf8",
        ),
      ]);
      const forgedBrowser = spawnSync(
        process.execPath,
        [scriptPath, "--input", forgedBrowserInputPath],
        { cwd: repositoryDirectory, encoding: "utf8" },
      );
      expect(forgedBrowser.status).not.toBe(0);
      expect(forgedBrowser.stderr).toContain(
        "browser-smoke evidence does not prove",
      );
      await writeFile(
        join(evidenceDirectory, "browser-smoke.json"),
        browserSmokeRecord,
      );

      const forgedInput = structuredClone(exactInput);
      const forgedCommandEvidence = forgedInput.checks
        .flatMap((check) => check.evidence)
        .find((item) => item.type === "command");
      if (!forgedCommandEvidence) throw new Error("Missing command evidence.");
      const forgedCommandRecord = JSON.parse(commandArtifacts[0][1]);
      forgedCommandRecord.command = ["true"];
      const forgedCommandContents = `${JSON.stringify(
        forgedCommandRecord,
        null,
        2,
      )}\n`;
      forgedCommandEvidence.sha256 = createHash("sha256")
        .update(forgedCommandContents)
        .digest("hex");
      await Promise.all([
        writeFile(
          join(evidenceDirectory, forgedCommandEvidence.artifactPath ?? ""),
          forgedCommandContents,
        ),
        writeFile(forgedInputPath, JSON.stringify(forgedInput), "utf8"),
      ]);
      const forgedCommand = spawnSync(
        process.execPath,
        [scriptPath, "--input", forgedInputPath],
        { cwd: repositoryDirectory, encoding: "utf8" },
      );
      expect(forgedCommand.status).not.toBe(0);
      expect(forgedCommand.stderr).toContain(
        "command evidence log does not match",
      );

      await writeFile(
        join(evidenceDirectory, "fixture-evidence.log"),
        "tampered after attestation\n",
      );
      const tamperedArtifact = spawnSync(
        process.execPath,
        [scriptPath, "--input", passInputPath],
        { cwd: repositoryDirectory, encoding: "utf8" },
      );
      expect(tamperedArtifact.status).not.toBe(0);
      expect(tamperedArtifact.stderr).toContain("SHA-256 mismatch");

      const missingInput = spawnSync(process.execPath, [scriptPath], {
        cwd: repositoryDirectory,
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
        { cwd: repositoryDirectory, encoding: "utf8" },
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
  }, 15_000);

  it("runs the CLI entrypoint through a filesystem alias instead of silently succeeding", async () => {
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "ghostwell-judge-first-alias-"),
    );
    const scriptPath = join(
      process.cwd(),
      "scripts/qa/judge-first-release-gate.mjs",
    );
    const aliasPath = join(temporaryDirectory, "judge-first-alias.mjs");

    try {
      await symlink(scriptPath, aliasPath);
      const result = spawnSync(process.execPath, [aliasPath], {
        cwd: process.cwd(),
        encoding: "utf8",
      });

      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain("--input is required");
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });

  it("rejects evidence roots that overlap the repository in either direction", async () => {
    const scriptPath = join(
      process.cwd(),
      "scripts/qa/judge-first-release-gate.mjs",
    );
    for (const evidenceRoot of [process.cwd(), dirname(process.cwd())]) {
      const result = spawnSync(
        process.execPath,
        [
          scriptPath,
          "--input",
          join(process.cwd(), "package.json"),
          "--evidence-root",
          evidenceRoot,
        ],
        { cwd: process.cwd(), encoding: "utf8" },
      );

      expect(result.status).not.toBe(0);
      expect(result.stderr).toMatch(/outside|overlap/i);
    }
  });

  it("requires the release input itself to live beneath the external evidence root", async () => {
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "ghostwell-evidence-input-boundary-"),
    );
    const inputDirectory = join(temporaryDirectory, "input");
    const evidenceDirectory = join(temporaryDirectory, "evidence");
    const inputPath = join(inputDirectory, "input.json");
    const scriptPath = join(
      process.cwd(),
      "scripts/qa/judge-first-release-gate.mjs",
    );
    try {
      await Promise.all([
        mkdir(inputDirectory, { recursive: true }),
        mkdir(evidenceDirectory, { recursive: true }),
      ]);
      await writeFile(inputPath, "{}\n", "utf8");
      const result = spawnSync(
        process.execPath,
        [
          scriptPath,
          "--input",
          inputPath,
          "--evidence-root",
          evidenceDirectory,
        ],
        { cwd: process.cwd(), encoding: "utf8" },
      );

      expect(result.status).not.toBe(0);
      expect(result.stderr).toMatch(/input.*evidence root/i);
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });
});
