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
    return {
      candidateSha: item.candidateSha,
      timestamp: item.timestamp,
      type: item.type,
      detail: item.detail.trim(),
    };
  });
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
  const expectedArtifactDetail = evidence.some(
    ({ type, detail }) =>
      type === "media-attestation" &&
      detail.includes(value.candidateArtifact) &&
      detail.includes(value.candidateSha256),
  );
  if (!expectedArtifactDetail) failure();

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
      ({ type, detail }) =>
        type === "media-attestation" &&
        detail.includes("submission/GhostWell-AI-Demo.mp4") &&
        detail.includes(V1_VIDEO_SHA256),
    );
    if (!v1Attested) {
      throw new Error(
        "V1 retention requires media evidence with the verified artifact path and SHA-256.",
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
    const evidence = check.evidence
      .map(
        ({ type, timestamp, detail }) =>
          `${markdownCell(type)} @ ${markdownCell(timestamp)} — ${markdownCell(detail)}`,
      )
      .join("<br>");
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
