import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const runner = join(process.cwd(), "scripts/qa/run-command-evidence.mjs");

function git(cwd: string, ...argumentsList: string[]) {
  return execFileSync("/usr/bin/git", argumentsList, {
    cwd,
    encoding: "utf8",
  }).trim();
}

async function createRepository() {
  const temporaryDirectory = await mkdtemp(
    join(tmpdir(), "ghostwell-command-evidence-"),
  );
  const repository = join(temporaryDirectory, "repository");
  await mkdir(repository);
  git(repository, "init", "--quiet");
  await writeFile(join(repository, ".gitignore"), "ignored.log\n");
  await writeFile(join(repository, "tracked.txt"), "baseline\n");
  git(repository, "add", ".");
  git(
    repository,
    "-c",
    "user.name=GhostWell Test",
    "-c",
    "user.email=ghostwell-test@example.invalid",
    "commit",
    "--quiet",
    "-m",
    "baseline",
  );
  return {
    temporaryDirectory,
    repository,
    headSha: git(repository, "rev-parse", "HEAD"),
  };
}

function runEvidence(
  repository: string,
  candidateSha: string,
  outputPath: string,
  command: string[],
  extraArguments: string[] = [],
) {
  return spawnSync(
    process.execPath,
    [
      runner,
      "--candidate",
      candidateSha,
      "--output",
      outputPath,
      ...extraArguments,
      "--",
      ...command,
    ],
    {
      cwd: repository,
      encoding: "utf8",
      env: {
        ...process.env,
        PLAYWRIGHT_BASE_URL: "http://127.0.0.1:4311",
      },
    },
  );
}

describe("candidate-bound command evidence runner", () => {
  it("injects the exact candidate identity into the command runtime", async () => {
    const { temporaryDirectory, repository, headSha } =
      await createRepository();
    const outputPath = join(temporaryDirectory, "identity.json");
    try {
      const result = runEvidence(repository, headSha, outputPath, [
        "node",
        "-e",
        "process.stdout.write(`${process.env.GHOSTWELL_CANDIDATE_SHA}|${process.env.VITE_GHOSTWELL_CANDIDATE_SHA}`)",
      ]);

      expect(result.status).toBe(0);
      expect(result.stdout).toBe(`${headSha}|${headSha}`);
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });

  it("clears an inherited browser target unless it is explicitly recorded", async () => {
    const { temporaryDirectory, repository, headSha } =
      await createRepository();
    try {
      const unrecorded = runEvidence(
        repository,
        headSha,
        join(temporaryDirectory, "unrecorded-base.json"),
        [
          "node",
          "-e",
          'process.stdout.write(process.env.PLAYWRIGHT_BASE_URL ?? "unset")',
        ],
      );
      expect(unrecorded.status).toBe(0);
      expect(unrecorded.stdout).toBe("unset");

      const recorded = runEvidence(
        repository,
        headSha,
        join(temporaryDirectory, "recorded-base.json"),
        [
          "node",
          "-e",
          'process.stdout.write(process.env.PLAYWRIGHT_BASE_URL ?? "unset")',
        ],
        ["--record-env", "PLAYWRIGHT_BASE_URL"],
      );
      expect(recorded.status).toBe(0);
      expect(recorded.stdout).toBe("http://127.0.0.1:4311");
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });

  it("records the exact command, environment, HEAD, output hashes, and exit code", async () => {
    const { temporaryDirectory, repository, headSha } =
      await createRepository();
    const outputPath = join(temporaryDirectory, "command.json");
    const command = [
      "node",
      "-e",
      'process.stdout.write("candidate command passed\\n")',
    ];

    try {
      const result = runEvidence(repository, headSha, outputPath, command, [
        "--record-env",
        "PLAYWRIGHT_BASE_URL",
      ]);
      expect(result.status).toBe(0);
      expect(result.stdout).toContain("candidate command passed");

      const record = JSON.parse(await readFile(outputPath, "utf8"));
      expect(record).toMatchObject({
        schemaVersion: "ghostwell-command-evidence-v1",
        candidateSha: headSha,
        repositoryHeadBefore: headSha,
        repositoryHeadAfter: headSha,
        repositoryRoot: realpathSync(repository),
        command,
        environment: {
          PLAYWRIGHT_BASE_URL: "http://127.0.0.1:4311",
        },
        exitCode: 0,
        signal: null,
        stdout: "candidate command passed\n",
        stderr: "",
      });
      expect(record.stdoutSha256).toBe(
        createHash("sha256").update(record.stdout).digest("hex"),
      );
      expect(record.stderrSha256).toBe(
        createHash("sha256").update(record.stderr).digest("hex"),
      );

      const wrongCandidate = runEvidence(
        repository,
        "0".repeat(40),
        join(temporaryDirectory, "wrong.json"),
        command,
      );
      expect(wrongCandidate.status).toBe(1);
      expect(wrongCandidate.stderr).toContain("does not equal repository HEAD");
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });

  it.each([
    {
      state: "modified tracked",
      arrange: async (repository: string) => {
        await writeFile(join(repository, "tracked.txt"), "modified\n");
      },
    },
    {
      state: "staged",
      arrange: async (repository: string) => {
        await writeFile(join(repository, "staged.txt"), "staged\n");
        git(repository, "add", "staged.txt");
      },
    },
    {
      state: "untracked nonignored",
      arrange: async (repository: string) => {
        await writeFile(join(repository, "untracked.txt"), "untracked\n");
      },
    },
  ])("rejects a $state repository before execution", async ({ arrange }) => {
    const { temporaryDirectory, repository, headSha } =
      await createRepository();
    try {
      await arrange(repository);
      const result = runEvidence(
        repository,
        headSha,
        join(temporaryDirectory, "dirty-before.json"),
        ["node", "-e", "process.exit(0)"],
      );

      expect(result.status).toBe(1);
      expect(result.stderr).toContain(
        "Repository must be clean before command evidence execution",
      );
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });

  it("allows ignored files but rejects repository changes made by the command", async () => {
    const { temporaryDirectory, repository, headSha } =
      await createRepository();
    try {
      await writeFile(join(repository, "ignored.log"), "allowed\n");
      const ignoredResult = runEvidence(
        repository,
        headSha,
        join(temporaryDirectory, "ignored.json"),
        ["node", "-e", "process.exit(0)"],
      );
      expect(ignoredResult.status).toBe(0);

      const dirtyAfter = runEvidence(
        repository,
        headSha,
        join(temporaryDirectory, "dirty-after.json"),
        [
          "node",
          "-e",
          'require("node:fs").writeFileSync("generated.txt", "dirty\\n")',
        ],
      );
      expect(dirtyAfter.status).toBe(1);
      expect(dirtyAfter.stderr).toContain(
        "Repository must be clean after command evidence execution",
      );
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });

  it("rejects a command that changes repository HEAD", async () => {
    const { temporaryDirectory, repository, headSha } =
      await createRepository();
    try {
      const result = runEvidence(
        repository,
        headSha,
        join(temporaryDirectory, "head-change.json"),
        [
          "node",
          "-e",
          'require("node:child_process").execFileSync("/usr/bin/git", ["-c", "user.name=GhostWell Test", "-c", "user.email=ghostwell-test@example.invalid", "commit", "--quiet", "--allow-empty", "-m", "move head"])',
        ],
      );
      expect(result.status).toBe(1);
      expect(result.stderr).toContain(
        "Repository HEAD changed while command evidence ran",
      );
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });
});
