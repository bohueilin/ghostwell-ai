#!/usr/bin/env node

import { execFileSync, spawnSync } from "node:child_process";
import { lstatSync, readFileSync, readlinkSync, realpathSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

const MAX_BUFFER = 64 * 1024 * 1024;
const GIT_EXECUTABLE = "/usr/bin/git";
const patterns = [
  {
    id: "private-key",
    expression: new RegExp(
      "-".repeat(5) +
        "BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY" +
        "-".repeat(5),
    ),
  },
  { id: "openai-key", expression: new RegExp("sk-" + "[A-Za-z0-9_-]{20,}") },
  {
    id: "anthropic-key",
    expression: new RegExp("sk-ant-" + "[A-Za-z0-9_-]{20,}"),
  },
  {
    id: "aws-access-key",
    expression: new RegExp("(?:AKIA|ASIA)" + "[0-9A-Z]{16}"),
  },
  {
    id: "github-token",
    expression: new RegExp("gh[pousr]_" + "[A-Za-z0-9]{30,}"),
  },
  {
    id: "github-pat",
    expression: new RegExp("github_pat_" + "[A-Za-z0-9_]{40,}"),
  },
  {
    id: "slack-token",
    expression: new RegExp("xox[baprs]-" + "[A-Za-z0-9-]{20,}"),
  },
  {
    id: "stripe-live-key",
    expression: new RegExp("(?:sk|rk)_live_" + "[A-Za-z0-9]{16,}"),
  },
  {
    id: "google-api-key",
    expression: new RegExp("AIza" + "[A-Za-z0-9_-]{35}"),
  },
];

function git(argumentsList, options = {}) {
  return execFileSync(GIT_EXECUTABLE, argumentsList, {
    cwd: options.cwd,
    encoding: Object.hasOwn(options, "encoding") ? options.encoding : "utf8",
    maxBuffer: MAX_BUFFER,
  });
}

function splitNull(value) {
  return value.split("\0").filter(Boolean);
}

function isInside(root, candidate) {
  const fromRoot = relative(root, candidate);
  return (
    fromRoot.length > 0 &&
    fromRoot !== ".." &&
    !fromRoot.startsWith(`..${sep}`) &&
    !isAbsolute(fromRoot)
  );
}

function redactCredentialShapes(value) {
  return patterns.reduce(
    (redacted, pattern) =>
      redacted.replace(
        new RegExp(pattern.expression.source, pattern.expression.flags + "g"),
        "[REDACTED]",
      ),
    value,
  );
}

function reportedLocation(scope, path) {
  return `${scope}:${redactCredentialShapes(path)}`;
}

function scanBytes(bytes, location, findings) {
  const text = bytes.toString("latin1");
  for (const pattern of patterns) {
    if (pattern.expression.test(text)) {
      findings.add(`${pattern.id} @ ${location}`);
    }
  }
}

function readWorktreeEntry(repositoryRoot, path) {
  const candidate = resolve(repositoryRoot, path);
  if (!isInside(repositoryRoot, candidate)) {
    throw new Error(`Tracked path escapes repository root: ${path}.`);
  }
  const fileStat = lstatSync(candidate);
  if (fileStat.isSymbolicLink()) {
    return Buffer.from(readlinkSync(candidate), "utf8");
  }
  if (!fileStat.isFile()) return Buffer.alloc(0);
  return readFileSync(candidate);
}

function blobTypes(repositoryRoot, objectIds) {
  if (objectIds.length === 0) return new Map();
  const result = spawnSync(
    GIT_EXECUTABLE,
    ["cat-file", "--batch-check=%(objectname) %(objecttype)"],
    {
      cwd: repositoryRoot,
      input: `${objectIds.join("\n")}\n`,
      encoding: "utf8",
      maxBuffer: MAX_BUFFER,
    },
  );
  if (result.status !== 0) {
    throw new Error(
      `git cat-file --batch-check failed: ${result.stderr.trim()}`,
    );
  }
  return new Map(
    result.stdout
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [objectId, type] = line.split(" ");
        return [objectId, type];
      }),
  );
}

const repositoryRoot = realpathSync(
  git(["rev-parse", "--show-toplevel"], { cwd: process.cwd() }).trim(),
);
const shallow = git(["rev-parse", "--is-shallow-repository"], {
  cwd: repositoryRoot,
}).trim();
if (shallow === "true") {
  process.stderr.write(
    "FAIL secret scan: repository is shallow, so reachable history cannot be fully audited.\n",
  );
  process.exit(1);
}

const findings = new Set();
const worktreePaths = splitNull(
  git(["ls-files", "--cached", "--others", "--exclude-standard", "-z"], {
    cwd: repositoryRoot,
  }),
);
for (const path of worktreePaths) {
  scanBytes(
    readWorktreeEntry(repositoryRoot, path),
    reportedLocation("worktree", path),
    findings,
  );
}

const indexEntries = splitNull(
  git(["ls-files", "--stage", "-z"], { cwd: repositoryRoot }),
);
const scannedBlobs = new Set();
for (const entry of indexEntries) {
  const match = entry.match(/^\d+ ([0-9a-f]{40,64}) 0\t(.+)$/s);
  if (!match) continue;
  const [, objectId, path] = match;
  if (scannedBlobs.has(objectId)) continue;
  const bytes = git(["cat-file", "blob", objectId], {
    cwd: repositoryRoot,
    encoding: null,
  });
  scanBytes(bytes, reportedLocation("index", path), findings);
  scannedBlobs.add(objectId);
}

const objectLines = git(["rev-list", "--objects", "--all", "HEAD"], {
  cwd: repositoryRoot,
})
  .trim()
  .split("\n")
  .filter(Boolean);
const historicalPaths = new Map();
for (const line of objectLines) {
  const separator = line.indexOf(" ");
  const objectId = separator === -1 ? line : line.slice(0, separator);
  const path = separator === -1 ? "unknown-path" : line.slice(separator + 1);
  historicalPaths.set(objectId, path);
}
const types = blobTypes(repositoryRoot, [...historicalPaths.keys()]);
for (const [objectId, path] of historicalPaths) {
  if (types.get(objectId) !== "blob" || scannedBlobs.has(objectId)) continue;
  const bytes = git(["cat-file", "blob", objectId], {
    cwd: repositoryRoot,
    encoding: null,
  });
  scanBytes(bytes, reportedLocation("history", path), findings);
  scannedBlobs.add(objectId);
}

if (findings.size > 0) {
  for (const finding of [...findings].sort()) {
    process.stderr.write(`credential-shaped finding: ${finding}\n`);
  }
  process.stderr.write(
    `FAIL secret scan: ${findings.size} redacted finding(s) across repository root, index, worktree, and reachable history.\n`,
  );
  process.exitCode = 1;
} else {
  process.stdout.write(
    `PASS secret scan: repository root, index, worktree/untracked source, and ${scannedBlobs.size} reachable blobs scanned raw; 0 findings.\n`,
  );
}
