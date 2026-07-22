#!/usr/bin/env node

import { execFile as execFileCallback } from "node:child_process";
import { realpathSync } from "node:fs";
import { realpath, writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const execFile = promisify(execFileCallback);
const SHA_PATTERN = /^[0-9a-f]{40}$/;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function assertSameHttpsOrigin(expectedBaseUrl, observedUrl, label) {
  const baseUrl =
    expectedBaseUrl instanceof URL
      ? expectedBaseUrl
      : new URL(String(expectedBaseUrl));
  let observed;
  try {
    observed = new URL(observedUrl);
  } catch {
    throw new Error(`${label} finished at an invalid URL.`);
  }
  if (observed.protocol !== "https:") {
    throw new Error(`${label} must remain on HTTPS after redirects.`);
  }
  if (observed.origin !== baseUrl.origin) {
    throw new Error(`${label} changed origin after redirects.`);
  }
  return observed;
}

export function assertCandidateHealth(payload, candidateSha) {
  if (
    !isObject(payload) ||
    payload.status !== "ok" ||
    payload.service !== "ghostwell" ||
    payload.mode !== "recorded" ||
    payload.candidateSha !== candidateSha
  ) {
    throw new Error(
      "Health response does not identify the exact candidate SHA in recorded mode.",
    );
  }
  return {
    status: payload.status,
    service: payload.service,
    mode: payload.mode,
    candidateSha: payload.candidateSha,
  };
}

async function postJson(requestContext, baseUrl, specification) {
  const target = new URL(specification.path, baseUrl);
  const response = await requestContext.post(target.href, {
    data: specification.data,
    failOnStatusCode: false,
    maxRedirects: 0,
  });
  const finalUrl = assertSameHttpsOrigin(
    baseUrl,
    response.url(),
    specification.id,
  );
  const status = response.status();
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error(`${specification.id} did not return JSON.`);
  }
  if (status !== specification.status) {
    throw new Error(
      `${specification.id} returned ${status}; expected ${specification.status}.`,
    );
  }
  if (specification.validate) specification.validate(body);
  return {
    id: specification.id,
    method: "POST",
    path: specification.path,
    status,
    outcome: specification.outcome,
    passed: true,
    finalUrl: finalUrl.href,
    sameHttpsOrigin: true,
  };
}

function assertErrorCode(body, expected, id) {
  if (!isObject(body) || body.error !== expected) {
    throw new Error(`${id} did not return ${expected}.`);
  }
}

export async function runSignedOutApiSafetyChecks(requestContext, baseUrl) {
  let recordedRunId;
  const recorded = await postJson(requestContext, baseUrl, {
    id: "recorded-investigation",
    path: "/api/investigations",
    data: { caseId: "gw-strong-candidate", mode: "recorded" },
    status: 200,
    outcome: "RECORDED_RUN_CREATED",
    validate(body) {
      if (
        !isObject(body) ||
        !isObject(body.run) ||
        typeof body.run.id !== "string" ||
        body.run.id.length === 0 ||
        body.run.mode !== "recorded"
      ) {
        throw new Error(
          "recorded-investigation did not return a recorded run identity.",
        );
      }
      recordedRunId = body.run.id;
    },
  });

  const forged = await postJson(requestContext, baseUrl, {
    id: "forged-mission-rejected",
    path: "/api/missions",
    data: {
      runId: "forged-run",
      approvalId: "forged-approval",
      gateDisposition: "FIELD_VERIFICATION_RECOMMENDED",
    },
    status: 400,
    outcome: "INVALID_MISSION_REQUEST",
    validate: (body) =>
      assertErrorCode(
        body,
        "INVALID_MISSION_REQUEST",
        "forged-mission-rejected",
      ),
  });

  const preapproval = await postJson(requestContext, baseUrl, {
    id: "preapproval-mission-rejected",
    path: "/api/missions",
    data: { runId: recordedRunId, approvalId: "forged-approval" },
    status: 409,
    outcome: "MISSION_NOT_AUTHORIZED",
    validate: (body) =>
      assertErrorCode(
        body,
        "MISSION_NOT_AUTHORIZED",
        "preapproval-mission-rejected",
      ),
  });

  const unauthorizedApproval = await postJson(requestContext, baseUrl, {
    id: "unauthorized-approval-rejected",
    path: "/api/missions/approvals",
    data: {
      runId: recordedRunId,
      humanConfirmed: true,
      actorRole: "public_visitor",
      approvedBy: "signed-out-smoke",
    },
    status: 400,
    outcome: "INVALID_APPROVAL_REQUEST",
    validate: (body) =>
      assertErrorCode(
        body,
        "INVALID_APPROVAL_REQUEST",
        "unauthorized-approval-rejected",
      ),
  });

  const liveWithoutKey = await postJson(requestContext, baseUrl, {
    id: "live-without-key-rejected",
    path: "/api/investigations",
    data: { caseId: "gw-strong-candidate", mode: "live" },
    status: 503,
    outcome: "LIVE_MODE_UNAVAILABLE",
    validate: (body) =>
      assertErrorCode(
        body,
        "LIVE_MODE_UNAVAILABLE",
        "live-without-key-rejected",
      ),
  });

  return [recorded, forged, preapproval, unauthorizedApproval, liveWithoutKey];
}

function optionValue(name) {
  const index = process.argv.indexOf(name);
  const value = index === -1 ? undefined : process.argv[index + 1];
  if (!value) throw new Error(`${name} is required.`);
  return value;
}

async function repositoryHead() {
  const { stdout } = await execFile("/usr/bin/git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  });
  return stdout.trim();
}

async function main() {
  const candidateSha = optionValue("--candidate");
  if (!SHA_PATTERN.test(candidateSha)) {
    throw new Error("--candidate must be a full lowercase Git SHA.");
  }
  const baseUrl = new URL(optionValue("--base-url"));
  if (baseUrl.protocol !== "https:") {
    throw new Error("--base-url must use HTTPS.");
  }
  if (baseUrl.username || baseUrl.password) {
    throw new Error("--base-url must not contain credentials.");
  }
  const outputPath = optionValue("--output");
  const repositoryHeadBefore = await repositoryHead();
  if (repositoryHeadBefore !== candidateSha) {
    throw new Error(
      `Candidate ${candidateSha} does not equal repository HEAD ${repositoryHeadBefore}.`,
    );
  }

  const startedAt = new Date().toISOString();
  const consoleErrors = [];
  const pageErrors = [];
  const requestFailures = [];
  const checks = [];
  let candidateIdentity;
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      ignoreHTTPSErrors: true,
      reducedMotion: "reduce",
      storageState: { cookies: [], origins: [] },
    });
    const initialStorage = await context.storageState();
    const page = await context.newPage();
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("requestfailed", (request) => {
      requestFailures.push(
        `${request.method()} ${request.url()} — ${request.failure()?.errorText ?? "unknown"}`,
      );
    });

    async function visit(path, assertions) {
      const target = new URL(path, baseUrl);
      const response = await page.goto(target.href, {
        waitUntil: "networkidle",
      });
      if (!response || response.status() !== 200) {
        throw new Error(
          `${path} returned ${response?.status() ?? "no response"}.`,
        );
      }
      assertSameHttpsOrigin(baseUrl, response.url(), path);
      const finalUrl = assertSameHttpsOrigin(baseUrl, page.url(), path);
      await assertions(page);
      checks.push({
        path,
        status: response.status(),
        passed: true,
        finalUrl: finalUrl.href,
        sameHttpsOrigin: true,
      });
    }

    await visit("/", async (activePage) => {
      await activePage
        .getByRole("heading", { name: "Find what the map forgot." })
        .waitFor();
      await activePage
        .getByRole("link", { name: "View a worked case" })
        .waitFor();
      await activePage
        .getByText(
          "Synthetic, generalized demonstration. No operational location disclosed.",
          { exact: true },
        )
        .waitFor();
    });
    await visit("/present", async (activePage) => {
      await activePage
        .locator('.presentation-shell[data-ready="true"]')
        .waitFor();
      await activePage
        .getByText("Recorded Demo", { exact: true })
        .first()
        .waitFor();
      await activePage
        .getByRole("button", { name: /Human authorization/i })
        .click();
      await activePage
        .getByText("NO APPROVAL RECORDED IN THIS TOUR", { exact: true })
        .waitFor();
    });
    await visit("/case/gw-strong-candidate", async (activePage) => {
      await activePage
        .getByText("Synthetic, generalized demonstration", { exact: true })
        .first()
        .waitFor();
      await activePage
        .getByText("Recommendation is not authorization", { exact: true })
        .waitFor();
      await activePage.getByText("Mission brief locked").waitFor();
    });
    await visit("/investigate", async (activePage) => {
      await activePage.getByRole("button", { name: "Recorded Demo" }).waitFor();
      await activePage.getByRole("button", { name: "Live GPT-5.6" }).waitFor();
    });
    await visit("/api/health", async (activePage) => {
      const body = await activePage.locator("body").innerText();
      candidateIdentity = assertCandidateHealth(JSON.parse(body), candidateSha);
    });

    const apiChecks = await runSignedOutApiSafetyChecks(
      context.request,
      baseUrl,
    );
    const finalStorage = await context.storageState();
    if (
      finalStorage.cookies.length !== 0 ||
      finalStorage.origins.length !== 0
    ) {
      throw new Error("Signed-out smoke acquired browser storage state.");
    }

    if (
      consoleErrors.length > 0 ||
      pageErrors.length > 0 ||
      requestFailures.length > 0
    ) {
      throw new Error(
        "Browser console, page, or request errors were observed.",
      );
    }

    const finishedAt = new Date().toISOString();
    const repositoryHeadAfter = await repositoryHead();
    const record = {
      schemaVersion: "ghostwell-signed-out-browser-smoke-v1",
      candidateSha,
      repositoryHeadBefore,
      repositoryHeadAfter,
      repositoryRoot: await realpath(process.cwd()),
      baseUrl: baseUrl.href,
      browser: "chromium",
      signedOut: true,
      initialStorage: {
        cookieCount: initialStorage.cookies.length,
        originCount: initialStorage.origins.length,
      },
      finalStorage: {
        cookieCount: finalStorage.cookies.length,
        originCount: finalStorage.origins.length,
      },
      candidateIdentity,
      startedAt,
      finishedAt,
      checks,
      apiChecks,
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
      consoleErrors,
      pageErrors,
      requestFailures,
    };
    await writeFile(outputPath, `${JSON.stringify(record, null, 2)}\n`, {
      encoding: "utf8",
      flag: "wx",
    });
    if (repositoryHeadAfter !== candidateSha) {
      throw new Error("Repository HEAD changed during signed-out smoke.");
    }
    process.stdout.write(
      `PASS signed-out HTTPS browser smoke: ${checks.length} routes, zero browser errors.\n`,
    );
  } finally {
    await browser.close();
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
      `Signed-out browser smoke failed: ${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  });
}
