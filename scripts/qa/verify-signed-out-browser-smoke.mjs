#!/usr/bin/env node

import { execFile as execFileCallback } from "node:child_process";
import { realpathSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { assertSameHttpsOrigin } from "./run-signed-out-browser-smoke.mjs";

const execFile = promisify(execFileCallback);

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

const REQUIRED_ROUTES = Object.freeze([
  "/",
  "/present",
  "/case/gw-strong-candidate",
  "/investigate",
  "/api/health",
]);

const REQUIRED_API_CHECKS = Object.freeze([
  {
    id: "recorded-investigation",
    method: "POST",
    path: "/api/investigations",
    status: 200,
    outcome: "RECORDED_RUN_CREATED",
  },
  {
    id: "forged-mission-rejected",
    method: "POST",
    path: "/api/missions",
    status: 400,
    outcome: "INVALID_MISSION_REQUEST",
  },
  {
    id: "preapproval-mission-rejected",
    method: "POST",
    path: "/api/missions",
    status: 409,
    outcome: "MISSION_NOT_AUTHORIZED",
  },
  {
    id: "unauthorized-approval-rejected",
    method: "POST",
    path: "/api/missions/approvals",
    status: 400,
    outcome: "INVALID_APPROVAL_REQUEST",
  },
  {
    id: "live-without-key-rejected",
    method: "POST",
    path: "/api/investigations",
    status: 503,
    outcome: "LIVE_MODE_UNAVAILABLE",
  },
]);

const REQUIRED_ASSERTIONS = Object.freeze([
  "homepageContract",
  "truthfulWorkedCaseCta",
  "exactSyntheticDisclosure",
  "recordedLiveUnambiguous",
  "authorizationPending",
  "missionLocked",
  "sameHttpsOrigin",
  "exactCandidateIdentity",
  "signedOutApiSafety",
]);

export function assertSignedOutBrowserSmokeRecord(
  record,
  candidateSha,
  expectedBaseUrl,
) {
  if (
    !isObject(record) ||
    record.schemaVersion !== "ghostwell-signed-out-browser-smoke-v1" ||
    record.candidateSha !== candidateSha ||
    record.repositoryHeadBefore !== candidateSha ||
    record.repositoryHeadAfter !== candidateSha ||
    record.browser !== "chromium" ||
    record.signedOut !== true
  ) {
    throw new Error("Browser smoke record failed candidate-bound readback.");
  }

  let baseUrl;
  try {
    baseUrl = new URL(record.baseUrl);
  } catch {
    throw new Error("Browser smoke record has an invalid base URL.");
  }
  if (
    baseUrl.protocol !== "https:" ||
    baseUrl.username ||
    baseUrl.password ||
    (expectedBaseUrl && baseUrl.href !== new URL(expectedBaseUrl).href)
  ) {
    throw new Error(
      "Browser smoke record must retain its exact HTTPS base URL.",
    );
  }

  if (
    record.initialStorage?.cookieCount !== 0 ||
    record.initialStorage?.originCount !== 0 ||
    record.finalStorage?.cookieCount !== 0 ||
    record.finalStorage?.originCount !== 0
  ) {
    throw new Error("Browser smoke record is not signed out before and after.");
  }
  if (
    !isObject(record.candidateIdentity) ||
    record.candidateIdentity.candidateSha !== candidateSha ||
    record.candidateIdentity.status !== "ok" ||
    record.candidateIdentity.service !== "ghostwell" ||
    record.candidateIdentity.mode !== "recorded"
  ) {
    throw new Error("Browser smoke record lacks exact candidate identity.");
  }

  if (!Array.isArray(record.checks) || record.checks.length !== 5) {
    throw new Error("Browser smoke record lacks required HTTPS route checks.");
  }
  const routeByPath = new Map(
    record.checks.map((check) => [check?.path, check]),
  );
  for (const path of REQUIRED_ROUTES) {
    const check = routeByPath.get(path);
    if (
      !isObject(check) ||
      check.status !== 200 ||
      check.passed !== true ||
      check.sameHttpsOrigin !== true
    ) {
      throw new Error(`Browser smoke route check failed for ${path}.`);
    }
    assertSameHttpsOrigin(baseUrl, check.finalUrl, `route ${path}`);
  }

  if (!Array.isArray(record.apiChecks) || record.apiChecks.length !== 5) {
    throw new Error("Browser smoke record lacks complete API safety proof.");
  }
  const apiById = new Map(record.apiChecks.map((check) => [check?.id, check]));
  for (const expected of REQUIRED_API_CHECKS) {
    const check = apiById.get(expected.id);
    if (
      !isObject(check) ||
      check.method !== expected.method ||
      check.path !== expected.path ||
      check.status !== expected.status ||
      check.outcome !== expected.outcome ||
      check.passed !== true ||
      check.sameHttpsOrigin !== true
    ) {
      throw new Error(
        `Browser smoke API safety check failed for ${expected.id}.`,
      );
    }
    assertSameHttpsOrigin(baseUrl, check.finalUrl, `API ${expected.id}`);
  }

  if (
    !isObject(record.assertions) ||
    REQUIRED_ASSERTIONS.some((name) => record.assertions[name] !== true)
  ) {
    throw new Error("Browser smoke record lacks required safety assertions.");
  }
  for (const field of ["consoleErrors", "pageErrors", "requestFailures"]) {
    if (!Array.isArray(record[field]) || record[field].length !== 0) {
      throw new Error(`Browser smoke record contains ${field}.`);
    }
  }

  return record;
}

async function main() {
  const baseUrl = process.env.PLAYWRIGHT_BASE_URL;
  if (!baseUrl || new URL(baseUrl).protocol !== "https:") {
    throw new Error("PLAYWRIGHT_BASE_URL must be an HTTPS URL.");
  }
  const { stdout: headOutput } = await execFile(
    "/usr/bin/git",
    ["rev-parse", "HEAD"],
    { cwd: process.cwd(), encoding: "utf8" },
  );
  const candidateSha = headOutput.trim();
  const temporaryDirectory = await mkdtemp(
    join(tmpdir(), "ghostwell-signed-out-smoke-"),
  );
  const outputPath = join(temporaryDirectory, "browser-smoke.json");

  try {
    const { stdout, stderr } = await execFile(
      process.execPath,
      [
        "scripts/qa/run-signed-out-browser-smoke.mjs",
        "--candidate",
        candidateSha,
        "--base-url",
        baseUrl,
        "--output",
        outputPath,
      ],
      {
        cwd: process.cwd(),
        encoding: "utf8",
        maxBuffer: 20 * 1024 * 1024,
      },
    );
    const record = JSON.parse(await readFile(outputPath, "utf8"));
    assertSignedOutBrowserSmokeRecord(record, candidateSha, baseUrl);
    process.stdout.write(stdout);
    process.stderr.write(stderr);
    process.stdout.write(
      "PASS candidate-bound signed-out HTTPS browser verification.\n",
    );
  } finally {
    await rm(temporaryDirectory, { recursive: true, force: true });
  }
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
  main().catch((error) => {
    process.stderr.write(
      `Signed-out browser verification failed: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  });
}
