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
const V1_VIDEO_ARTIFACT = "submission/GhostWell-AI-Demo.mp4";
const V1_VIDEO_SHA256 =
  "533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6";

type Evidence = {
  candidateSha: string;
  timestamp: string;
  type: string;
  detail: string;
  artifactPath?: string;
  sha256?: string;
  reviewerId?: string;
  score?: number;
  categoryScores?: Record<string, number>;
  p0Count?: number;
};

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
  return {
    candidateSha: CANDIDATE_SHA,
    timestamp: FRESH_TIMESTAMP,
    type: "command",
    detail: "npm test: 243 tests passed",
    ...overrides,
  };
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
        type: "independent-review",
        detail:
          "Five-second review artifact docs/visual-reviews/candidate/comprehension.md identifies the problem, product, and trust boundary.",
      }),
    ],
    "truthful-worked-case-cta": [
      evidence({
        type: "browser-smoke",
        detail:
          'Browser smoke on the homepage verified "View a worked case" and "Synthetic, generalized demonstration".',
      }),
    ],
    "responsive-hero-crop": [
      evidence({
        type: "screenshot",
        detail:
          "Screenshot artifacts screenshots/judge-first/home-desktop.png and screenshots/judge-first/home-mobile.png preserve the evidence ring in desktop and mobile crops.",
      }),
    ],
    "coordinate-safety": [
      evidence({
        detail:
          "npm test -- tests/data/cases.test.ts passed; output confirms no public coordinates.",
      }),
    ],
    "authorization-mission-integrity": [
      evidence({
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
    ],
    "format-lint-type": [
      evidence({
        detail:
          "npm run format:check passed; npm run lint passed; npm run typecheck passed.",
      }),
    ],
    "unit-integration": [
      evidence({ detail: "npm test passed: 35 files / 243 tests." }),
    ],
    "browser-e2e": [
      evidence({ detail: "npm run test:e2e passed: 62 browser tests." }),
    ],
    "rendered-routes": [
      evidence({ detail: "npm run test:rendered passed: 16 rendered routes." }),
    ],
    "production-build": [
      evidence({ detail: "npm run build passed for the exact candidate." }),
    ],
    "accessibility-reflow": [
      evidence({
        detail:
          "npm run test:e2e -- tests/e2e/presentation-layout.spec.ts passed accessibility and reflow checks.",
      }),
      evidence({
        type: "screenshot",
        detail:
          "Screenshot artifact screenshots/judge-first/home-195px.png shows 195 CSS px reflow with no horizontal overflow.",
      }),
    ],
    "claims-provenance": [
      evidence({
        detail:
          "npm test -- tests/guardrails/public-copy.test.ts passed the prohibited claims and provenance checks.",
      }),
    ],
    "metadata-discovery": [
      evidence({
        detail:
          "npm test -- tests/discovery/metadata.test.ts passed metadata, JSON-LD, sitemap, robots, llms.txt, and AI summary checks.",
      }),
    ],
    "secret-scan": [
      evidence({
        detail:
          "Repository secret scan command completed against tracked files and history with 0 findings.",
      }),
    ],
    "candidate-signed-out-smoke": [
      evidence({
        type: "browser-smoke",
        detail:
          "Signed-out browser smoke passed at https://candidate.example for homepage, /present, /case/gw-strong-candidate, and /health; authorization and mission boundaries remained gated.",
      }),
    ],
    "independent-visual-review": [
      evidence({
        type: "independent-review",
        detail:
          "Same-SHA candidate review artifact docs/visual-reviews/candidate/review.md reports no baseline regression.",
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
        sha256: V1_VIDEO_SHA256,
      }),
      evidence({
        type: "command",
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
    expect(Object.keys(gate.JUDGE_FIRST_EVIDENCE_REQUIREMENTS)).toEqual(
      gate.EXPECTED_JUDGE_FIRST_CHECK_IDS,
    );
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
    expect(markdown).toContain(`artifact=${V1_VIDEO_ARTIFACT}`);
    expect(markdown).toContain(`sha256=${V1_VIDEO_SHA256}`);
    expect(markdown).toContain("reviewer=independent-reviewer-a");
    expect(markdown).toContain("score=94/100");
    expect(markdown).toContain("minimum-category=9/10");
    expect(markdown).toContain("P0=0");
    expect(markdown).not.toContain("undefined");
    expect(
      report.checks.find(
        ({ id }: { id: string }) => id === "independent-visual-review",
      )?.evidence[0],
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
    visualReview.evidence[0] = {
      ...visualReview.evidence[0],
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
      ).toThrow(/V1 retention.*exact artifactPath and sha256/i);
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
        artifactPath: "submission/GhostWell-AI-Demo-v2.mp4",
        sha256: "c".repeat(64),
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
