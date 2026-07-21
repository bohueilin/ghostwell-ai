import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { afterEach, describe, expect, it } from "vitest";

import { getPublicCase, listPublicCases } from "../../src/data/case-repository";
import { evaluateEvidence } from "../../src/policy/evidence-gate";
import { validateDataRoot } from "../../scripts/data/validate-data.mjs";

const TEST_DIRECTORY = dirname(fileURLToPath(import.meta.url));
const REPOSITORY_ROOT = resolve(TEST_DIRECTORY, "../..");
const temporaryDirectories: string[] = [];

const EXPECTED_ARCHETYPES = [
  "aerial_confounder",
  "disagreement",
  "documented_duplicate",
  "negative_control",
  "poor_modern_imagery",
  "strong_candidate",
] as const;

const ALLOWED_PROVENANCE_LABELS = [
  "Real public source",
  "Curated derivative",
  "Synthetic demonstration",
  "Recorded model output",
] as const;

const MODEL_SUPPORTED_IMAGE_TYPES = new Map<string, readonly string[]>([
  ["image/png", [".png"]],
  ["image/jpeg", [".jpg", ".jpeg"]],
  ["image/webp", [".webp"]],
  ["image/gif", [".gif"]],
] as const);

type ProvenanceManifest = {
  allowedLabels: string[];
  sources: Array<{
    sourceId: string;
    sourceName: string;
    sourceUrl: string;
    accessDate: string;
    licenseOrUsageNote: string;
    transformationNote: string;
    label: string;
  }>;
  artifacts: Array<{
    artifactId: string;
    path: string;
    sourceId: string;
    label: string;
    description: string;
    transformationNote: string;
  }>;
};

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

function collectForbiddenPublicKeys(value: unknown, location = "$"): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) =>
      collectForbiddenPublicKeys(entry, `${location}[${index}]`),
    );
  }

  if (value === null || typeof value !== "object") {
    return [];
  }

  const forbidden =
    /^(?:lat|latitude|lon|lng|longitude|coordinate|coordinates)$/i;

  return Object.entries(value).flatMap(([key, entry]) => {
    const nextLocation = `${location}.${key}`;
    const ownViolation = forbidden.test(key) ? [nextLocation] : [];
    return ownViolation.concat(collectForbiddenPublicKeys(entry, nextLocation));
  });
}

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { force: true, recursive: true });
  }
});

describe("GhostWell public case pack", () => {
  it("loads six unique cases covering the required archetypes", () => {
    const cases = listPublicCases();

    expect(cases).toHaveLength(6);
    expect(new Set(cases.map(({ id }) => id)).size).toBe(6);
    expect(cases.map(({ archetype }) => archetype).sort()).toEqual(
      EXPECTED_ARCHETYPES,
    );

    for (const summary of cases) {
      expect(Object.keys(summary).sort()).toEqual([
        "archetype",
        "id",
        "publicLocation",
        "summary",
        "title",
      ]);
      expect(getPublicCase(summary.id).id).toBe(summary.id);
    }
  });

  it("publishes county/state/country locations only", () => {
    for (const summary of listPublicCases()) {
      const location = getPublicCase(summary.id).publicLocation;

      expect(Object.keys(location).sort()).toEqual([
        "country",
        "county",
        "state",
      ]);
      expect(location.county).toMatch(/ County$/);
      expect(location.state).toMatch(/^[A-Z][a-z]+(?: [A-Z][a-z]+)*$/);
      expect(location.country).toBe("United States");
    }
  });

  it("contains no coordinate-shaped keys in public JSON", () => {
    const publicJsonPaths = [
      ...EXPECTED_ARCHETYPES.map((archetype) =>
        join(REPOSITORY_ROOT, "data", "cases", `${archetype}.json`),
      ),
      ...listPublicCases().map(({ id }) =>
        join(REPOSITORY_ROOT, "public", "demo", "recorded", `${id}.json`),
      ),
    ];

    const violations = publicJsonPaths.flatMap((path) =>
      collectForbiddenPublicKeys(readJson<unknown>(path), path),
    );

    expect(violations).toEqual([]);
  });

  it("links every visible asset and recorded output to complete provenance", () => {
    const manifest = readJson<ProvenanceManifest>(
      join(REPOSITORY_ROOT, "data", "provenance.json"),
    );
    const allowedLabels = new Set(ALLOWED_PROVENANCE_LABELS);
    const sources = new Map(
      manifest.sources.map((source) => [source.sourceId, source]),
    );
    const artifacts = new Map(
      manifest.artifacts.map((artifact) => [artifact.artifactId, artifact]),
    );

    expect(manifest.allowedLabels).toEqual(ALLOWED_PROVENANCE_LABELS);

    for (const source of sources.values()) {
      expect(source.sourceName).not.toBe("");
      expect(source.sourceUrl).not.toBe("");
      expect(source.accessDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(source.licenseOrUsageNote).not.toBe("");
      expect(source.transformationNote).not.toBe("");
      expect(allowedLabels.has(source.label as never)).toBe(true);
    }

    for (const summary of listPublicCases()) {
      const publicCase = getPublicCase(summary.id);
      const caseSourceIds = new Set(
        publicCase.provenance.map(({ sourceId }) => sourceId),
      );
      const referencedAssets = [
        ...publicCase.assets,
        publicCase.recordedOutput,
      ];

      for (const asset of referencedAssets) {
        const artifact = artifacts.get(asset.provenanceArtifactId);
        expect(artifact).toBeDefined();
        expect(artifact?.path).toBe("uri" in asset ? asset.uri : asset.path);
        expect(artifact?.sourceId).toBe(asset.sourceId);
        expect(artifact?.label).toBe(asset.provenanceLabel);
        expect(sources.has(asset.sourceId)).toBe(true);
        expect(allowedLabels.has(asset.provenanceLabel as never)).toBe(true);
        expect(
          existsSync(
            join(
              REPOSITORY_ROOT,
              "public",
              "uri" in asset ? asset.uri : asset.path,
            ),
          ),
        ).toBe(true);

        if ("uri" in asset) {
          expect(caseSourceIds.has(asset.sourceId)).toBe(true);
        }
      }

      expect(publicCase.recordedOutput.provenanceLabel).toBe(
        "Recorded model output",
      );
    }
  });

  it("uses existing model-supported raster files for every evidence asset", () => {
    for (const summary of listPublicCases()) {
      const publicCase = getPublicCase(summary.id);

      for (const asset of publicCase.assets) {
        const allowedExtensions = MODEL_SUPPORTED_IMAGE_TYPES.get(
          asset.mediaType,
        );

        expect(allowedExtensions, `${asset.id} media type`).toBeDefined();
        expect(
          allowedExtensions?.some((extension) =>
            asset.uri.endsWith(extension),
          ) ?? false,
          `${asset.id} file extension`,
        ).toBe(true);
        expect(
          existsSync(join(REPOSITORY_ROOT, "public", asset.uri)),
          `${asset.id} file exists`,
        ).toBe(true);
      }
    }
  });

  it("grounds the documented-record scenario in the CC0 USGS DOW release without reproducing source positions", () => {
    const manifest = readJson<ProvenanceManifest>(
      join(REPOSITORY_ROOT, "data", "provenance.json"),
    );
    const usgsSource = manifest.sources.find(
      ({ sourceId }) => sourceId === "usgs-dow-2022",
    );
    const documentedCase = getPublicCase("gw-documented-duplicate");

    expect(usgsSource).toMatchObject({
      label: "Real public source",
      sourceUrl: "https://doi.org/10.5066/P91PJETI",
    });
    expect(usgsSource?.licenseOrUsageNote).toContain("CC0 1.0 Universal");
    expect(usgsSource?.transformationNote).toContain(
      "No source row or source coordinate is reproduced",
    );
    expect(documentedCase.contextSourceIds).toContain("usgs-dow-2022");
  });

  it("records the required deterministic demonstration outcomes", () => {
    const expectedOutcomes = new Map([
      ["gw-strong-candidate", "FIELD_VERIFICATION_RECOMMENDED"],
      ["gw-documented-duplicate", "DESK_REVIEW"],
      ["gw-aerial-confounder", "REJECTED"],
      ["gw-poor-modern-imagery", "DESK_REVIEW"],
      ["gw-negative-control", "REJECTED"],
      ["gw-disagreement", "REJECTED"],
    ]);

    for (const [caseId, expectedDisposition] of expectedOutcomes) {
      const recordedPath = join(
        REPOSITORY_ROOT,
        "public",
        "demo",
        "recorded",
        `${caseId}.json`,
      );
      const recorded = readJson<{
        caseId: string;
        provenanceLabel: string;
        outputs: { gate: { disposition: string } };
      }>(recordedPath);

      expect(recorded.caseId).toBe(caseId);
      expect(recorded.provenanceLabel).toBe("Recorded model output");
      expect(recorded.outputs.gate.disposition).toBe(expectedDisposition);
    }
  });

  it("keeps case and recorded expectations aligned with authoritative policy", () => {
    for (const summary of listPublicCases()) {
      const publicCase = getPublicCase(summary.id);
      const recorded = readJson<{
        outputs: {
          map: { confidence: number };
          aerial: { confidence: number };
          registry: {
            relationship:
              | "POSSIBLE_DUPLICATE"
              | "NO_DOCUMENTED_MATCH_WITHIN_100M"
              | "AMBIGUOUS"
              | "NO_DATA";
            coordinateQuality: "high" | "medium" | "low" | "unknown";
          };
          skeptic: {
            verdict:
              "LIKELY_FALSE_POSITIVE" | "UNRESOLVED" | "PLAUSIBLE_CANDIDATE";
          };
          gate: { disposition: string };
        };
      }>(
        join(
          REPOSITORY_ROOT,
          "public",
          "demo",
          "recorded",
          `${publicCase.id}.json`,
        ),
      );
      const authoritativeDisposition = evaluateEvidence({
        historicalSymbolScore: recorded.outputs.map.confidence,
        modernVisualScore: recorded.outputs.aerial.confidence,
        registryRelationship: recorded.outputs.registry.relationship,
        independentSourceTypes: 3,
        coordinateQuality: recorded.outputs.registry.coordinateQuality,
        skepticVerdict: recorded.outputs.skeptic.verdict,
      }).disposition;

      expect(publicCase.expectedDisposition, `${publicCase.id} case`).toBe(
        authoritativeDisposition,
      );
      expect(
        recorded.outputs.gate.disposition,
        `${publicCase.id} recording`,
      ).toBe(authoritativeDisposition);
    }
  });
});

describe("data manifest validator", () => {
  it("accepts the checked-in six-case pack", () => {
    const result = validateDataRoot(REPOSITORY_ROOT);

    expect(result).toEqual({ caseCount: 6, errors: [], ok: true });
    expect(
      execFileSync(
        process.execPath,
        [join(REPOSITORY_ROOT, "scripts", "data", "validate-data.mjs")],
        { cwd: REPOSITORY_ROOT, encoding: "utf8" },
      ),
    ).toContain("Validated 6 GhostWell demo cases");
  });

  it("rejects missing assets and coordinate-shaped public keys", () => {
    const fixtureRoot = mkdtempSync(join(tmpdir(), "ghostwell-data-test-"));
    temporaryDirectories.push(fixtureRoot);
    cpSync(join(REPOSITORY_ROOT, "data"), join(fixtureRoot, "data"), {
      recursive: true,
    });
    cpSync(
      join(REPOSITORY_ROOT, "public", "demo"),
      join(fixtureRoot, "public", "demo"),
      { recursive: true },
    );

    const casePath = join(
      fixtureRoot,
      "data",
      "cases",
      "strong_candidate.json",
    );
    const publicCase = readJson<Record<string, unknown>>(casePath);
    publicCase.latitude = 40;
    const assets = publicCase.assets as Array<Record<string, unknown>>;
    if (assets[0]) {
      assets[0].sourceId = "unknown-source";
    }
    writeFileSync(casePath, JSON.stringify(publicCase));

    const missingAsset = join(
      fixtureRoot,
      "public",
      "demo",
      "cases",
      "gw-strong-candidate-historical.png",
    );
    rmSync(missingAsset);

    const result = validateDataRoot(fixtureRoot);

    expect(result.ok).toBe(false);
    expect(result.errors.join("\n")).toContain("forbidden public key latitude");
    expect(result.errors.join("\n")).toContain(
      "missing asset public/demo/cases/gw-strong-candidate-historical.png",
    );
    expect(result.errors.join("\n")).toContain(
      "references unknown case provenance source unknown-source",
    );
  });

  it("rejects vector evidence references from the model-bound case pack", () => {
    const fixtureRoot = mkdtempSync(join(tmpdir(), "ghostwell-data-test-"));
    temporaryDirectories.push(fixtureRoot);
    cpSync(join(REPOSITORY_ROOT, "data"), join(fixtureRoot, "data"), {
      recursive: true,
    });
    cpSync(
      join(REPOSITORY_ROOT, "public", "demo"),
      join(fixtureRoot, "public", "demo"),
      { recursive: true },
    );

    const casePath = join(
      fixtureRoot,
      "data",
      "cases",
      "strong_candidate.json",
    );
    const publicCase = readJson<Record<string, unknown>>(casePath);
    const assets = publicCase.assets as Array<Record<string, unknown>>;
    if (assets[0]) {
      assets[0].mediaType = "image/svg+xml";
      assets[0].uri = "/demo/cases/gw-strong-candidate-historical.svg";
    }
    writeFileSync(casePath, JSON.stringify(publicCase));

    const result = validateDataRoot(fixtureRoot);

    expect(result.ok).toBe(false);
    expect(result.errors.join("\n")).toContain(
      "unsupported model image media type image/svg+xml",
    );
  });

  it("rejects raster declarations whose file signature is not raster", () => {
    const fixtureRoot = mkdtempSync(join(tmpdir(), "ghostwell-data-test-"));
    temporaryDirectories.push(fixtureRoot);
    cpSync(join(REPOSITORY_ROOT, "data"), join(fixtureRoot, "data"), {
      recursive: true,
    });
    cpSync(
      join(REPOSITORY_ROOT, "public", "demo"),
      join(fixtureRoot, "public", "demo"),
      { recursive: true },
    );

    writeFileSync(
      join(
        fixtureRoot,
        "public",
        "demo",
        "cases",
        "gw-strong-candidate-historical.png",
      ),
      '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
    );

    const result = validateDataRoot(fixtureRoot);

    expect(result.ok).toBe(false);
    expect(result.errors.join("\n")).toContain(
      "declares image/png but file content is not a supported raster image",
    );
  });
});
