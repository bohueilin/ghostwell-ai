#!/usr/bin/env node

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { realpath } from "node:fs/promises";
import { writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { promisify } from "node:util";
import { execFile as execFileCallback } from "node:child_process";

const execFile = promisify(execFileCallback);
const SHA_PATTERN = /^[0-9a-f]{40}$/;

function optionValue(argumentsList, name) {
  const index = argumentsList.indexOf(name);
  if (index === -1 || !argumentsList[index + 1]) {
    throw new Error(`${name} is required.`);
  }
  return argumentsList[index + 1];
}

function repeatedOptionValues(argumentsList, name) {
  const values = [];
  for (let index = 0; index < argumentsList.length; index += 1) {
    if (argumentsList[index] === name) {
      const value = argumentsList[index + 1];
      if (!value) throw new Error(`${name} requires a value.`);
      values.push(value);
      index += 1;
    }
  }
  return values;
}

async function repositoryHead() {
  const { stdout } = await execFile("/usr/bin/git", ["rev-parse", "HEAD"], {
    encoding: "utf8",
  });
  return stdout.trim();
}

async function assertRepositoryClean(phase) {
  const { stdout } = await execFile(
    "/usr/bin/git",
    ["status", "--porcelain=v1", "--untracked-files=all"],
    { encoding: "utf8" },
  );
  if (stdout.trim().length > 0) {
    throw new Error(`Repository must be clean ${phase}.`);
  }
}

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

async function trustedExecutable(commandName) {
  if (commandName === "node") return realpath(process.execPath);
  if (commandName === "npm") {
    return realpath(resolve(dirname(process.execPath), "npm"));
  }
  if (commandName === "/bin/test") return realpath("/bin/test");
  throw new Error(`Command is not allowlisted: ${commandName}.`);
}

async function run(command, environment, candidateSha) {
  const executable = await trustedExecutable(command[0]);
  const runtimeEnvironment = {
    ...process.env,
    PATH: `${dirname(process.execPath)}:/usr/bin:/bin`,
    CI: "1",
  };
  delete runtimeEnvironment.OPENAI_API_KEY;
  delete runtimeEnvironment.LIVE_AI_ENABLED;
  delete runtimeEnvironment.NODE_OPTIONS;
  delete runtimeEnvironment.NODE_PATH;
  delete runtimeEnvironment.PLAYWRIGHT_BASE_URL;
  Object.assign(runtimeEnvironment, environment);
  runtimeEnvironment.GHOSTWELL_CANDIDATE_SHA = candidateSha;
  runtimeEnvironment.VITE_GHOSTWELL_CANDIDATE_SHA = candidateSha;
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(executable, command.slice(1), {
      cwd: process.cwd(),
      env: runtimeEnvironment,
      shell: false,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", rejectPromise);
    child.on("close", (exitCode, signal) => {
      resolvePromise({ exitCode, signal, stdout, stderr });
    });
  });
}

async function main() {
  const separatorIndex = process.argv.indexOf("--");
  if (separatorIndex === -1) {
    throw new Error("A -- separator and command are required.");
  }
  const runnerArguments = process.argv.slice(2, separatorIndex);
  const command = process.argv.slice(separatorIndex + 1);
  if (command.length === 0) throw new Error("A command is required after --.");

  const candidateSha = optionValue(runnerArguments, "--candidate");
  if (!SHA_PATTERN.test(candidateSha)) {
    throw new Error("--candidate must be a full lowercase Git SHA.");
  }
  const outputPath = optionValue(runnerArguments, "--output");
  const environment = Object.fromEntries(
    repeatedOptionValues(runnerArguments, "--record-env")
      .sort((left, right) => left.localeCompare(right, "en-US"))
      .map((name) => {
        const value = process.env[name];
        if (!value)
          throw new Error(`Recorded environment variable ${name} is empty.`);
        return [name, value];
      }),
  );

  const repositoryHeadBefore = await repositoryHead();
  if (repositoryHeadBefore !== candidateSha) {
    throw new Error(
      `Candidate ${candidateSha} does not equal repository HEAD ${repositoryHeadBefore}.`,
    );
  }
  await assertRepositoryClean("before command evidence execution");

  const startedAt = new Date().toISOString();
  const result = await run(command, environment, candidateSha);
  const finishedAt = new Date().toISOString();
  const repositoryHeadAfter = await repositoryHead();
  if (repositoryHeadAfter !== candidateSha) {
    throw new Error("Repository HEAD changed while command evidence ran.");
  }
  await assertRepositoryClean("after command evidence execution");
  const record = {
    schemaVersion: "ghostwell-command-evidence-v1",
    candidateSha,
    repositoryHeadBefore,
    repositoryHeadAfter,
    repositoryRoot: await realpath(process.cwd()),
    startedAt,
    finishedAt,
    command,
    environment,
    exitCode: result.exitCode,
    signal: result.signal,
    stdout: result.stdout,
    stderr: result.stderr,
    stdoutSha256: sha256(result.stdout),
    stderrSha256: sha256(result.stderr),
  };
  await writeFile(outputPath, `${JSON.stringify(record, null, 2)}\n`, {
    encoding: "utf8",
    flag: "wx",
  });

  process.stdout.write(result.stdout);
  process.stderr.write(result.stderr);
  if (result.exitCode !== 0 || result.signal !== null) {
    process.exitCode = result.exitCode ?? 1;
  }
}

main().catch((error) => {
  process.stderr.write(
    `Command evidence runner failed: ${error instanceof Error ? error.message : String(error)}\n`,
  );
  process.exitCode = 1;
});
