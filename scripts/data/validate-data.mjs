#!/usr/bin/env node

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const EXPECTED_ARCHETYPES = [
  "aerial_confounder",
  "disagreement",
  "documented_duplicate",
  "negative_control",
  "poor_modern_imagery",
  "strong_candidate",
];

const ALLOWED_LABELS = [
  "Real public source",
  "Curated derivative",
  "Synthetic demonstration",
  "Recorded model output",
];

const ALLOWED_DISPOSITIONS = new Set([
  "REJECTED",
  "DESK_REVIEW",
  "FIELD_VERIFICATION_RECOMMENDED",
]);

const MODEL_IMAGE_EXTENSIONS = new Map([
  ["image/png", [".png"]],
  ["image/jpeg", [".jpg", ".jpeg"]],
  ["image/webp", [".webp"]],
  ["image/gif", [".gif"]],
]);

const FORBIDDEN_PUBLIC_KEY =
  /^(?:lat|latitude|lon|lng|longitude|coordinate|coordinates)$/i;

function parseJson(path, errors) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`invalid JSON ${path}: ${String(error)}`);
    return null;
  }
}

function requireString(record, key, location, errors) {
  if (typeof record?.[key] !== "string" || record[key].trim() === "") {
    errors.push(`${location} missing ${key}`);
    return null;
  }

  return record[key];
}

function collectForbiddenKeys(value, location, errors) {
  if (Array.isArray(value)) {
    value.forEach((entry, index) =>
      collectForbiddenKeys(entry, `${location}[${index}]`, errors),
    );
    return;
  }

  if (value === null || typeof value !== "object") {
    return;
  }

  for (const [key, entry] of Object.entries(value)) {
    if (FORBIDDEN_PUBLIC_KEY.test(key)) {
      errors.push(`${location} has forbidden public key ${key}`);
    }
    collectForbiddenKeys(entry, `${location}.${key}`, errors);
  }
}

function artifactPath(root, manifestPath) {
  if (manifestPath.startsWith("/demo/")) {
    return join(root, "public", manifestPath);
  }

  if (manifestPath.startsWith("data/")) {
    return join(root, manifestPath);
  }

  return null;
}

function normalizedRelative(root, path) {
  return relative(root, path).split(sep).join("/");
}

function detectRasterMediaType(path) {
  try {
    const header = readFileSync(path).subarray(0, 12);

    if (
      header.length >= 8 &&
      header[0] === 0x89 &&
      header[1] === 0x50 &&
      header[2] === 0x4e &&
      header[3] === 0x47 &&
      header[4] === 0x0d &&
      header[5] === 0x0a &&
      header[6] === 0x1a &&
      header[7] === 0x0a
    ) {
      return "image/png";
    }
    if (
      header.length >= 3 &&
      header[0] === 0xff &&
      header[1] === 0xd8 &&
      header[2] === 0xff
    ) {
      return "image/jpeg";
    }
    if (
      header.subarray(0, 6).toString("ascii") === "GIF87a" ||
      header.subarray(0, 6).toString("ascii") === "GIF89a"
    ) {
      return "image/gif";
    }
    if (
      header.subarray(0, 4).toString("ascii") === "RIFF" &&
      header.subarray(8, 12).toString("ascii") === "WEBP"
    ) {
      return "image/webp";
    }
  } catch {
    return null;
  }

  return null;
}

export function validateDataRoot(rootDirectory = process.cwd()) {
  const root = resolve(rootDirectory);
  const errors = [];
  const cases = [];
  const caseDirectory = join(root, "data", "cases");
  const manifestPath = join(root, "data", "provenance.json");

  for (const archetype of EXPECTED_ARCHETYPES) {
    const path = join(caseDirectory, `${archetype}.json`);
    if (!existsSync(path)) {
      errors.push(`missing case data/cases/${archetype}.json`);
      continue;
    }

    const publicCase = parseJson(path, errors);
    if (publicCase !== null) {
      cases.push(publicCase);
      collectForbiddenKeys(publicCase, `case ${archetype}`, errors);
    }
  }

  const ids = cases.map((publicCase) => publicCase?.id);
  if (cases.length !== 6) {
    errors.push(`expected 6 cases, found ${cases.length}`);
  }
  if (new Set(ids).size !== ids.length) {
    errors.push("case ids must be unique");
  }

  const archetypes = cases.map((publicCase) => publicCase?.archetype).sort();
  if (JSON.stringify(archetypes) !== JSON.stringify(EXPECTED_ARCHETYPES)) {
    errors.push("case archetypes do not match the required six-case pack");
  }

  const manifest = existsSync(manifestPath)
    ? parseJson(manifestPath, errors)
    : null;
  if (!existsSync(manifestPath)) {
    errors.push("missing provenance manifest data/provenance.json");
  }

  if (
    manifest !== null &&
    JSON.stringify(manifest.allowedLabels) !== JSON.stringify(ALLOWED_LABELS)
  ) {
    errors.push("provenance allowedLabels must match the four approved labels");
  }

  const sourceIds = new Set();
  const sourcesById = new Map();
  for (const [index, source] of (manifest?.sources ?? []).entries()) {
    const location = `provenance source[${index}]`;
    const sourceId = requireString(source, "sourceId", location, errors);
    requireString(source, "sourceName", location, errors);
    requireString(source, "sourceUrl", location, errors);
    const accessDate = requireString(source, "accessDate", location, errors);
    requireString(source, "licenseOrUsageNote", location, errors);
    requireString(source, "transformationNote", location, errors);
    requireString(source, "assetType", location, errors);
    if (!ALLOWED_LABELS.includes(source?.label)) {
      errors.push(`${location} has disallowed label ${String(source?.label)}`);
    }
    if (accessDate !== null && !/^\d{4}-\d{2}-\d{2}$/.test(accessDate)) {
      errors.push(`${location} accessDate must use YYYY-MM-DD`);
    }
    if (sourceId !== null) {
      if (sourceIds.has(sourceId)) {
        errors.push(`duplicate provenance source id ${sourceId}`);
      }
      sourceIds.add(sourceId);
      sourcesById.set(sourceId, source);
    }
  }

  const artifactsById = new Map();
  for (const [index, artifact] of (manifest?.artifacts ?? []).entries()) {
    const location = `provenance artifact[${index}]`;
    const artifactId = requireString(artifact, "artifactId", location, errors);
    const path = requireString(artifact, "path", location, errors);
    const sourceId = requireString(artifact, "sourceId", location, errors);
    requireString(artifact, "description", location, errors);
    requireString(artifact, "transformationNote", location, errors);
    requireString(artifact, "assetType", location, errors);

    if (!ALLOWED_LABELS.includes(artifact?.label)) {
      errors.push(
        `${location} has disallowed label ${String(artifact?.label)}`,
      );
    }
    if (sourceId !== null && !sourceIds.has(sourceId)) {
      errors.push(`${location} references unknown source id ${sourceId}`);
    }
    if (
      sourceId !== null &&
      sourcesById.has(sourceId) &&
      sourcesById.get(sourceId)?.label !== artifact?.label
    ) {
      errors.push(`${location} label does not match source ${sourceId}`);
    }
    if (artifactId !== null) {
      if (artifactsById.has(artifactId)) {
        errors.push(`duplicate provenance artifact id ${artifactId}`);
      }
      artifactsById.set(artifactId, artifact);
    }
    if (path !== null) {
      const resolvedPath = artifactPath(root, path);
      if (resolvedPath === null) {
        errors.push(`${location} has unsupported path ${path}`);
      } else if (!existsSync(resolvedPath)) {
        errors.push(`missing asset ${normalizedRelative(root, resolvedPath)}`);
      }
    }
  }

  for (const publicCase of cases) {
    const location = `case ${String(publicCase?.id)}`;
    requireString(publicCase, "id", location, errors);
    requireString(publicCase, "title", location, errors);
    requireString(publicCase, "summary", location, errors);
    requireString(publicCase, "provenanceNotice", location, errors);

    const caseSourceIds = new Set();
    if (
      !Array.isArray(publicCase?.provenance) ||
      publicCase.provenance.length === 0
    ) {
      errors.push(`${location} must include provenance`);
    }
    for (const [index, source] of (publicCase?.provenance ?? []).entries()) {
      const sourceLocation = `${location} provenance[${index}]`;
      const sourceId = requireString(
        source,
        "sourceId",
        sourceLocation,
        errors,
      );
      requireString(source, "sourceName", sourceLocation, errors);
      const sourceUrl = requireString(
        source,
        "sourceUrl",
        sourceLocation,
        errors,
      );
      const accessedAt = requireString(
        source,
        "accessedAt",
        sourceLocation,
        errors,
      );
      requireString(source, "licenseOrUsageNote", sourceLocation, errors);
      requireString(source, "assetType", sourceLocation, errors);

      if (!ALLOWED_LABELS.includes(source?.provenanceLabel)) {
        errors.push(
          `${sourceLocation} has disallowed provenanceLabel ${String(source?.provenanceLabel)}`,
        );
      }
      if (
        (source?.provenanceLabel === "Synthetic demonstration" ||
          source?.provenanceLabel === "Recorded model output") &&
        (typeof source?.disclosure !== "string" ||
          source.disclosure.trim() === "")
      ) {
        errors.push(`${sourceLocation} requires a disclosure`);
      }
      if (accessedAt !== null && !/^\d{4}-\d{2}-\d{2}$/.test(accessedAt)) {
        errors.push(`${sourceLocation} accessedAt must use YYYY-MM-DD`);
      }
      if (sourceUrl !== null) {
        try {
          const parsedUrl = new URL(sourceUrl);
          if (parsedUrl.protocol !== "https:") {
            errors.push(`${sourceLocation} sourceUrl must use https`);
          }
        } catch {
          errors.push(`${sourceLocation} sourceUrl must be a valid URL`);
        }
      }
      if (sourceId !== null) {
        if (caseSourceIds.has(sourceId)) {
          errors.push(
            `${location} has duplicate provenance source ${sourceId}`,
          );
        }
        caseSourceIds.add(sourceId);
        const manifestSource = sourcesById.get(sourceId);
        if (!manifestSource) {
          errors.push(
            `${sourceLocation} references unknown manifest source ${sourceId}`,
          );
        } else if (manifestSource.label !== source?.provenanceLabel) {
          errors.push(`${sourceLocation} label does not match the manifest`);
        }
      }
    }

    const publicLocation = publicCase?.publicLocation;
    if (
      typeof publicLocation?.county !== "string" ||
      !publicLocation.county.endsWith(" County") ||
      typeof publicLocation?.state !== "string" ||
      publicLocation?.country !== "United States" ||
      Object.keys(publicLocation).sort().join(",") !== "country,county,state"
    ) {
      errors.push(`${location} must use a generalized county/state location`);
    }

    if (!ALLOWED_DISPOSITIONS.has(publicCase?.expectedDisposition)) {
      errors.push(`${location} has invalid expected disposition`);
    }

    const caseAssetIds = new Set();
    for (const [index, asset] of (publicCase?.assets ?? []).entries()) {
      const assetLocation = `${location} asset[${index}]`;
      const assetId = requireString(asset, "id", assetLocation, errors);
      const assetSourceId = requireString(
        asset,
        "sourceId",
        assetLocation,
        errors,
      );
      requireString(asset, "assetType", assetLocation, errors);
      const assetUri = requireString(asset, "uri", assetLocation, errors);
      const mediaType = requireString(
        asset,
        "mediaType",
        assetLocation,
        errors,
      );
      requireString(asset, "altText", assetLocation, errors);
      const allowedExtensions = MODEL_IMAGE_EXTENSIONS.get(mediaType);
      if (mediaType !== null && allowedExtensions === undefined) {
        errors.push(
          `${assetLocation} has unsupported model image media type ${mediaType}`,
        );
      }
      if (
        assetUri !== null &&
        allowedExtensions !== undefined &&
        !allowedExtensions.some((extension) =>
          assetUri.toLowerCase().endsWith(extension),
        )
      ) {
        errors.push(
          `${assetLocation} uri extension does not match ${String(mediaType)}`,
        );
      }
      if (assetUri !== null && mediaType !== null) {
        const resolvedAssetPath = artifactPath(root, assetUri);
        if (resolvedAssetPath !== null && existsSync(resolvedAssetPath)) {
          const detectedMediaType = detectRasterMediaType(resolvedAssetPath);
          if (detectedMediaType !== mediaType) {
            errors.push(
              detectedMediaType === null
                ? `${assetLocation} declares ${mediaType} but file content is not a supported raster image`
                : `${assetLocation} declares ${mediaType} but file content is ${detectedMediaType}`,
            );
          }
        }
      }
      if (assetId !== null) {
        if (caseAssetIds.has(assetId)) {
          errors.push(`${location} has duplicate asset id ${assetId}`);
        }
        caseAssetIds.add(assetId);
      }
      if (assetSourceId !== null && !caseSourceIds.has(assetSourceId)) {
        errors.push(
          `${location} references unknown case provenance source ${assetSourceId}`,
        );
      }
      if (
        assetSourceId !== null &&
        asset?.provenanceLabel !==
          publicCase.provenance.find(
            (source) => source.sourceId === assetSourceId,
          )?.provenanceLabel
      ) {
        errors.push(
          `${assetLocation} provenanceLabel does not match its source`,
        );
      }
    }

    const references = [
      ...(Array.isArray(publicCase?.assets) ? publicCase.assets : []),
      publicCase?.recordedOutput,
    ].filter(Boolean);

    for (const reference of references) {
      const artifact = artifactsById.get(reference?.provenanceArtifactId);
      if (!artifact) {
        errors.push(
          `${location} references unknown artifact ${String(reference?.provenanceArtifactId)}`,
        );
        continue;
      }
      const referencePath = reference.uri ?? reference.path;
      if (
        artifact.path !== referencePath ||
        artifact.sourceId !== reference.sourceId ||
        artifact.label !== reference.provenanceLabel
      ) {
        errors.push(
          `${location} provenance reference ${reference.provenanceArtifactId} does not match manifest`,
        );
      }
    }

    for (const sourceId of publicCase?.contextSourceIds ?? []) {
      if (!sourceIds.has(sourceId)) {
        errors.push(
          `${location} references unknown context source ${sourceId}`,
        );
      }
    }

    const recordedPath = publicCase?.recordedOutput?.path;
    if (typeof recordedPath === "string") {
      const resolvedRecordedPath = artifactPath(root, recordedPath);
      if (resolvedRecordedPath !== null && existsSync(resolvedRecordedPath)) {
        const recorded = parseJson(resolvedRecordedPath, errors);
        if (recorded !== null) {
          collectForbiddenKeys(
            recorded,
            `recorded output ${publicCase.id}`,
            errors,
          );
          if (
            recorded.caseId !== publicCase.id ||
            recorded.provenanceLabel !== "Recorded model output" ||
            !ALLOWED_DISPOSITIONS.has(recorded?.outputs?.gate?.disposition)
          ) {
            errors.push(`${location} has an invalid recorded output contract`);
          }
        }
      }
    }
  }

  const registryPath = join(root, "data", "registry", "records.json");
  if (!existsSync(registryPath)) {
    errors.push("missing registry data/registry/records.json");
  } else {
    const registry = parseJson(registryPath, errors);
    if (registry !== null) {
      collectForbiddenKeys(registry, "registry index", errors);
      for (const key of ["sourceId", "contextSourceId"]) {
        if (!sourceIds.has(registry?.[key])) {
          errors.push(
            `registry index references unknown source id ${String(registry?.[key])}`,
          );
        }
      }
    }
  }

  const publicDemoDirectory = join(root, "public", "demo");
  if (existsSync(publicDemoDirectory)) {
    const publicJsonFiles = [];
    const walk = (directory) => {
      for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) {
          walk(path);
        } else if (entry.isFile() && entry.name.endsWith(".json")) {
          publicJsonFiles.push(path);
        }
      }
    };
    walk(publicDemoDirectory);
    for (const path of publicJsonFiles) {
      const value = parseJson(path, errors);
      if (value !== null) {
        collectForbiddenKeys(value, normalizedRelative(root, path), errors);
      }
    }
  }

  return { caseCount: cases.length, errors, ok: errors.length === 0 };
}

const invokedPath = process.argv[1]
  ? pathToFileURL(resolve(process.argv[1])).href
  : "";

if (import.meta.url === invokedPath) {
  const scriptDirectory = dirname(fileURLToPath(import.meta.url));
  const defaultRoot = resolve(scriptDirectory, "../..");
  const rootArgument = process.argv[2];
  const result = validateDataRoot(
    rootArgument ? resolve(rootArgument) : defaultRoot,
  );

  if (!result.ok) {
    console.error(result.errors.map((error) => `- ${error}`).join("\n"));
    process.exitCode = 1;
  } else {
    console.log(
      `Validated ${result.caseCount} GhostWell demo cases with complete provenance and no public coordinates.`,
    );
  }
}
