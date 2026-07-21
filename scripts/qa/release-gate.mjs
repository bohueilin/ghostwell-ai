#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export const EXPECTED_RELEASE_CHECKS = Object.freeze([
  {
    id: "competition-compliance",
    gate: "Gate 1",
    title: "Competition compliance",
  },
  { id: "core-recorded-demo", gate: "Gate 2", title: "Core Recorded Demo" },
  { id: "live-gpt-path", gate: "Gate 3", title: "Live GPT-5.6 path" },
  {
    id: "safety-policy-tests",
    gate: "Gate 4",
    title: "Safety policy invariants",
  },
  {
    id: "mission-authorization",
    gate: "Gate 4",
    title: "Mission authorization boundary",
  },
  {
    id: "coordinate-redaction",
    gate: "Gate 4",
    title: "Public coordinate redaction",
  },
  {
    id: "prompt-injection",
    gate: "Gate 5",
    title: "Prompt-injection and source-reference controls",
  },
  { id: "format-lint-typecheck", gate: "Gate 6", title: "Static checks" },
  { id: "unit-integration-tests", gate: "Gate 6", title: "Test suite" },
  { id: "production-build", gate: "Gate 6", title: "Production build" },
  { id: "browser-e2e", gate: "Gate 7", title: "Browser reliability" },
  { id: "visual-qa", gate: "Gate 8", title: "Rendered visual QA" },
  { id: "accessibility", gate: "Gate 9", title: "Accessibility" },
  { id: "claims-provenance", gate: "Gate 10", title: "Claims and provenance" },
  { id: "codex-evidence", gate: "Gate 11", title: "Codex build evidence" },
  { id: "video", gate: "Gate 12", title: "Public submission video" },
  { id: "deployment-health", gate: "Release", title: "Deployment health" },
  { id: "secret-scan", gate: "Release", title: "Repository secret scan" },
]);

const ALLOWED_STATUSES = new Set([
  "PASS",
  "FAIL — BLOCKER",
  "ACCEPTED DEADLINE RISK",
]);

function nonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function evidenceList(value) {
  return Array.isArray(value) ? value.filter(nonEmptyString) : [];
}

function blocker(definition, detail, evidence = []) {
  return {
    ...definition,
    status: "FAIL — BLOCKER",
    detail,
    evidence,
  };
}

function normalizeSuppliedCheck(definition, supplied) {
  const evidence = evidenceList(supplied.evidence);
  if (!ALLOWED_STATUSES.has(supplied.status)) {
    throw new Error(
      `Invalid status for release check ${definition.id}: ${String(supplied.status)}`,
    );
  }

  if (supplied.status === "PASS") {
    if (evidence.length === 0) {
      return blocker(
        definition,
        "PASS was claimed without verification evidence.",
      );
    }
    return {
      ...definition,
      status: "PASS",
      detail: nonEmptyString(supplied.detail)
        ? supplied.detail.trim()
        : "Verification evidence supplied.",
      evidence,
    };
  }

  if (supplied.status === "ACCEPTED DEADLINE RISK") {
    if (
      !nonEmptyString(supplied.owner) ||
      !nonEmptyString(supplied.rationale) ||
      !nonEmptyString(supplied.fallback)
    ) {
      return blocker(
        definition,
        "Accepted risk is missing owner, rationale, or fallback.",
        evidence,
      );
    }
    return {
      ...definition,
      status: "ACCEPTED DEADLINE RISK",
      detail: nonEmptyString(supplied.detail)
        ? supplied.detail.trim()
        : "Deadline risk explicitly accepted.",
      evidence,
      owner: supplied.owner.trim(),
      rationale: supplied.rationale.trim(),
      fallback: supplied.fallback.trim(),
    };
  }

  return blocker(
    definition,
    nonEmptyString(supplied.detail)
      ? supplied.detail.trim()
      : "Release blocker explicitly reported.",
    evidence,
  );
}

export function buildReleaseGateReport(input) {
  if (input === null || typeof input !== "object") {
    throw new Error("Release gate input must be an object.");
  }

  const suppliedChecks = Array.isArray(input.checks) ? input.checks : [];
  const expectedById = new Map(
    EXPECTED_RELEASE_CHECKS.map((definition) => [definition.id, definition]),
  );
  const suppliedById = new Map();

  for (const supplied of suppliedChecks) {
    if (supplied === null || typeof supplied !== "object") {
      throw new Error("Each supplied release check must be an object.");
    }
    if (!expectedById.has(supplied.id)) {
      throw new Error(`Unknown release check: ${String(supplied.id)}`);
    }
    if (suppliedById.has(supplied.id)) {
      throw new Error(`Duplicate release check: ${supplied.id}`);
    }
    suppliedById.set(supplied.id, supplied);
  }

  const checks = EXPECTED_RELEASE_CHECKS.map((definition) => {
    const supplied = suppliedById.get(definition.id);
    return supplied === undefined
      ? blocker(
          definition,
          "No verification evidence supplied; check has not been verified.",
        )
      : normalizeSuppliedCheck(definition, supplied);
  });
  const passed = checks.filter(({ status }) => status === "PASS").length;
  const blockers = checks.filter(
    ({ status }) => status === "FAIL — BLOCKER",
  ).length;
  const acceptedRisks = checks.filter(
    ({ status }) => status === "ACCEPTED DEADLINE RISK",
  ).length;

  return {
    schemaVersion: "ghostwell-release-gate-v1",
    generatedAt: nonEmptyString(input.generatedAt)
      ? input.generatedAt
      : new Date().toISOString(),
    overallStatus:
      blockers > 0
        ? "FAIL — BLOCKER"
        : acceptedRisks > 0
          ? "ACCEPTED DEADLINE RISK"
          : "PASS",
    summary: {
      total: checks.length,
      passed,
      blockers,
      acceptedRisks,
    },
    checks,
  };
}

export function renderReleaseGateJson(report) {
  return `${JSON.stringify(report, null, 2)}\n`;
}

function markdownCell(value) {
  return String(value).replaceAll("|", "\\|").replaceAll("\n", " ");
}

export function renderReleaseGateMarkdown(report) {
  const lines = [
    "# GhostWell Release Gate Report",
    "",
    `Generated: ${report.generatedAt}`,
    "",
    `Overall status: **${report.overallStatus}**`,
    "",
    `Summary: ${report.summary.passed}/${report.summary.total} passed; ${report.summary.blockers} blockers; ${report.summary.acceptedRisks} accepted deadline risks.`,
    "",
    "| Gate | Check | Status | Evidence |",
    "| --- | --- | --- | --- |",
  ];

  report.checks.forEach((check) => {
    const evidence =
      check.evidence.length > 0
        ? check.evidence.map((item) => `\`${markdownCell(item)}\``).join("<br>")
        : "Not supplied";
    lines.push(
      `| ${markdownCell(check.gate)} | ${markdownCell(check.title)} | ${markdownCell(check.status)} | ${evidence} |`,
    );
    lines.push(`\n- **${check.id}:** ${check.detail}`);
    if (check.status === "ACCEPTED DEADLINE RISK") {
      lines.push(
        `  - Owner: ${check.owner}`,
        `  - Rationale: ${check.rationale}`,
        `  - Fallback: ${check.fallback}`,
      );
    }
  });

  return `${lines.join("\n")}\n`;
}

function argumentValue(argumentsList, name) {
  const index = argumentsList.indexOf(name);
  if (index === -1) {
    return undefined;
  }
  const value = argumentsList[index + 1];
  if (!nonEmptyString(value)) {
    throw new Error(`${name} requires a path.`);
  }
  return value;
}

async function runCli() {
  const argumentsList = process.argv.slice(2);
  const inputPath = argumentValue(argumentsList, "--input");
  const jsonOutputPath = argumentValue(argumentsList, "--json-out");
  const markdownOutputPath = argumentValue(argumentsList, "--markdown-out");
  const input = inputPath
    ? JSON.parse(await readFile(inputPath, "utf8"))
    : { generatedAt: new Date().toISOString(), checks: [] };
  const report = buildReleaseGateReport(input);
  const json = renderReleaseGateJson(report);
  const markdown = renderReleaseGateMarkdown(report);

  if (jsonOutputPath) {
    await writeFile(jsonOutputPath, json, "utf8");
  }
  if (markdownOutputPath) {
    await writeFile(markdownOutputPath, markdown, "utf8");
  }
  if (!jsonOutputPath && !markdownOutputPath) {
    process.stdout.write(`${json}\n--- MARKDOWN ---\n\n${markdown}`);
  }

  if (report.overallStatus === "FAIL — BLOCKER") {
    process.exitCode = 1;
  }
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  runCli().catch((error) => {
    process.stderr.write(
      `Release gate failed: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  });
}
