#!/usr/bin/env node

import { execFile as execFileCallback } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";

const execFile = promisify(execFileCallback);

export const JUDGE_FIRST_SCHEMA_VERSION =
  "ghostwell-judge-first-release-gate-v1";
export const IMMUTABLE_FALLBACK_SHA =
  "66d6540476bf8f4105db77b29c91bf2df3a8105c";
export const V1_RETAINED_DECISION = "V1_RETAINED_NATURAL_VOICE_UNAVAILABLE";
export const V2_REPLACEMENT_DECISION = "V2_REPLACEMENT_MATERIALLY_SUPERIOR";
export const V1_VIDEO_ARTIFACT_PATH = "submission/GhostWell-AI-Demo.mp4";
export const V1_VIDEO_SHA256 =
  "533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6";
export const EVIDENCE_FRESHNESS_WINDOW_MS = 24 * 60 * 60 * 1000;
export const EVIDENCE_FUTURE_TOLERANCE_MS = 5 * 60 * 1000;

export const EXPECTED_JUDGE_FIRST_CHECK_IDS = Object.freeze([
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

export const ALLOWED_EVIDENCE_TYPES = Object.freeze([
  "artifact",
  "browser-smoke",
  "command",
  "decision-record",
  "independent-review",
  "media-attestation",
  "screenshot",
]);
export const VISUAL_REVIEW_CATEGORY_IDS = Object.freeze([
  "immediateComprehension",
  "originalityArtDirection",
  "typographyHierarchy",
  "compositionWhitespace",
  "evidenceSemantics",
  "interactionMotion",
  "productCompleteness",
  "responsiveAccessibility",
  "videoReadiness",
  "restraintCredibility",
]);

function evidenceRequirement(label, types, detailAllOf, detailAnyOf = []) {
  return Object.freeze({
    label,
    types: Object.freeze(types),
    detailAllOf: Object.freeze(detailAllOf),
    detailAnyOf: Object.freeze(
      detailAnyOf.map((alternatives) => Object.freeze(alternatives)),
    ),
  });
}

export const JUDGE_FIRST_EVIDENCE_REQUIREMENTS = Object.freeze({
  "hero-conceptual-label": Object.freeze([
    evidenceRequirement(
      "hero screenshot",
      ["screenshot"],
      ["conceptual illustration"],
      [[".png", ".webp", ".avif"]],
    ),
  ]),
  "first-viewport-comprehension": Object.freeze([
    evidenceRequirement(
      "five-second independent-review",
      ["independent-review"],
      ["problem", "product", "trust", "review artifact"],
      [["five-second", "5-second", "five second", "5 second"]],
    ),
  ]),
  "truthful-worked-case-cta": Object.freeze([
    evidenceRequirement(
      "browser-smoke",
      ["browser-smoke"],
      ["view a worked case", "synthetic, generalized demonstration"],
    ),
  ]),
  "responsive-hero-crop": Object.freeze([
    evidenceRequirement(
      "responsive crop screenshot",
      ["screenshot"],
      ["desktop", "mobile", "evidence ring"],
      [[".png", ".webp", ".avif"]],
    ),
  ]),
  "coordinate-safety": Object.freeze([
    evidenceRequirement(
      "coordinate-safety command",
      ["command"],
      [
        "npm test --",
        "tests/data/cases.test.ts",
        "no public coordinates",
        "passed",
      ],
    ),
  ]),
  "authorization-mission-integrity": Object.freeze([
    evidenceRequirement(
      "authorization and mission command",
      ["command"],
      [
        "npm run test:e2e",
        "tests/e2e/presentation-layout.spec.ts",
        "authorization",
        "mission",
        "passed",
      ],
    ),
  ]),
  "recorded-live-clarity": Object.freeze([
    evidenceRequirement(
      "Recorded Demo and Live browser-smoke",
      ["browser-smoke"],
      ["recorded demo", "live", "unambiguous"],
    ),
  ]),
  "format-lint-type": Object.freeze([
    evidenceRequirement(
      "format command",
      ["command"],
      ["npm run format:check", "passed"],
    ),
    evidenceRequirement(
      "lint command",
      ["command"],
      ["npm run lint", "passed"],
    ),
    evidenceRequirement(
      "typecheck command",
      ["command"],
      ["npm run typecheck", "passed"],
    ),
  ]),
  "unit-integration": Object.freeze([
    evidenceRequirement(
      "unit/integration command",
      ["command"],
      ["npm test", "passed"],
    ),
  ]),
  "browser-e2e": Object.freeze([
    evidenceRequirement(
      "browser E2E command",
      ["command"],
      ["npm run test:e2e", "passed"],
    ),
  ]),
  "rendered-routes": Object.freeze([
    evidenceRequirement(
      "rendered-route command",
      ["command"],
      ["npm run test:rendered", "passed"],
    ),
  ]),
  "production-build": Object.freeze([
    evidenceRequirement(
      "production-build command",
      ["command"],
      ["npm run build", "passed"],
    ),
  ]),
  "accessibility-reflow": Object.freeze([
    evidenceRequirement(
      "accessibility/reflow command",
      ["command"],
      ["npm run test:e2e", "accessibility", "reflow", "passed"],
    ),
    evidenceRequirement(
      "screenshot or independent-review",
      ["screenshot", "independent-review"],
      ["195 css px", "reflow", "no horizontal overflow"],
    ),
  ]),
  "claims-provenance": Object.freeze([
    evidenceRequirement(
      "claims/provenance command",
      ["command"],
      [
        "npm test --",
        "tests/guardrails/public-copy.test.ts",
        "prohibited claims",
        "provenance",
        "passed",
      ],
    ),
  ]),
  "metadata-discovery": Object.freeze([
    evidenceRequirement(
      "metadata/discovery command",
      ["command"],
      [
        "npm test --",
        "tests/discovery/metadata.test.ts",
        "metadata",
        "json-ld",
        "sitemap",
        "robots",
        "llms.txt",
        "ai summary",
        "passed",
      ],
    ),
  ]),
  "secret-scan": Object.freeze([
    evidenceRequirement(
      "secret-scan command",
      ["command"],
      ["secret scan", "tracked files", "0 findings"],
    ),
  ]),
  "candidate-signed-out-smoke": Object.freeze([
    evidenceRequirement(
      "signed-out browser-smoke",
      ["browser-smoke"],
      [
        "signed-out",
        "https://",
        "homepage",
        "/present",
        "/case/",
        "/health",
        "authorization",
        "mission",
        "passed",
      ],
    ),
  ]),
  "independent-visual-review": Object.freeze([
    evidenceRequirement(
      "independent-review",
      ["independent-review"],
      ["same-sha candidate", "review artifact", "no baseline regression"],
    ),
  ]),
  // The video gate has decision-specific evidence contracts below: V1 retention
  // and V2 replacement intentionally require different evidence sets.
  "video-replacement": Object.freeze([]),
});

const SHA_PATTERN = /^[0-9a-f]{40}$/;
const SHA256_PATTERN = /^[0-9a-f]{64}$/;
const SCORE_DIMENSIONS = Object.freeze([
  "naturalness",
  "comprehension",
  "pacing",
  "emotionalCredibility",
]);
const allowedEvidenceTypes = new Set(ALLOWED_EVIDENCE_TYPES);
const expectedCheckIds = new Set(EXPECTED_JUDGE_FIRST_CHECK_IDS);

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function nonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function canonicalTimestamp(value, label) {
  if (!nonEmptyString(value)) {
    throw new Error(`${label} must be a non-empty ISO timestamp.`);
  }
  const epoch = Date.parse(value);
  if (!Number.isFinite(epoch) || new Date(epoch).toISOString() !== value) {
    throw new Error(`${label} must be a canonical ISO timestamp.`);
  }
  return epoch;
}

function assertFullSha(value, label) {
  if (!SHA_PATTERN.test(String(value))) {
    throw new Error(`${label} must be a full lowercase Git SHA.`);
  }
}

function normalizeEvidence(checkId, evidenceItems, candidateSha, nowEpoch) {
  if (!Array.isArray(evidenceItems) || evidenceItems.length === 0) {
    throw new Error(`${checkId} evidence must contain at least one item.`);
  }

  return evidenceItems.map((item, index) => {
    const label = `${checkId} evidence item ${index + 1}`;
    if (!isObject(item)) {
      throw new Error(`${label} must be an object.`);
    }
    if (item.candidateSha !== candidateSha) {
      throw new Error(`${label} has evidence for a mismatched candidate SHA.`);
    }
    const timestampEpoch = canonicalTimestamp(
      item.timestamp,
      `${label} timestamp`,
    );
    if (timestampEpoch < nowEpoch - EVIDENCE_FRESHNESS_WINDOW_MS) {
      throw new Error(
        `${label} is stale; evidence must be no older than 24 hours.`,
      );
    }
    if (timestampEpoch > nowEpoch + EVIDENCE_FUTURE_TOLERANCE_MS) {
      throw new Error(`${label} has a future evidence timestamp.`);
    }
    if (!allowedEvidenceTypes.has(item.type)) {
      throw new Error(`${label} has an unknown evidence type.`);
    }
    if (!nonEmptyString(item.detail)) {
      throw new Error(`${label} must contain artifact or command detail.`);
    }
    const normalized = {
      candidateSha: item.candidateSha,
      timestamp: item.timestamp,
      type: item.type,
      detail: item.detail.trim(),
    };
    for (const field of [
      "artifactPath",
      "sha256",
      "reviewerId",
      "score",
      "categoryScores",
      "p0Count",
    ]) {
      if (item[field] !== undefined) normalized[field] = item[field];
    }
    return normalized;
  });
}

function normalizedDetailIncludes(detail, marker) {
  return detail.toLocaleLowerCase("en-US").includes(marker);
}

function matchesEvidenceRequirement(item, requirement) {
  if (!requirement.types.includes(item.type)) return false;
  if (
    !requirement.detailAllOf.every((marker) =>
      normalizedDetailIncludes(item.detail, marker),
    )
  ) {
    return false;
  }
  return requirement.detailAnyOf.every((alternatives) =>
    alternatives.some((marker) =>
      normalizedDetailIncludes(item.detail, marker),
    ),
  );
}

function assertIndependentVisualReview(evidence) {
  const [reviewRequirement] =
    JUDGE_FIRST_EVIDENCE_REQUIREMENTS["independent-visual-review"];
  const review = evidence.find((item) =>
    matchesEvidenceRequirement(item, reviewRequirement),
  );
  if (!review) return;

  if (!nonEmptyString(review.reviewerId)) {
    throw new Error(
      "independent-visual-review PASS requires reviewer identity in reviewerId.",
    );
  }
  if (
    !Number.isFinite(review.score) ||
    review.score < 92 ||
    review.score > 100
  ) {
    throw new Error("independent-visual-review PASS requires score >= 92/100.");
  }
  if (
    !isObject(review.categoryScores) ||
    Object.keys(review.categoryScores).length !==
      VISUAL_REVIEW_CATEGORY_IDS.length ||
    !VISUAL_REVIEW_CATEGORY_IDS.every((category) =>
      Object.hasOwn(review.categoryScores, category),
    )
  ) {
    throw new Error(
      "independent-visual-review PASS requires all ten scorecard categories.",
    );
  }
  const categoryScores = VISUAL_REVIEW_CATEGORY_IDS.map(
    (category) => review.categoryScores[category],
  );
  if (
    categoryScores.some(
      (categoryScore) =>
        !Number.isFinite(categoryScore) ||
        categoryScore < 8 ||
        categoryScore > 10,
    )
  ) {
    throw new Error(
      "independent-visual-review PASS requires every category >= 8/10.",
    );
  }
  const computedScore = categoryScores.reduce(
    (total, categoryScore) => total + categoryScore,
    0,
  );
  if (review.score !== computedScore) {
    throw new Error(
      "independent-visual-review PASS score must equal the ten category scores.",
    );
  }
  if (!Number.isInteger(review.p0Count) || review.p0Count !== 0) {
    throw new Error(
      "independent-visual-review PASS requires no P0 findings (p0Count must be 0).",
    );
  }
}

function assertGateSpecificEvidence(checkId, evidence) {
  const requirements = JUDGE_FIRST_EVIDENCE_REQUIREMENTS[checkId];
  if (!requirements) {
    throw new Error(`No evidence contract is defined for ${checkId}.`);
  }
  if (
    evidence.some(
      ({ detail }) =>
        normalizedDetailIncludes(detail, "pending:") ||
        normalizedDetailIncludes(detail, "replace_with"),
    )
  ) {
    throw new Error(
      `${checkId} PASS cannot use pending or replacement-placeholder evidence.`,
    );
  }
  for (const requirement of requirements) {
    if (
      !evidence.some((item) => matchesEvidenceRequirement(item, requirement))
    ) {
      const types = requirement.types.join(" or ");
      const markers = [
        ...requirement.detailAllOf,
        ...requirement.detailAnyOf.map((alternatives) =>
          alternatives.join(" or "),
        ),
      ].join(", ");
      throw new Error(
        `${checkId} PASS requires ${requirement.label} (${types}) evidence with detail markers: ${markers}.`,
      );
    }
  }
  if (checkId === "independent-visual-review") {
    assertIndependentVisualReview(evidence);
  }
}

function scoreObject(value, label) {
  if (!isObject(value)) {
    throw new Error(`${label} scores are missing.`);
  }
  return Object.fromEntries(
    SCORE_DIMENSIONS.map((dimension) => {
      const score = value[dimension];
      if (!Number.isFinite(score) || score < 1 || score > 5) {
        throw new Error(`${label} ${dimension} score must be between 1 and 5.`);
      }
      return [dimension, score];
    }),
  );
}

function normalizeMaterialSuperiority(value, evidence) {
  const failure = () => {
    throw new Error(
      "V2 replacement requires complete material-superiority evidence.",
    );
  };
  if (!isObject(value)) failure();
  if (
    !isObject(value.narrationProvenance) ||
    value.candidateArtifact !== "submission/GhostWell-AI-Demo-v2.mp4" ||
    !SHA256_PATTERN.test(String(value.candidateSha256)) ||
    value.bothReviewersPreferV2 !== true ||
    value.technicalSafetyPassed !== true ||
    !Array.isArray(value.reviewers) ||
    value.reviewers.length !== 2
  ) {
    failure();
  }

  const narrationProvenance = value.narrationProvenance;
  if (
    !nonEmptyString(narrationProvenance.narratorId) ||
    !nonEmptyString(narrationProvenance.consentArtifact) ||
    !SHA256_PATTERN.test(String(narrationProvenance.sourceMasterSha256))
  ) {
    failure();
  }
  try {
    canonicalTimestamp(
      narrationProvenance.recordedAt,
      "Human narration recording timestamp",
    );
  } catch {
    failure();
  }
  const narrationAttested = evidence.some(
    ({ type, detail }) =>
      type === "artifact" &&
      detail.includes(narrationProvenance.consentArtifact) &&
      detail.includes(narrationProvenance.sourceMasterSha256),
  );
  if (!narrationAttested) failure();

  const reviewerIds = new Set();
  let scoreDeltaTotal = 0;
  const reviewers = value.reviewers.map((reviewer) => {
    if (!isObject(reviewer) || !nonEmptyString(reviewer.id)) failure();
    if (reviewerIds.has(reviewer.id)) failure();
    reviewerIds.add(reviewer.id);
    if (reviewer.prefersV2 !== true || reviewer.recall !== 3) failure();

    let v1Scores;
    let v2Scores;
    try {
      v1Scores = scoreObject(reviewer.v1Scores, reviewer.id);
      v2Scores = scoreObject(reviewer.v2Scores, reviewer.id);
    } catch {
      failure();
    }
    for (const dimension of SCORE_DIMENSIONS) {
      if (
        v2Scores[dimension] < 4 ||
        v2Scores[dimension] < v1Scores[dimension]
      ) {
        failure();
      }
      scoreDeltaTotal += v2Scores[dimension] - v1Scores[dimension];
    }
    return {
      id: reviewer.id.trim(),
      v1Scores,
      v2Scores,
      recall: reviewer.recall,
      prefersV2: true,
    };
  });

  const aggregateDelta = scoreDeltaTotal / (reviewers.length * 4);
  if (aggregateDelta < 0.5) failure();
  const independentReviewsAttested = reviewers.every(({ id }) =>
    evidence.some(
      ({ type, detail }) =>
        type === "independent-review" && detail.includes(id),
    ),
  );
  if (!independentReviewsAttested) failure();
  const expectedArtifactAttestation = evidence.some(
    ({ type, artifactPath, sha256 }) =>
      type === "media-attestation" &&
      artifactPath === value.candidateArtifact &&
      sha256 === value.candidateSha256,
  );
  if (!expectedArtifactAttestation) failure();

  return {
    narrationProvenance: {
      narratorId: narrationProvenance.narratorId.trim(),
      consentArtifact: narrationProvenance.consentArtifact.trim(),
      recordedAt: narrationProvenance.recordedAt,
      sourceMasterSha256: narrationProvenance.sourceMasterSha256,
    },
    candidateArtifact: value.candidateArtifact,
    candidateSha256: value.candidateSha256,
    bothReviewersPreferV2: true,
    reviewers,
    aggregateDelta,
    technicalSafetyPassed: true,
  };
}

function normalizeVideoDecision(check, evidence) {
  if (check.status !== "PASS") return {};

  if (check.decisionToken === V1_RETAINED_DECISION) {
    const v1Attested = evidence.some(
      ({ type, artifactPath, sha256 }) =>
        type === "media-attestation" &&
        artifactPath === V1_VIDEO_ARTIFACT_PATH &&
        sha256 === V1_VIDEO_SHA256,
    );
    if (!v1Attested) {
      throw new Error(
        `V1 retention requires media evidence with exact artifactPath and sha256: ${V1_VIDEO_ARTIFACT_PATH} at ${V1_VIDEO_SHA256}.`,
      );
    }
    const v2AbsenceProved = evidence.some(
      ({ type, detail }) =>
        type === "command" &&
        normalizedDetailIncludes(detail, "candidate-bound") &&
        normalizedDetailIncludes(
          detail,
          "test ! -e submission/ghostwell-ai-demo-v2.mp4",
        ) &&
        normalizedDetailIncludes(detail, "exited 0") &&
        normalizedDetailIncludes(detail, "absent"),
    );
    if (!v2AbsenceProved) {
      throw new Error(
        "V1 retention requires a candidate-bound command proving submission/GhostWell-AI-Demo-v2.mp4 is absent.",
      );
    }
    const decisionRecorded = evidence.some(
      ({ type, detail }) =>
        type === "decision-record" &&
        detail.includes(V1_RETAINED_DECISION) &&
        normalizedDetailIncludes(
          detail,
          "eligible natural human narration is unavailable",
        ),
    );
    if (!decisionRecorded) {
      throw new Error(
        "V1 retention requires a decision-record proving V1_RETAINED_NATURAL_VOICE_UNAVAILABLE because eligible natural human narration is unavailable.",
      );
    }
    if (check.materialSuperiority !== undefined) {
      throw new Error(
        "V1 retention cannot include a V2 material-superiority claim.",
      );
    }
    return { decisionToken: V1_RETAINED_DECISION };
  }

  if (check.decisionToken === V2_REPLACEMENT_DECISION) {
    return {
      decisionToken: V2_REPLACEMENT_DECISION,
      materialSuperiority: normalizeMaterialSuperiority(
        check.materialSuperiority,
        evidence,
      ),
    };
  }

  throw new Error(
    "PASS for video-replacement requires a valid explicit video decision token.",
  );
}

function normalizeCheck(check, candidateSha, nowEpoch) {
  if (!isObject(check)) {
    throw new Error("Each release check must be an object.");
  }
  if (check.status !== "PASS" && check.status !== "FAIL") {
    throw new Error(
      `${String(check.id)} supports only PASS or FAIL; accepted-risk status is forbidden.`,
    );
  }
  const evidence = normalizeEvidence(
    check.id,
    check.evidence,
    candidateSha,
    nowEpoch,
  );
  if (check.status === "PASS") {
    assertGateSpecificEvidence(check.id, evidence);
  }
  const videoDecision =
    check.id === "video-replacement"
      ? normalizeVideoDecision(check, evidence)
      : {};
  return {
    id: check.id,
    status: check.status,
    evidence,
    ...videoDecision,
  };
}

export function buildJudgeFirstReleaseReport(input, options = {}) {
  if (!isObject(input)) {
    throw new Error("Judge-first release input must be an object.");
  }
  if (input.schemaVersion !== JUDGE_FIRST_SCHEMA_VERSION) {
    throw new Error(`Schema version must be ${JUDGE_FIRST_SCHEMA_VERSION}.`);
  }
  assertFullSha(input.candidateSha, "candidateSha");
  const headSha = options.headSha;
  assertFullSha(headSha, "repository HEAD");
  if (input.candidateSha !== headSha) {
    throw new Error(
      `Candidate SHA ${input.candidateSha} does not equal repository HEAD ${headSha}.`,
    );
  }
  if (input.immutableFallbackSha !== IMMUTABLE_FALLBACK_SHA) {
    throw new Error(
      `The immutable fallback must be ${IMMUTABLE_FALLBACK_SHA}.`,
    );
  }

  const nowValue = options.now ?? new Date().toISOString();
  const nowEpoch = canonicalTimestamp(nowValue, "Current time");
  const generatedAtEpoch = canonicalTimestamp(input.generatedAt, "generatedAt");
  if (generatedAtEpoch > nowEpoch + EVIDENCE_FUTURE_TOLERANCE_MS) {
    throw new Error("generatedAt cannot be in the future.");
  }

  if (!Array.isArray(input.checks)) {
    throw new Error("checks must be an array.");
  }
  const suppliedById = new Map();
  for (const check of input.checks) {
    if (!isObject(check)) {
      throw new Error("Each release check must be an object.");
    }
    if (!expectedCheckIds.has(check.id)) {
      throw new Error(`Unknown release check: ${String(check.id)}.`);
    }
    if (suppliedById.has(check.id)) {
      throw new Error(`Duplicate release check: ${check.id}.`);
    }
    suppliedById.set(check.id, check);
  }
  const missing = EXPECTED_JUDGE_FIRST_CHECK_IDS.filter(
    (id) => !suppliedById.has(id),
  );
  if (missing.length > 0) {
    throw new Error(`Missing release check: ${missing.join(", ")}.`);
  }

  const checks = EXPECTED_JUDGE_FIRST_CHECK_IDS.map((id) =>
    normalizeCheck(suppliedById.get(id), input.candidateSha, nowEpoch),
  );
  const passed = checks.filter(({ status }) => status === "PASS").length;
  const failed = checks.length - passed;

  return {
    schemaVersion: JUDGE_FIRST_SCHEMA_VERSION,
    candidateSha: input.candidateSha,
    immutableFallbackSha: IMMUTABLE_FALLBACK_SHA,
    generatedAt: input.generatedAt,
    overallStatus: failed === 0 ? "PASS" : "FAIL",
    fallbackDecision:
      failed === 0
        ? "EXACT_CANDIDATE_ELIGIBLE_FOR_RELEASE_DECISION"
        : "RETAIN_IMMUTABLE_BASELINE",
    evidenceFreshness: {
      maximumAgeHours: EVIDENCE_FRESHNESS_WINDOW_MS / (60 * 60 * 1000),
      futureToleranceMinutes: EVIDENCE_FUTURE_TOLERANCE_MS / (60 * 1000),
    },
    summary: { total: checks.length, passed, failed },
    checks,
  };
}

export function renderJudgeFirstReleaseJson(report) {
  return `${JSON.stringify(report, null, 2)}\n`;
}

function markdownCell(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", " ");
}

function renderEvidenceMarkdown(item) {
  const annotations = [];
  if (nonEmptyString(item.artifactPath)) {
    annotations.push(`artifact=${item.artifactPath}`);
  }
  if (nonEmptyString(item.sha256)) {
    annotations.push(`sha256=${item.sha256}`);
  }
  if (nonEmptyString(item.reviewerId)) {
    annotations.push(`reviewer=${item.reviewerId}`);
  }
  if (Number.isFinite(item.score)) {
    annotations.push(`score=${item.score}/100`);
  }
  if (isObject(item.categoryScores)) {
    const categoryScores = VISUAL_REVIEW_CATEGORY_IDS.map(
      (category) => item.categoryScores[category],
    );
    if (categoryScores.every(Number.isFinite)) {
      annotations.push(`minimum-category=${Math.min(...categoryScores)}/10`);
    }
  }
  if (Number.isInteger(item.p0Count)) {
    annotations.push(`P0=${item.p0Count}`);
  }
  const annotation =
    annotations.length > 0 ? ` [${annotations.join("; ")}]` : "";
  return `${markdownCell(item.type)} @ ${markdownCell(item.timestamp)} — ${markdownCell(item.detail)}${markdownCell(annotation)}`;
}

export function renderJudgeFirstReleaseMarkdown(report) {
  const lines = [
    "# GhostWell Judge-First Release Report",
    "",
    `Exact candidate: \`${report.candidateSha}\``,
    "",
    `Immutable fallback: \`${report.immutableFallbackSha}\``,
    "",
    `Generated: ${report.generatedAt}`,
    "",
    `Overall status: **${report.overallStatus}**`,
    "",
    `Fallback decision: **${report.fallbackDecision}**`,
    "",
    `Summary: ${report.summary.passed}/${report.summary.total} passed; ${report.summary.failed} failed.`,
    "",
    "| Check | Status | Evidence |",
    "| --- | --- | --- |",
  ];

  for (const check of report.checks) {
    const evidence = check.evidence.map(renderEvidenceMarkdown).join("<br>");
    lines.push(`| ${markdownCell(check.id)} | ${check.status} | ${evidence} |`);
    if (check.id === "video-replacement" && check.decisionToken) {
      lines.push("", `Video decision: \`${check.decisionToken}\``);
    }
  }

  return `${lines.join("\n")}\n`;
}

function argumentValue(argumentsList, name) {
  const index = argumentsList.indexOf(name);
  if (index === -1) return undefined;
  const value = argumentsList[index + 1];
  if (!nonEmptyString(value)) {
    throw new Error(`${name} requires a path.`);
  }
  return value;
}

async function repositoryHead() {
  const { stdout } = await execFile("git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  });
  return stdout.trim();
}

export async function runJudgeFirstReleaseCli(argumentsList) {
  const inputPath = argumentValue(argumentsList, "--input");
  const jsonOutputPath = argumentValue(argumentsList, "--json-out");
  const markdownOutputPath = argumentValue(argumentsList, "--markdown-out");
  if (!inputPath) throw new Error("--input is required.");

  const input = JSON.parse(await readFile(inputPath, "utf8"));
  const report = buildJudgeFirstReleaseReport(input, {
    headSha: await repositoryHead(),
  });
  const json = renderJudgeFirstReleaseJson(report);
  const markdown = renderJudgeFirstReleaseMarkdown(report);

  if (jsonOutputPath) await writeFile(jsonOutputPath, json, "utf8");
  if (markdownOutputPath) {
    await writeFile(markdownOutputPath, markdown, "utf8");
  }
  if (!jsonOutputPath && !markdownOutputPath) {
    process.stdout.write(`${json}\n--- MARKDOWN ---\n\n${markdown}`);
  }
  if (report.overallStatus !== "PASS") process.exitCode = 1;
  return report;
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  runJudgeFirstReleaseCli(process.argv.slice(2)).catch((error) => {
    process.stderr.write(
      `Judge-first release gate failed: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  });
}
