import { execFileSync, spawnSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const scanner = join(process.cwd(), "scripts/qa/scan-tracked-secrets.mjs");

function git(cwd: string, ...argumentsList: string[]) {
  return execFileSync("git", argumentsList, { cwd, encoding: "utf8" });
}

function commit(cwd: string, message: string) {
  git(cwd, "add", ".");
  git(
    cwd,
    "-c",
    "user.name=GhostWell Test",
    "-c",
    "user.email=ghostwell-test@example.invalid",
    "commit",
    "-m",
    message,
  );
}

describe("tracked secret scanner", () => {
  it("scans from the repository root, catches dirty and binary values, redacts output, audits history, and rejects shallow clones", async () => {
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "ghostwell-secret-scan-"),
    );
    const repository = join(temporaryDirectory, "source");
    const nested = join(repository, "nested");

    try {
      await mkdir(nested, { recursive: true });
      git(repository, "init", "--quiet");
      await writeFile(join(repository, "config.txt"), "mode=recorded\n");
      await writeFile(join(nested, ".keep"), "nested scan fixture\n");
      commit(repository, "clean baseline");

      const clean = spawnSync(process.execPath, [scanner], {
        cwd: nested,
        encoding: "utf8",
      });
      expect(clean.status).toBe(0);
      expect(clean.stdout).toContain("0 findings");

      const dirtySecret = `${"sk-"}${"b".repeat(30)}`;
      await writeFile(join(repository, "dirty.txt"), `${dirtySecret}\n`);
      const dirty = spawnSync(process.execPath, [scanner], {
        cwd: nested,
        encoding: "utf8",
      });
      expect(dirty.status).toBe(1);
      expect(dirty.stderr).toContain("worktree:dirty.txt");
      expect(dirty.stderr).not.toContain(dirtySecret);
      await rm(join(repository, "dirty.txt"));

      const pathCredential = `${"sk-"}${"p".repeat(30)}`;
      const encryptedKeyPath = `encrypted-${pathCredential}.pem`;
      await writeFile(
        join(repository, encryptedKeyPath),
        `${"-".repeat(5)}BEGIN ${"ENCRYPTED"} PRIVATE KEY${"-".repeat(5)}\nfixture\n`,
      );
      git(repository, "add", encryptedKeyPath);
      const encryptedKey = spawnSync(process.execPath, [scanner], {
        cwd: nested,
        encoding: "utf8",
      });
      expect(encryptedKey.status).toBe(1);
      expect(encryptedKey.stderr).toContain(
        "private-key @ index:encrypted-[REDACTED].pem",
      );
      expect(encryptedKey.stderr).toContain(
        "private-key @ worktree:encrypted-[REDACTED].pem",
      );
      expect(encryptedKey.stderr).not.toContain(pathCredential);
      git(repository, "rm", "--cached", "--quiet", "--", encryptedKeyPath);
      await rm(join(repository, encryptedKeyPath));

      const binarySecret = `${"github_pat_"}${"c".repeat(44)}`;
      await writeFile(
        join(repository, "binary.dat"),
        Buffer.concat([
          Buffer.from([0, 1, 2]),
          Buffer.from(binarySecret),
          Buffer.from([0, 3, 4]),
        ]),
      );
      const binary = spawnSync(process.execPath, [scanner], {
        cwd: nested,
        encoding: "utf8",
      });
      expect(binary.status).toBe(1);
      expect(binary.stderr).toContain("github-pat @ worktree:binary.dat");
      expect(binary.stderr).not.toContain(binarySecret);
      await rm(join(repository, "binary.dat"));

      await writeFile(
        join(repository, "config.txt"),
        `token=${"sk-"}${"a".repeat(30)}\n`,
      );
      commit(repository, "temporary credential");
      await writeFile(join(repository, "config.txt"), "mode=recorded\n");
      commit(repository, "remove credential");

      const historical = spawnSync(process.execPath, [scanner], {
        cwd: repository,
        encoding: "utf8",
      });
      expect(historical.status).toBe(1);
      expect(historical.stderr).toContain("openai-key @ history:config.txt");

      const historicalPathCredential = `${"github_pat_"}${"d".repeat(44)}`;
      const historicalCredentialPath = `retired-${historicalPathCredential}.txt`;
      await writeFile(
        join(repository, historicalCredentialPath),
        `${"AKIA"}${"E".repeat(16)}\n`,
      );
      commit(repository, "historical credential-shaped path");
      git(repository, "rm", "--quiet", "--", historicalCredentialPath);
      commit(repository, "remove historical credential-shaped path");
      const redactedHistory = spawnSync(process.execPath, [scanner], {
        cwd: repository,
        encoding: "utf8",
      });
      expect(redactedHistory.status).toBe(1);
      expect(redactedHistory.stderr).toContain(
        "aws-access-key @ history:retired-[REDACTED].txt",
      );
      expect(redactedHistory.stderr).not.toContain(historicalPathCredential);

      const shallowRepository = join(temporaryDirectory, "shallow");
      git(
        temporaryDirectory,
        "clone",
        "--quiet",
        "--depth=1",
        `file://${repository}`,
        shallowRepository,
      );
      const shallow = spawnSync(process.execPath, [scanner], {
        cwd: shallowRepository,
        encoding: "utf8",
      });
      expect(shallow.status).toBe(1);
      expect(shallow.stderr).toContain("repository is shallow");
    } finally {
      await rm(temporaryDirectory, { recursive: true, force: true });
    }
  });
});
