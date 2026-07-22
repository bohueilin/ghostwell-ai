#!/usr/bin/env node

import { execFile as execFileCallback } from "node:child_process";
import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import { readFile, realpath, stat, writeFile } from "node:fs/promises";
import {
  basename,
  dirname,
  isAbsolute,
  relative,
  resolve,
  sep,
} from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const execFile = promisify(execFileCallback);

export const JUDGE_FIRST_SCHEMA_VERSION =
  "ghostwell-judge-first-release-gate-v2";
export const IMMUTABLE_FALLBACK_SHA =
  "66d6540476bf8f4105db77b29c91bf2df3a8105c";
export const V1_RETAINED_DECISION = "V1_RETAINED_NATURAL_VOICE_UNAVAILABLE";
export const V2_REPLACEMENT_DECISION = "V2_REPLACEMENT_MATERIALLY_SUPERIOR";
export const V1_VIDEO_ARTIFACT_PATH = "submission/GhostWell-AI-Demo.mp4";
export const V1_VIDEO_SHA256 =
  "533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6";
export const EVIDENCE_FRESHNESS_WINDOW_MS = 24 * 60 * 60 * 1000;
export const EVIDENCE_FUTURE_TOLERANCE_MS = 5 * 60 * 1000;

const runtimeVerificationReceipt = Symbol("judge-first-runtime-verification");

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
  "capture-manifest",
  "command",
  "decision-record",
  "independent-review",
  "media-attestation",
  "narration-provenance",
  "screenshot",
  "video-review",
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

function evidenceRequirement(
  label,
  types,
  detailAllOf,
  detailAnyOf = [],
  commands = [],
) {
  return Object.freeze({
    label,
    types: Object.freeze(types),
    detailAllOf: Object.freeze(detailAllOf),
    detailAnyOf: Object.freeze(
      detailAnyOf.map((alternatives) => Object.freeze(alternatives)),
    ),
    commands: Object.freeze(
      commands.map((command) => Object.freeze([...command])),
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
      "exact-candidate capture manifest",
      ["capture-manifest"],
      ["exact candidate", "capture manifest"],
    ),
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
    evidenceRequirement(
      "candidate-bound signed-out browser command",
      ["command"],
      ["signed-out", "https", "truthful worked-case cta", "passed"],
      [],
      [["node", "scripts/qa/verify-signed-out-browser-smoke.mjs"]],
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
      [],
      [["npm", "test", "--", "tests/data/cases.test.ts"]],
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
      [],
      [
        [
          "npm",
          "run",
          "test:e2e",
          "--",
          "tests/e2e/presentation-layout.spec.ts",
        ],
      ],
    ),
  ]),
  "recorded-live-clarity": Object.freeze([
    evidenceRequirement(
      "Recorded Demo and Live browser-smoke",
      ["browser-smoke"],
      ["recorded demo", "live", "unambiguous"],
    ),
    evidenceRequirement(
      "candidate-bound signed-out browser command",
      ["command"],
      ["signed-out", "https", "recorded", "live", "passed"],
      [],
      [["node", "scripts/qa/verify-signed-out-browser-smoke.mjs"]],
    ),
  ]),
  "format-lint-type": Object.freeze([
    evidenceRequirement(
      "format command",
      ["command"],
      ["npm run format:check", "passed"],
      [],
      [["npm", "run", "format:check"]],
    ),
    evidenceRequirement(
      "lint command",
      ["command"],
      ["npm run lint", "passed"],
      [],
      [["npm", "run", "lint"]],
    ),
    evidenceRequirement(
      "typecheck command",
      ["command"],
      ["npm run typecheck", "passed"],
      [],
      [["npm", "run", "typecheck"]],
    ),
  ]),
  "unit-integration": Object.freeze([
    evidenceRequirement(
      "unit/integration command",
      ["command"],
      ["npm test", "passed"],
      [],
      [["npm", "test"]],
    ),
  ]),
  "browser-e2e": Object.freeze([
    evidenceRequirement(
      "browser E2E command",
      ["command"],
      ["npm run test:e2e", "passed"],
      [],
      [["npm", "run", "test:e2e"]],
    ),
  ]),
  "rendered-routes": Object.freeze([
    evidenceRequirement(
      "rendered-route command",
      ["command"],
      ["npm run test:rendered", "passed"],
      [],
      [["npm", "run", "test:rendered"]],
    ),
  ]),
  "production-build": Object.freeze([
    evidenceRequirement(
      "production-build command",
      ["command"],
      ["npm run build", "passed"],
      [],
      [["npm", "run", "build"]],
    ),
  ]),
  "accessibility-reflow": Object.freeze([
    evidenceRequirement(
      "accessibility/reflow command",
      ["command"],
      ["npm run test:e2e", "accessibility", "reflow", "passed"],
      [],
      [
        [
          "npm",
          "run",
          "test:e2e",
          "--",
          "tests/e2e/presentation-layout.spec.ts",
        ],
      ],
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
      [],
      [["npm", "test", "--", "tests/guardrails/public-copy.test.ts"]],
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
      [],
      [["npm", "test", "--", "tests/discovery/metadata.test.ts"]],
    ),
  ]),
  "secret-scan": Object.freeze([
    evidenceRequirement(
      "secret-scan command",
      ["command"],
      ["secret scan", "tracked files", "0 findings"],
      [],
      [["node", "scripts/qa/scan-tracked-secrets.mjs"]],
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
    evidenceRequirement(
      "candidate-bound signed-out browser command",
      ["command"],
      [
        "signed-out",
        "https",
        "homepage",
        "/present",
        "/case/",
        "/health",
        "authorization",
        "mission",
        "passed",
      ],
      [],
      [["node", "scripts/qa/verify-signed-out-browser-smoke.mjs"]],
    ),
  ]),
  "independent-visual-review": Object.freeze([
    evidenceRequirement(
      "exact-candidate capture manifest",
      ["capture-manifest"],
      ["exact candidate", "capture manifest"],
    ),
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
const artifactBackedEvidenceTypes = new Set([
  "artifact",
  "browser-smoke",
  "capture-manifest",
  "command",
  "independent-review",
  "media-attestation",
  "narration-provenance",
  "screenshot",
  "video-review",
]);
const evidenceOnlyArtifactTypes = new Set([
  "browser-smoke",
  "capture-manifest",
  "command",
  "independent-review",
  "narration-provenance",
  "screenshot",
  "video-review",
]);
const allowedCommandEnvironmentKeys = new Set(["PLAYWRIGHT_BASE_URL"]);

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

function normalizeArtifactIdentity(item, label) {
  if (!nonEmptyString(item.artifactPath)) {
    throw new Error(`${label} must contain a structured artifactPath.`);
  }
  if (isAbsolute(item.artifactPath)) {
    throw new Error(`${label} artifactPath must be relative.`);
  }
  const pathSegments = item.artifactPath.split(/[\\/]+/);
  if (
    pathSegments.some(
      (segment) => segment.length === 0 || segment === "." || segment === "..",
    )
  ) {
    throw new Error(`${label} artifactPath must not contain traversal.`);
  }
  if (!SHA256_PATTERN.test(String(item.sha256))) {
    throw new Error(`${label} must contain a lowercase SHA-256 value.`);
  }
  if (
    item.artifactScope !== "evidence" &&
    item.artifactScope !== "repository"
  ) {
    throw new Error(`${label} artifactScope must be evidence or repository.`);
  }
  if (
    evidenceOnlyArtifactTypes.has(item.type) &&
    item.artifactScope !== "evidence"
  ) {
    throw new Error(`${label} must reference a fresh evidence artifact.`);
  }
  if (
    item.type === "media-attestation" &&
    item.artifactScope !== "repository"
  ) {
    throw new Error(`${label} media must be verified from the repository.`);
  }

  return {
    artifactPath: item.artifactPath,
    artifactScope: item.artifactScope,
    sha256: item.sha256,
  };
}

function normalizeCommandIdentity(item, label) {
  if (
    !Array.isArray(item.command) ||
    item.command.length === 0 ||
    item.command.some((token) => !nonEmptyString(token))
  ) {
    throw new Error(`${label} must contain a structured command array.`);
  }
  if (!Number.isInteger(item.exitCode) || item.exitCode !== 0) {
    throw new Error(`${label} command exitCode must be exactly 0.`);
  }
  let environment;
  if (item.environment !== undefined) {
    if (
      !isObject(item.environment) ||
      Object.entries(item.environment).some(
        ([key, value]) => !nonEmptyString(key) || !nonEmptyString(value),
      )
    ) {
      throw new Error(`${label} environment must contain string entries.`);
    }
    const unsupportedKeys = Object.keys(item.environment).filter(
      (key) => !allowedCommandEnvironmentKeys.has(key),
    );
    if (unsupportedKeys.length > 0) {
      throw new Error(
        `${label} contains unsupported environment keys: ${unsupportedKeys.join(", ")}.`,
      );
    }
    environment = Object.fromEntries(
      Object.entries(item.environment).sort(([left], [right]) =>
        left.localeCompare(right, "en-US"),
      ),
    );
  }

  return {
    command: item.command.map((token) => token.trim()),
    exitCode: 0,
    ...(environment ? { environment } : {}),
  };
}

function normalizeScreenshotCapture(item, label) {
  if (!isObject(item.capture)) {
    throw new Error(`${label} must contain structured capture metadata.`);
  }
  const { id, route, mode, viewport } = item.capture;
  if (!nonEmptyString(id) || !/^\/[a-z0-9/_-]*$/i.test(String(route))) {
    throw new Error(`${label} capture id and route are invalid.`);
  }
  if (mode !== "viewport" || !isObject(viewport)) {
    throw new Error(`${label} must describe a viewport capture.`);
  }
  const { width, height, deviceScaleFactor } = viewport;
  if (
    !Number.isInteger(width) ||
    width <= 0 ||
    !Number.isInteger(height) ||
    height <= 0 ||
    !Number.isInteger(deviceScaleFactor) ||
    deviceScaleFactor <= 0 ||
    deviceScaleFactor > 4
  ) {
    throw new Error(`${label} capture viewport is invalid.`);
  }
  return {
    capture: {
      id: id.trim(),
      route,
      mode,
      viewport: { width, height, deviceScaleFactor },
    },
  };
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
    if (artifactBackedEvidenceTypes.has(item.type)) {
      Object.assign(normalized, normalizeArtifactIdentity(item, label));
    }
    if (item.type === "command") {
      Object.assign(normalized, normalizeCommandIdentity(item, label));
    }
    if (item.type === "screenshot") {
      Object.assign(normalized, normalizeScreenshotCapture(item, label));
    }
    for (const field of [
      "reviewKind",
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
    requirement.commands.length > 0 &&
    !requirement.commands.some(
      (command) => JSON.stringify(command) === JSON.stringify(item.command),
    )
  ) {
    return false;
  }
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
  const reviewRequirement = JUDGE_FIRST_EVIDENCE_REQUIREMENTS[
    "independent-visual-review"
  ].find(({ types }) => types.includes("independent-review"));
  const review = evidence.find((item) =>
    matchesEvidenceRequirement(item, reviewRequirement),
  );
  if (!review) return;

  if (!nonEmptyString(review.reviewerId)) {
    throw new Error(
      "independent-visual-review PASS requires reviewer identity in reviewerId.",
    );
  }
  if (review.reviewKind !== "visual") {
    throw new Error(
      "independent-visual-review PASS requires reviewKind visual.",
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

export function verifyIndependentVisualReviewArtifact(
  bytes,
  item,
  candidateSha,
  expectedCaptureManifestSha256,
) {
  let record;
  try {
    record = JSON.parse(bytes.toString("utf8"));
  } catch {
    throw new Error("Independent visual-review artifact must be valid JSON.");
  }
  const categoryKeys = isObject(record?.categoryScores)
    ? Object.keys(record.categoryScores)
    : [];
  const categoryScores = VISUAL_REVIEW_CATEGORY_IDS.map(
    (category) => record?.categoryScores?.[category],
  );
  const computedScore = categoryScores.reduce(
    (total, value) => total + (Number.isFinite(value) ? value : 0),
    0,
  );
  let reviewedAtValid = false;
  try {
    canonicalTimestamp(record?.reviewedAt, "Visual-review artifact timestamp");
    reviewedAtValid = record.reviewedAt === item.timestamp;
  } catch {
    reviewedAtValid = false;
  }
  if (
    !isObject(record) ||
    record.schemaVersion !== "ghostwell-independent-visual-review-v1" ||
    item.reviewKind !== "visual" ||
    record.candidateSha !== candidateSha ||
    record.reviewerId !== item.reviewerId ||
    record.score !== item.score ||
    record.p0Count !== item.p0Count ||
    record.p0Count !== 0 ||
    categoryKeys.length !== VISUAL_REVIEW_CATEGORY_IDS.length ||
    !VISUAL_REVIEW_CATEGORY_IDS.every((category) =>
      Object.hasOwn(record.categoryScores ?? {}, category),
    ) ||
    categoryScores.some(
      (value) => !Number.isFinite(value) || value < 8 || value > 10,
    ) ||
    !VISUAL_REVIEW_CATEGORY_IDS.every(
      (category) =>
        record.categoryScores[category] === item.categoryScores?.[category],
    ) ||
    record.score !== computedScore ||
    record.score < 92 ||
    !reviewedAtValid ||
    !isObject(record.baseline) ||
    record.baseline.candidateSha !== IMMUTABLE_FALLBACK_SHA ||
    !Number.isFinite(record.baseline.score) ||
    record.baseline.noRegression !== true ||
    record.score < record.baseline.score ||
    !isObject(record.fiveSecondAssessment) ||
    record.fiveSecondAssessment.passed !== true ||
    !nonEmptyString(record.fiveSecondAssessment.problem) ||
    !nonEmptyString(record.fiveSecondAssessment.product) ||
    !nonEmptyString(record.fiveSecondAssessment.trust) ||
    !SHA256_PATTERN.test(String(expectedCaptureManifestSha256)) ||
    record.captureManifestSha256 !== expectedCaptureManifestSha256
  ) {
    throw new Error(
      "Independent visual-review artifact does not match the candidate, reviewer, scorecard, baseline, capture manifest, or five-second assessment.",
    );
  }

  return Object.freeze({
    schemaVersion: record.schemaVersion,
    reviewerId: record.reviewerId,
    score: record.score,
    p0Count: 0,
    reviewedAt: record.reviewedAt,
    captureManifestSha256: record.captureManifestSha256,
    fiveSecondAssessmentPassed: true,
    noBaselineRegression: true,
  });
}

export function verifyCaptureManifestArtifact(bytes, item, candidateSha) {
  let record;
  try {
    record = JSON.parse(bytes.toString("utf8"));
  } catch {
    throw new Error("Capture manifest artifact must be valid JSON.");
  }
  const expectedCaptures = new Map([
    [
      "home-desktop-1440x1000.png",
      {
        route: "/",
        width: 1440,
        height: 1000,
        deviceScaleFactor: 1,
        pixelWidth: 1440,
        pixelHeight: 1000,
      },
    ],
    [
      "home-mobile-390x844.png",
      {
        route: "/",
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        pixelWidth: 390,
        pixelHeight: 844,
      },
    ],
    [
      "home-reflow-195x422-css-dpr2.png",
      {
        route: "/",
        width: 195,
        height: 422,
        deviceScaleFactor: 2,
        pixelWidth: 390,
        pixelHeight: 844,
      },
    ],
  ]);
  const captures = Array.isArray(record?.captures) ? record.captures : [];
  const captureByFile = new Map();
  for (const capture of captures) {
    if (
      !isObject(capture) ||
      !nonEmptyString(capture.file) ||
      captureByFile.has(capture.file) ||
      capture.candidateSha !== candidateSha ||
      !SHA256_PATTERN.test(String(capture.sha256)) ||
      !isObject(capture.viewport) ||
      !isObject(capture.pixelDimensions)
    ) {
      throw new Error(
        "Capture manifest artifact contains an invalid or duplicate capture.",
      );
    }
    captureByFile.set(capture.file, capture);
  }
  if (
    !isObject(record) ||
    record.schemaVersion !== "ghostwell-exact-candidate-capture-v1" ||
    record.candidateSha !== candidateSha ||
    item.type !== "capture-manifest" ||
    record.captureCount !== captures.length ||
    captures.length < expectedCaptures.size
  ) {
    throw new Error(
      "Capture manifest artifact does not match the exact candidate or capture count.",
    );
  }
  for (const [file, expected] of expectedCaptures) {
    const capture = captureByFile.get(file);
    if (
      !isObject(capture) ||
      capture.route !== expected.route ||
      capture.viewport.width !== expected.width ||
      capture.viewport.height !== expected.height ||
      capture.viewport.deviceScaleFactor !== expected.deviceScaleFactor ||
      capture.pixelDimensions.width !== expected.pixelWidth ||
      capture.pixelDimensions.height !== expected.pixelHeight
    ) {
      throw new Error(
        `Capture manifest artifact is missing exact capture ${file}.`,
      );
    }
  }
  return Object.freeze({
    schemaVersion: record.schemaVersion,
    candidateSha,
    captureCount: captures.length,
    captures: Object.freeze(
      Object.fromEntries(
        [...captureByFile].map(([file, capture]) => [
          file,
          Object.freeze({
            route: capture.route,
            viewport: { ...capture.viewport },
            pixelDimensions: { ...capture.pixelDimensions },
            sha256: capture.sha256,
          }),
        ]),
      ),
    ),
  });
}

export function verifyNarrationProvenanceArtifact(
  bytes,
  item,
  candidateSha,
  materialSuperiority,
) {
  let record;
  try {
    record = JSON.parse(bytes.toString("utf8"));
  } catch {
    throw new Error("Narration provenance artifact must be valid JSON.");
  }
  const expected = materialSuperiority?.narrationProvenance;
  let recordedAtValid = false;
  try {
    canonicalTimestamp(record?.recordedAt, "Narration provenance timestamp");
    recordedAtValid = record.recordedAt === expected?.recordedAt;
  } catch {
    recordedAtValid = false;
  }
  if (
    !isObject(expected) ||
    !isObject(record) ||
    record.schemaVersion !== "ghostwell-narration-provenance-v1" ||
    record.candidateSha !== candidateSha ||
    item.type !== "narration-provenance" ||
    item.artifactPath !== expected.consentArtifact ||
    item.sha256 !== expected.consentSha256 ||
    record.narratorId !== expected.narratorId ||
    record.consentGiven !== true ||
    !recordedAtValid ||
    record.sourceMasterSha256 !== expected.sourceMasterSha256 ||
    record.candidateArtifact !== materialSuperiority.candidateArtifact ||
    record.candidateSha256 !== materialSuperiority.candidateSha256
  ) {
    throw new Error(
      "Narration provenance artifact does not match the candidate, consent, narrator, source master, or V2 media identity.",
    );
  }
  return Object.freeze({
    schemaVersion: record.schemaVersion,
    narratorId: record.narratorId,
    consentGiven: true,
    recordedAt: record.recordedAt,
    sourceMasterSha256: record.sourceMasterSha256,
  });
}

export function verifyVideoComparisonReviewArtifact(
  bytes,
  item,
  candidateSha,
  materialSuperiority,
) {
  let record;
  try {
    record = JSON.parse(bytes.toString("utf8"));
  } catch {
    throw new Error("Video comparison review artifact must be valid JSON.");
  }
  const expected = materialSuperiority?.reviewers?.find(
    ({ artifactPath, artifactSha256 }) =>
      artifactPath === item.artifactPath && artifactSha256 === item.sha256,
  );
  let reviewedAtValid = false;
  try {
    canonicalTimestamp(record?.reviewedAt, "Video review timestamp");
    reviewedAtValid = record.reviewedAt === item.timestamp;
  } catch {
    reviewedAtValid = false;
  }
  if (
    !isObject(expected) ||
    !isObject(record) ||
    record.schemaVersion !== "ghostwell-video-comparison-review-v1" ||
    record.candidateSha !== candidateSha ||
    item.type !== "video-review" ||
    record.reviewerId !== expected.id ||
    !reviewedAtValid ||
    JSON.stringify(record.v1Scores) !== JSON.stringify(expected.v1Scores) ||
    JSON.stringify(record.v2Scores) !== JSON.stringify(expected.v2Scores) ||
    record.recall !== expected.recall ||
    record.prefersV2 !== true
  ) {
    throw new Error(
      "Video comparison review artifact does not match the candidate, reviewer, scores, recall, or preference.",
    );
  }
  return Object.freeze({
    schemaVersion: record.schemaVersion,
    reviewerId: record.reviewerId,
    reviewedAt: record.reviewedAt,
    recall: record.recall,
    prefersV2: true,
  });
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
        ...requirement.commands.map((command) => command.join(" ")),
      ].join(", ");
      throw new Error(
        `${checkId} PASS requires ${requirement.label} (${types}) evidence with detail markers: ${markers}.`,
      );
    }
  }
  if (
    checkId !== "video-replacement" &&
    evidence.some(
      (item) =>
        !requirements.some((requirement) =>
          matchesEvidenceRequirement(item, requirement),
        ),
    )
  ) {
    throw new Error(
      `${checkId} contains surplus evidence that is not allowed by this check's closed contract.`,
    );
  }
  const requirementCommands = requirements.flatMap(
    (requirement) => requirement.commands,
  );
  const videoRetentionCommand = [
    "/bin/test",
    "!",
    "-e",
    "submission/GhostWell-AI-Demo-v2.mp4",
  ];
  for (const item of evidence.filter(({ type }) => type === "command")) {
    const allowedCommands =
      checkId === "video-replacement"
        ? [videoRetentionCommand]
        : requirementCommands;
    if (
      !allowedCommands.some(
        (command) => JSON.stringify(command) === JSON.stringify(item.command),
      )
    ) {
      throw new Error(
        `${checkId} contains surplus command evidence that is not allowlisted for this check.`,
      );
    }
    const isSignedOutVerifier =
      JSON.stringify(item.command) ===
      JSON.stringify([
        "node",
        "scripts/qa/verify-signed-out-browser-smoke.mjs",
      ]);
    if (!isSignedOutVerifier && item.environment !== undefined) {
      throw new Error(
        `${checkId} command environment is permitted only for the signed-out verifier.`,
      );
    }
    if (isSignedOutVerifier) {
      let baseUrl;
      try {
        baseUrl = new URL(item.environment?.PLAYWRIGHT_BASE_URL);
      } catch {
        throw new Error(
          `${checkId} signed-out verifier requires a valid PLAYWRIGHT_BASE_URL.`,
        );
      }
      const loopbackHosts = new Set(["127.0.0.1", "[::1]", "localhost"]);
      if (
        baseUrl.protocol !== "https:" ||
        !loopbackHosts.has(baseUrl.hostname) ||
        baseUrl.username ||
        baseUrl.password ||
        baseUrl.pathname !== "/" ||
        baseUrl.search ||
        baseUrl.hash
      ) {
        throw new Error(
          `${checkId} signed-out verifier must target an HTTPS loopback candidate root.`,
        );
      }
    }
  }
  assertScreenshotContract(checkId, evidence);
  if (checkId === "independent-visual-review") {
    assertIndependentVisualReview(evidence);
  }
}

function captureMatches(item, expected) {
  return (
    item.type === "screenshot" &&
    item.capture?.id === expected.id &&
    item.capture?.route === expected.route &&
    item.capture?.mode === "viewport" &&
    item.capture?.viewport?.width === expected.width &&
    item.capture?.viewport?.height === expected.height &&
    item.capture?.viewport?.deviceScaleFactor === expected.deviceScaleFactor
  );
}

function assertScreenshotContract(checkId, evidence) {
  const contracts = {
    "hero-conceptual-label": [
      {
        id: "home-desktop-1440x1000",
        route: "/",
        width: 1440,
        height: 1000,
        deviceScaleFactor: 1,
      },
    ],
    "responsive-hero-crop": [
      {
        id: "home-desktop-1440x1000",
        route: "/",
        width: 1440,
        height: 1000,
        deviceScaleFactor: 1,
      },
      {
        id: "home-mobile-390x844",
        route: "/",
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
      },
    ],
    "accessibility-reflow": [
      {
        id: "home-reflow-195x422-css-dpr2",
        route: "/",
        width: 195,
        height: 422,
        deviceScaleFactor: 2,
      },
    ],
  };
  const expectedCaptures = contracts[checkId] ?? [];
  for (const expected of expectedCaptures) {
    if (!evidence.some((item) => captureMatches(item, expected))) {
      throw new Error(
        `${checkId} PASS requires exact ${expected.id} screenshot capture metadata.`,
      );
    }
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
    !SHA256_PATTERN.test(String(narrationProvenance.consentSha256)) ||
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
    ({ type, artifactPath, sha256 }) =>
      type === "narration-provenance" &&
      artifactPath === narrationProvenance.consentArtifact &&
      sha256 === narrationProvenance.consentSha256,
  );
  if (!narrationAttested) failure();

  const reviewerIds = new Set();
  const reviewerArtifactIds = new Set();
  let scoreDeltaTotal = 0;
  const reviewers = value.reviewers.map((reviewer) => {
    if (
      !isObject(reviewer) ||
      !nonEmptyString(reviewer.id) ||
      !nonEmptyString(reviewer.artifactPath) ||
      !SHA256_PATTERN.test(String(reviewer.artifactSha256))
    ) {
      failure();
    }
    const reviewerId = reviewer.id.trim();
    if (reviewerIds.has(reviewerId)) failure();
    reviewerIds.add(reviewerId);
    const reviewerArtifactId = `${reviewer.artifactPath}:${reviewer.artifactSha256}`;
    if (reviewerArtifactIds.has(reviewerArtifactId)) failure();
    reviewerArtifactIds.add(reviewerArtifactId);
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
      id: reviewerId,
      v1Scores,
      v2Scores,
      recall: reviewer.recall,
      prefersV2: true,
      artifactPath: reviewer.artifactPath,
      artifactSha256: reviewer.artifactSha256,
    };
  });

  const aggregateDelta = scoreDeltaTotal / (reviewers.length * 4);
  if (aggregateDelta < 0.5) failure();
  const independentReviewsAttested = reviewers.every(({ id }) =>
    evidence.some(({ type, artifactPath, sha256 }) => {
      const reviewer = reviewers.find(
        ({ id: reviewerId }) => reviewerId === id,
      );
      return (
        type === "video-review" &&
        artifactPath === reviewer?.artifactPath &&
        sha256 === reviewer?.artifactSha256
      );
    }),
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
      consentSha256: narrationProvenance.consentSha256,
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
    const v1AllowedTypes = new Set([
      "media-attestation",
      "command",
      "decision-record",
    ]);
    if (
      evidence.some(({ type }) => !v1AllowedTypes.has(type)) ||
      [...v1AllowedTypes].some(
        (type) => evidence.filter((item) => item.type === type).length !== 1,
      )
    ) {
      throw new Error(
        "V1 retention requires exactly one media attestation, absence command, and decision record with no surplus evidence.",
      );
    }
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
      ({ type, detail, command, exitCode }) =>
        type === "command" &&
        JSON.stringify(command) ===
          JSON.stringify([
            "/bin/test",
            "!",
            "-e",
            "submission/GhostWell-AI-Demo-v2.mp4",
          ]) &&
        exitCode === 0 &&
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
    const v2AllowedTypes = new Set([
      "media-attestation",
      "narration-provenance",
      "video-review",
    ]);
    if (
      evidence.some(({ type }) => !v2AllowedTypes.has(type)) ||
      evidence.filter(({ type }) => type === "media-attestation").length !==
        1 ||
      evidence.filter(({ type }) => type === "narration-provenance").length !==
        1 ||
      evidence.filter(({ type }) => type === "video-review").length !== 2
    ) {
      throw new Error(
        "V2 replacement requires one media attestation, one narration provenance artifact, two distinct review artifacts, and no surplus evidence.",
      );
    }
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

function isPathInside(root, candidate) {
  const pathFromRoot = relative(root, candidate);
  return (
    pathFromRoot.length > 0 &&
    pathFromRoot !== ".." &&
    !pathFromRoot.startsWith(`..${sep}`) &&
    !isAbsolute(pathFromRoot)
  );
}

function isSameOrInside(root, candidate) {
  return root === candidate || isPathInside(root, candidate);
}

function pathsOverlap(left, right) {
  return isSameOrInside(left, right) || isSameOrInside(right, left);
}

function verifyCommandLog(bytes, item, checkId, candidateSha, repositoryRoot) {
  let record;
  try {
    record = JSON.parse(bytes.toString("utf8"));
  } catch {
    throw new Error(`${checkId} command evidence log must be valid JSON.`);
  }
  if (
    !isObject(record) ||
    record.schemaVersion !== "ghostwell-command-evidence-v1" ||
    record.candidateSha !== candidateSha ||
    record.repositoryHeadBefore !== candidateSha ||
    record.repositoryHeadAfter !== candidateSha ||
    record.repositoryRoot !== repositoryRoot ||
    JSON.stringify(record.command) !== JSON.stringify(item.command) ||
    JSON.stringify(record.environment ?? {}) !==
      JSON.stringify(item.environment ?? {}) ||
    record.exitCode !== item.exitCode ||
    record.signal !== null ||
    typeof record.stdout !== "string" ||
    typeof record.stderr !== "string"
  ) {
    throw new Error(
      `${checkId} command evidence log does not match the candidate, command, environment, or successful exit attestation.`,
    );
  }
  const startedAt = canonicalTimestamp(
    record.startedAt,
    `${checkId} command start`,
  );
  const finishedAt = canonicalTimestamp(
    record.finishedAt,
    `${checkId} command finish`,
  );
  if (startedAt > finishedAt || record.finishedAt !== item.timestamp) {
    throw new Error(
      `${checkId} command evidence timestamp must equal the command completion time.`,
    );
  }
  if (
    record.stdoutSha256 !==
      createHash("sha256").update(record.stdout).digest("hex") ||
    record.stderrSha256 !==
      createHash("sha256").update(record.stderr).digest("hex")
  ) {
    throw new Error(
      `${checkId} command evidence log has an invalid stdout or stderr hash.`,
    );
  }

  return Object.freeze({
    schemaVersion: record.schemaVersion,
    command: [...record.command],
    exitCode: record.exitCode,
    startedAt: record.startedAt,
    finishedAt: record.finishedAt,
    stdoutSha256: record.stdoutSha256,
    stderrSha256: record.stderrSha256,
  });
}

function verifyBrowserSmokeLog(
  bytes,
  item,
  checkId,
  candidateSha,
  repositoryRoot,
) {
  let record;
  try {
    record = JSON.parse(bytes.toString("utf8"));
  } catch {
    throw new Error(`${checkId} browser-smoke evidence must be valid JSON.`);
  }
  let parsedBaseUrl;
  try {
    parsedBaseUrl = new URL(record.baseUrl);
  } catch {
    throw new Error(`${checkId} browser-smoke base URL is invalid.`);
  }
  const requiredPaths = new Set([
    "/",
    "/present",
    "/case/gw-strong-candidate",
    "/investigate",
    "/api/health",
  ]);
  const observedPaths = new Set(
    Array.isArray(record.checks)
      ? record.checks
          .filter(
            (check) =>
              isObject(check) && check.status === 200 && check.passed === true,
          )
          .map((check) => check.path)
      : [],
  );
  const requiredAssertions = [
    "homepageContract",
    "truthfulWorkedCaseCta",
    "exactSyntheticDisclosure",
    "recordedLiveUnambiguous",
    "authorizationPending",
    "missionLocked",
    "sameHttpsOrigin",
    "exactCandidateIdentity",
    "signedOutApiSafety",
  ];
  const loopbackHosts = new Set(["127.0.0.1", "[::1]", "localhost"]);
  const expectedApiChecks = new Map([
    [
      "recorded-investigation",
      ["/api/investigations", 200, "RECORDED_RUN_CREATED"],
    ],
    [
      "forged-mission-rejected",
      ["/api/missions", 400, "INVALID_MISSION_REQUEST"],
    ],
    [
      "preapproval-mission-rejected",
      ["/api/missions", 409, "MISSION_NOT_AUTHORIZED"],
    ],
    [
      "unauthorized-approval-rejected",
      ["/api/missions/approvals", 400, "INVALID_APPROVAL_REQUEST"],
    ],
    [
      "live-without-key-rejected",
      ["/api/investigations", 503, "LIVE_MODE_UNAVAILABLE"],
    ],
  ]);
  const observedApiChecks = new Map(
    Array.isArray(record.apiChecks)
      ? record.apiChecks.map((check) => [check?.id, check])
      : [],
  );
  const routeOriginsValid = Array.isArray(record.checks)
    ? record.checks.every((check) => {
        try {
          const finalUrl = new URL(check.finalUrl);
          return (
            check.sameHttpsOrigin === true &&
            finalUrl.protocol === "https:" &&
            finalUrl.origin === parsedBaseUrl.origin &&
            finalUrl.pathname === check.path &&
            !finalUrl.search &&
            !finalUrl.hash
          );
        } catch {
          return false;
        }
      })
    : false;
  const apiProofValid = [...expectedApiChecks].every(
    ([id, [path, status, outcome]]) => {
      const check = observedApiChecks.get(id);
      if (!isObject(check)) return false;
      try {
        const finalUrl = new URL(check.finalUrl);
        return (
          check.method === "POST" &&
          check.path === path &&
          check.status === status &&
          check.outcome === outcome &&
          check.passed === true &&
          check.sameHttpsOrigin === true &&
          finalUrl.protocol === "https:" &&
          finalUrl.origin === parsedBaseUrl.origin &&
          finalUrl.pathname === check.path &&
          !finalUrl.search &&
          !finalUrl.hash
        );
      } catch {
        return false;
      }
    },
  );
  if (
    !isObject(record) ||
    record.schemaVersion !== "ghostwell-signed-out-browser-smoke-v1" ||
    record.candidateSha !== candidateSha ||
    record.repositoryHeadBefore !== candidateSha ||
    record.repositoryHeadAfter !== candidateSha ||
    record.repositoryRoot !== repositoryRoot ||
    parsedBaseUrl.protocol !== "https:" ||
    !loopbackHosts.has(parsedBaseUrl.hostname) ||
    parsedBaseUrl.username ||
    parsedBaseUrl.password ||
    record.browser !== "chromium" ||
    record.signedOut !== true ||
    record.initialStorage?.cookieCount !== 0 ||
    record.initialStorage?.originCount !== 0 ||
    record.finalStorage?.cookieCount !== 0 ||
    record.finalStorage?.originCount !== 0 ||
    record.candidateIdentity?.candidateSha !== candidateSha ||
    record.candidateIdentity?.status !== "ok" ||
    record.candidateIdentity?.service !== "ghostwell" ||
    !["recorded", "live-capable"].includes(record.candidateIdentity?.mode) ||
    [...requiredPaths].some((path) => !observedPaths.has(path)) ||
    !routeOriginsValid ||
    observedApiChecks.size !== expectedApiChecks.size ||
    !apiProofValid ||
    !isObject(record.assertions) ||
    requiredAssertions.some(
      (assertion) => record.assertions[assertion] !== true,
    ) ||
    !Array.isArray(record.consoleErrors) ||
    record.consoleErrors.length !== 0 ||
    !Array.isArray(record.pageErrors) ||
    record.pageErrors.length !== 0 ||
    !Array.isArray(record.requestFailures) ||
    record.requestFailures.length !== 0
  ) {
    throw new Error(
      `${checkId} browser-smoke evidence does not prove the signed-out HTTPS route, clarity, authorization, mission, and zero-error contract.`,
    );
  }
  const startedAt = canonicalTimestamp(
    record.startedAt,
    `${checkId} browser-smoke start`,
  );
  const finishedAt = canonicalTimestamp(
    record.finishedAt,
    `${checkId} browser-smoke finish`,
  );
  if (startedAt > finishedAt || record.finishedAt !== item.timestamp) {
    throw new Error(
      `${checkId} browser-smoke timestamp must equal the smoke completion time.`,
    );
  }

  return Object.freeze({
    schemaVersion: record.schemaVersion,
    baseUrl: parsedBaseUrl.href,
    browser: record.browser,
    signedOut: true,
    routeCount: observedPaths.size,
    apiCheckCount: observedApiChecks.size,
    candidateIdentity: candidateSha,
    sameHttpsOrigin: true,
    finishedAt: record.finishedAt,
  });
}

async function verifyScreenshotFormat(bytes, item, checkId) {
  const { artifactPath, capture } = item;
  const extension = artifactPath.split(".").at(-1)?.toLowerCase();
  const isPng =
    bytes.length >= 8 &&
    bytes
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isWebp =
    bytes.length >= 12 &&
    bytes.subarray(0, 4).toString("ascii") === "RIFF" &&
    bytes.subarray(8, 12).toString("ascii") === "WEBP";
  const isAvif =
    bytes.length >= 12 &&
    bytes.subarray(4, 8).toString("ascii") === "ftyp" &&
    /avif|avis/.test(bytes.subarray(8, 32).toString("ascii"));
  const matches =
    (extension === "png" && isPng) ||
    (extension === "webp" && isWebp) ||
    (extension === "avif" && isAvif);
  if (!matches) {
    throw new Error(
      `${checkId} screenshot evidence bytes do not match ${artifactPath}.`,
    );
  }
  let metadata;
  let imageStats;
  try {
    const image = sharp(bytes);
    [metadata, imageStats] = await Promise.all([
      image.metadata(),
      sharp(bytes).stats(),
    ]);
  } catch {
    throw new Error(
      `${checkId} screenshot evidence is not a decodable image: ${artifactPath}.`,
    );
  }
  const expectedFormats =
    extension === "avif" ? new Set(["avif", "heif"]) : new Set([extension]);
  const expectedWidth =
    capture.viewport.width * capture.viewport.deviceScaleFactor;
  const expectedHeight =
    capture.viewport.height * capture.viewport.deviceScaleFactor;
  if (
    !expectedFormats.has(metadata.format) ||
    metadata.width !== expectedWidth ||
    metadata.height !== expectedHeight
  ) {
    throw new Error(
      `${checkId} screenshot evidence must decode at exactly ${expectedWidth}x${expectedHeight} with matching format and capture metadata.`,
    );
  }
  if (!Number.isFinite(imageStats.entropy) || imageStats.entropy < 0.05) {
    throw new Error(
      `${checkId} screenshot evidence is visually blank or lacks meaningful pixel variation.`,
    );
  }
  return Object.freeze({
    format: metadata.format,
    width: metadata.width,
    height: metadata.height,
    entropy: imageStats.entropy,
  });
}

async function assertRepositoryClean(repositoryRoot, phase) {
  const { stdout } = await execFile(
    "/usr/bin/git",
    ["status", "--porcelain=v1", "--untracked-files=all"],
    { cwd: repositoryRoot, encoding: "utf8" },
  );
  if (stdout.trim().length > 0) {
    throw new Error(
      `Repository must be clean ${phase}; found: ${stdout.trim().replaceAll("\n", ", ")}.`,
    );
  }
}

async function trustedExecutable(commandName) {
  if (commandName === "node") return realpath(process.execPath);
  if (commandName === "npm") {
    return realpath(resolve(dirname(process.execPath), "npm"));
  }
  if (commandName === "/bin/test") return realpath("/bin/test");
  throw new Error(`Release gate command is not allowlisted: ${commandName}.`);
}

async function executeGateCommand(item, candidateSha, repositoryRoot) {
  const executable = await trustedExecutable(item.command[0]);
  const environment = {
    ...process.env,
    PATH: `${dirname(process.execPath)}:/usr/bin:/bin`,
    CI: "1",
  };
  delete environment.OPENAI_API_KEY;
  delete environment.LIVE_AI_ENABLED;
  delete environment.GHOSTWELL_LIVE_SMOKE;
  delete environment.GHOSTWELL_BASE_URL;
  delete environment.NEXT_PUBLIC_SITE_URL;
  delete environment.NODE_OPTIONS;
  delete environment.NODE_PATH;
  delete environment.npm_config_script_shell;
  delete environment.NPM_CONFIG_SCRIPT_SHELL;
  delete environment.NPM_CONFIG_USERCONFIG;
  delete environment.PLAYWRIGHT_BASE_URL;
  environment.npm_config_userconfig = "/dev/null";
  Object.assign(environment, item.environment ?? {});
  environment.GHOSTWELL_CANDIDATE_SHA = candidateSha;
  environment.VITE_GHOSTWELL_CANDIDATE_SHA = candidateSha;

  const startedAt = new Date().toISOString();
  let stdout;
  let stderr;
  try {
    const result = await execFile(executable, item.command.slice(1), {
      cwd: repositoryRoot,
      encoding: "utf8",
      env: environment,
      maxBuffer: 100 * 1024 * 1024,
    });
    stdout = result.stdout;
    stderr = result.stderr;
  } catch (error) {
    const exitCode = Number.isInteger(error?.code) ? error.code : "unknown";
    const errorText =
      typeof error?.stderr === "string"
        ? error.stderr.trim().slice(0, 2_000)
        : error instanceof Error
          ? error.message
          : String(error);
    throw new Error(
      `Candidate-bound command failed (${item.command.join(" ")}) with exit ${exitCode}: ${errorText}`,
    );
  }
  const finishedAt = new Date().toISOString();
  const headAfter = await repositoryHead(repositoryRoot);
  if (headAfter !== candidateSha) {
    throw new Error(
      `Repository HEAD changed while running ${item.command.join(" ")}.`,
    );
  }
  await assertRepositoryClean(
    repositoryRoot,
    `after ${item.command.join(" ")}`,
  );

  return Object.freeze({
    command: [...item.command],
    environment: { ...(item.environment ?? {}) },
    executable,
    exitCode: 0,
    startedAt,
    finishedAt,
    stdoutSha256: createHash("sha256").update(stdout).digest("hex"),
    stderrSha256: createHash("sha256").update(stderr).digest("hex"),
  });
}

async function verifyEvidenceArtifacts(report, options) {
  const repositoryRoot = await realpath(options.repositoryRoot);
  const evidenceRoot = await realpath(options.evidenceRoot);
  const verificationByKey = new Map();
  const verifiedFiles = new Map();
  const captureManifestEvidence = report.checks.flatMap((check) =>
    check.evidence.filter(({ type }) => type === "capture-manifest"),
  );
  const captureManifestIdentities = new Set(
    captureManifestEvidence.map(
      ({ artifactScope, artifactPath, sha256 }) =>
        `${artifactScope}:${artifactPath}:${sha256}`,
    ),
  );
  const hasIndependentReview = report.checks.some((check) =>
    check.evidence.some(({ type }) => type === "independent-review"),
  );
  if (hasIndependentReview && captureManifestIdentities.size !== 1) {
    throw new Error(
      "Independent review evidence must bind to one exact capture manifest artifact.",
    );
  }
  const expectedCaptureManifestSha256 = captureManifestEvidence[0]?.sha256;

  const initialHead = await repositoryHead(repositoryRoot);
  if (initialHead !== report.candidateSha) {
    throw new Error(
      `Candidate ${report.candidateSha} does not equal repository HEAD ${initialHead}.`,
    );
  }
  await assertRepositoryClean(repositoryRoot, "before evidence verification");

  for (const check of report.checks) {
    for (const [index, item] of check.evidence.entries()) {
      if (!artifactBackedEvidenceTypes.has(item.type)) continue;
      const root =
        item.artifactScope === "repository" ? repositoryRoot : evidenceRoot;
      const unresolvedPath = resolve(root, item.artifactPath);
      if (!isPathInside(root, unresolvedPath)) {
        throw new Error(
          `${check.id} evidence artifact escapes its ${item.artifactScope} root: ${item.artifactPath}.`,
        );
      }

      let canonicalPath;
      try {
        canonicalPath = await realpath(unresolvedPath);
      } catch {
        throw new Error(
          `${check.id} evidence artifact does not exist: ${item.artifactPath}.`,
        );
      }
      if (!isPathInside(root, canonicalPath)) {
        throw new Error(
          `${check.id} evidence artifact resolves outside its ${item.artifactScope} root: ${item.artifactPath}.`,
        );
      }

      const fileStat = await stat(canonicalPath);
      if (!fileStat.isFile() || fileStat.size === 0) {
        throw new Error(
          `${check.id} evidence artifact must be a non-empty regular file: ${item.artifactPath}.`,
        );
      }
      if (
        item.type === "screenshot" &&
        !/\.(?:avif|png|webp)$/i.test(item.artifactPath)
      ) {
        throw new Error(
          `${check.id} screenshot evidence must reference AVIF, PNG, or WebP.`,
        );
      }
      if (
        item.type === "browser-smoke" &&
        !/\.json$/i.test(item.artifactPath)
      ) {
        throw new Error(
          `${check.id} browser-smoke evidence must reference JSON.`,
        );
      }
      if (
        [
          "capture-manifest",
          "independent-review",
          "narration-provenance",
          "video-review",
        ].includes(item.type) &&
        !/\.json$/i.test(item.artifactPath)
      ) {
        throw new Error(
          `${check.id} structured review/provenance evidence must reference JSON.`,
        );
      }

      const fileIdentityKey = `${item.artifactScope}:${canonicalPath}:${item.sha256}`;
      let verifiedFile = verifiedFiles.get(fileIdentityKey);
      if (!verifiedFile) {
        const bytes = await readFile(canonicalPath);
        const actualSha256 = createHash("sha256").update(bytes).digest("hex");
        if (actualSha256 !== item.sha256) {
          throw new Error(
            `${check.id} evidence artifact SHA-256 mismatch for ${item.artifactPath}.`,
          );
        }
        verifiedFile = Object.freeze({
          bytes,
          sha256: actualSha256,
          sizeBytes: fileStat.size,
        });
        verifiedFiles.set(fileIdentityKey, verifiedFile);
      }
      const bytes = verifiedFile.bytes;
      const screenshotVerification =
        item.type === "screenshot"
          ? await verifyScreenshotFormat(bytes, item, check.id)
          : undefined;
      const commandVerification =
        item.type === "command"
          ? verifyCommandLog(
              bytes,
              item,
              check.id,
              report.candidateSha,
              repositoryRoot,
            )
          : undefined;
      const browserSmokeVerification =
        item.type === "browser-smoke"
          ? verifyBrowserSmokeLog(
              bytes,
              item,
              check.id,
              report.candidateSha,
              repositoryRoot,
            )
          : undefined;
      const independentReviewVerification =
        item.type === "independent-review"
          ? verifyIndependentVisualReviewArtifact(
              bytes,
              item,
              report.candidateSha,
              expectedCaptureManifestSha256,
            )
          : undefined;
      const captureManifestVerification =
        item.type === "capture-manifest"
          ? verifyCaptureManifestArtifact(bytes, item, report.candidateSha)
          : undefined;
      const narrationProvenanceVerification =
        item.type === "narration-provenance"
          ? verifyNarrationProvenanceArtifact(
              bytes,
              item,
              report.candidateSha,
              check.materialSuperiority,
            )
          : undefined;
      const videoReviewVerification =
        item.type === "video-review"
          ? verifyVideoComparisonReviewArtifact(
              bytes,
              item,
              report.candidateSha,
              check.materialSuperiority,
            )
          : undefined;
      const verified = Object.freeze({
        artifactPath: item.artifactPath,
        artifactScope: item.artifactScope,
        sha256: verifiedFile.sha256,
        sizeBytes: verifiedFile.sizeBytes,
        verification:
          item.type === "command" ? "LOG_HASH_VERIFIED" : "HASH_VERIFIED",
        ...(commandVerification ? { commandVerification } : {}),
        ...(browserSmokeVerification ? { browserSmokeVerification } : {}),
        ...(independentReviewVerification
          ? { independentReviewVerification }
          : {}),
        ...(captureManifestVerification ? { captureManifestVerification } : {}),
        ...(narrationProvenanceVerification
          ? { narrationProvenanceVerification }
          : {}),
        ...(videoReviewVerification ? { videoReviewVerification } : {}),
        ...(screenshotVerification ? { screenshotVerification } : {}),
      });
      verificationByKey.set(`${check.id}:${index}`, verified);
    }
  }

  const verifiedCaptureManifest = [...verificationByKey.values()].find(
    (verification) => verification?.captureManifestVerification,
  )?.captureManifestVerification;
  if (hasIndependentReview && !verifiedCaptureManifest) {
    throw new Error(
      "The independent review capture manifest was not verified.",
    );
  }
  for (const check of report.checks) {
    for (const [index, item] of check.evidence.entries()) {
      if (item.type !== "screenshot") continue;
      const verification = verificationByKey.get(`${check.id}:${index}`);
      const manifestCapture =
        verifiedCaptureManifest?.captures?.[basename(item.artifactPath)];
      if (
        !isObject(manifestCapture) ||
        manifestCapture.sha256 !== item.sha256 ||
        manifestCapture.route !== item.capture.route ||
        manifestCapture.viewport.width !== item.capture.viewport.width ||
        manifestCapture.viewport.height !== item.capture.viewport.height ||
        manifestCapture.viewport.deviceScaleFactor !==
          item.capture.viewport.deviceScaleFactor ||
        manifestCapture.pixelDimensions.width !==
          verification?.screenshotVerification?.width ||
        manifestCapture.pixelDimensions.height !==
          verification?.screenshotVerification?.height
      ) {
        throw new Error(
          `${check.id} screenshot evidence is not bound to the verified capture manifest.`,
        );
      }
    }
  }

  for (const check of report.checks) {
    const signedOutCommand = check.evidence.find(
      (item) =>
        item.type === "command" &&
        JSON.stringify(item.command) ===
          JSON.stringify([
            "node",
            "scripts/qa/verify-signed-out-browser-smoke.mjs",
          ]),
    );
    for (const [index, item] of check.evidence.entries()) {
      if (item.type !== "browser-smoke") continue;
      const verifiedBaseUrl = verificationByKey.get(`${check.id}:${index}`)
        ?.browserSmokeVerification?.baseUrl;
      if (
        !signedOutCommand?.environment?.PLAYWRIGHT_BASE_URL ||
        new URL(signedOutCommand.environment.PLAYWRIGHT_BASE_URL).href !==
          verifiedBaseUrl
      ) {
        throw new Error(
          `${check.id} browser-smoke artifact and executed signed-out verifier must target the same candidate URL.`,
        );
      }
    }
  }

  const runtimeExecutions = new Map();
  for (const check of report.checks) {
    for (const [index, item] of check.evidence.entries()) {
      if (item.type !== "command") continue;
      const executionKey = JSON.stringify({
        command: item.command,
        environment: item.environment ?? {},
      });
      let execution = runtimeExecutions.get(executionKey);
      if (!execution) {
        execution = await executeGateCommand(
          item,
          report.candidateSha,
          repositoryRoot,
        );
        runtimeExecutions.set(executionKey, execution);
      }
      const evidenceKey = `${check.id}:${index}`;
      verificationByKey.set(
        evidenceKey,
        Object.freeze({
          ...verificationByKey.get(evidenceKey),
          runtimeExecution: execution,
        }),
      );
    }
  }

  return Object.freeze({
    [runtimeVerificationReceipt]: true,
    candidateSha: report.candidateSha,
    verificationByKey,
    uniqueArtifactCount: verifiedFiles.size,
    uniqueCommandCount: runtimeExecutions.size,
  });
}

function validRuntimeVerification(receipt, candidateSha) {
  return (
    isObject(receipt) &&
    receipt[runtimeVerificationReceipt] === true &&
    receipt.candidateSha === candidateSha &&
    receipt.verificationByKey instanceof Map
  );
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

  let checks = EXPECTED_JUDGE_FIRST_CHECK_IDS.map((id) =>
    normalizeCheck(suppliedById.get(id), input.candidateSha, nowEpoch),
  );
  const evidenceVerified = validRuntimeVerification(
    options.runtimeVerification,
    input.candidateSha,
  );
  if (evidenceVerified) {
    checks = checks.map((check) => ({
      ...check,
      evidence: check.evidence.map((item, index) => ({
        ...item,
        ...(options.runtimeVerification.verificationByKey.has(
          `${check.id}:${index}`,
        )
          ? {
              artifactVerification:
                options.runtimeVerification.verificationByKey.get(
                  `${check.id}:${index}`,
                ),
            }
          : {}),
      })),
    }));
  }
  const passed = checks.filter(({ status }) => status === "PASS").length;
  const failed = checks.length - passed;
  const overallStatus =
    failed > 0 ? "FAIL" : evidenceVerified ? "PASS" : "UNVERIFIED";

  return {
    schemaVersion: JUDGE_FIRST_SCHEMA_VERSION,
    candidateSha: input.candidateSha,
    immutableFallbackSha: IMMUTABLE_FALLBACK_SHA,
    generatedAt: input.generatedAt,
    overallStatus,
    fallbackDecision:
      overallStatus === "PASS"
        ? "EXACT_CANDIDATE_ELIGIBLE_FOR_RELEASE_DECISION"
        : "RETAIN_IMMUTABLE_BASELINE",
    evidenceVerification: {
      status: evidenceVerified ? "VERIFIED" : "NOT_VERIFIED",
      uniqueArtifactCount: evidenceVerified
        ? options.runtimeVerification.uniqueArtifactCount
        : 0,
      uniqueCommandCount: evidenceVerified
        ? options.runtimeVerification.uniqueCommandCount
        : 0,
    },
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
    annotations.push(
      `artifact=${item.artifactScope ?? "unspecified"}:${item.artifactPath}`,
    );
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
  if (Array.isArray(item.command)) {
    annotations.push(`command=${item.command.join(" ")}`);
  }
  if (Number.isInteger(item.exitCode)) {
    annotations.push(`exit=${item.exitCode}`);
  }
  if (isObject(item.artifactVerification)) {
    annotations.push(
      `verified=${item.artifactVerification.verification}; bytes=${item.artifactVerification.sizeBytes}`,
    );
    if (isObject(item.artifactVerification.runtimeExecution)) {
      annotations.push(
        `runtime-executed=${item.artifactVerification.runtimeExecution.exitCode === 0 ? "yes" : "no"}`,
      );
    }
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
    `Evidence verification: **${report.evidenceVerification.status}** (${report.evidenceVerification.uniqueArtifactCount} unique artifacts; ${report.evidenceVerification.uniqueCommandCount} allowlisted commands executed).`,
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

async function repositoryHead(repositoryRoot = process.cwd()) {
  const { stdout } = await execFile("/usr/bin/git", ["rev-parse", "HEAD"], {
    cwd: repositoryRoot,
    encoding: "utf8",
  });
  return stdout.trim();
}

export async function runJudgeFirstReleaseCli(argumentsList) {
  const inputPath = argumentValue(argumentsList, "--input");
  const jsonOutputPath = argumentValue(argumentsList, "--json-out");
  const markdownOutputPath = argumentValue(argumentsList, "--markdown-out");
  const evidenceRootArgument = argumentValue(argumentsList, "--evidence-root");
  if (!inputPath) throw new Error("--input is required.");

  const resolvedInputPath = resolve(inputPath);
  const repositoryRoot = await realpath(process.cwd());
  const evidenceRoot = resolve(
    evidenceRootArgument ?? dirname(resolvedInputPath),
  );
  const canonicalEvidenceRoot = await realpath(evidenceRoot);
  if (pathsOverlap(repositoryRoot, canonicalEvidenceRoot)) {
    throw new Error(
      "Fresh release evidence root must be outside and non-overlapping with the candidate repository.",
    );
  }
  const canonicalInputPath = await realpath(resolvedInputPath);
  if (!isPathInside(canonicalEvidenceRoot, canonicalInputPath)) {
    throw new Error(
      "Release input must be a file beneath the external evidence root.",
    );
  }
  for (const outputPath of [jsonOutputPath, markdownOutputPath].filter(
    nonEmptyString,
  )) {
    if (isPathInside(repositoryRoot, resolve(outputPath))) {
      throw new Error(
        "Release reports must be written outside the candidate repository.",
      );
    }
  }
  const input = JSON.parse(await readFile(resolvedInputPath, "utf8"));
  const initialHead = await repositoryHead();
  let report = buildJudgeFirstReleaseReport(input, {
    headSha: initialHead,
  });
  if (report.overallStatus === "UNVERIFIED") {
    const receipt = await verifyEvidenceArtifacts(report, {
      repositoryRoot,
      evidenceRoot,
    });
    const verifiedHead = await repositoryHead();
    if (verifiedHead !== initialHead) {
      throw new Error(
        `Repository HEAD changed during evidence verification: ${initialHead} -> ${verifiedHead}.`,
      );
    }
    report = buildJudgeFirstReleaseReport(input, {
      headSha: verifiedHead,
      runtimeVerification: receipt,
    });
  }
  const json = renderJudgeFirstReleaseJson(report);
  const markdown = renderJudgeFirstReleaseMarkdown(report);

  if (jsonOutputPath) await writeFile(jsonOutputPath, json, "utf8");
  if (markdownOutputPath) {
    await writeFile(markdownOutputPath, markdown, "utf8");
  }
  if (!jsonOutputPath && !markdownOutputPath) {
    process.stdout.write(`${json}\n--- MARKDOWN ---\n\n${markdown}`);
  }
  await assertRepositoryClean(repositoryRoot, "after report generation");
  if (report.overallStatus !== "PASS") process.exitCode = 1;
  return report;
}

let isMain = false;
if (process.argv[1] !== undefined) {
  try {
    isMain =
      realpathSync(fileURLToPath(import.meta.url)) ===
      realpathSync(process.argv[1]);
  } catch {
    isMain = false;
  }
}

if (isMain) {
  runJudgeFirstReleaseCli(process.argv.slice(2)).catch((error) => {
    process.stderr.write(
      `Judge-first release gate failed: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  });
}
