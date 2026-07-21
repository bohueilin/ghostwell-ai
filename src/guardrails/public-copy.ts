export interface CopyInspection {
  safe: boolean;
  violations: string[];
}

const UNSAFE_ASSERTIONS = [
  {
    id: "confirmed_asset",
    pattern:
      /\b(?:confirmed|confirms|verified)\b.{0,48}\b(?:undocumented\s+)?well\b/i,
  },
  {
    id: "confirmed_asset",
    pattern:
      /\b(?:undocumented\s+)?well\b.{0,24}\b(?:is\s+)?(?:confirmed|verified)\b/i,
  },
  { id: "methane_detection", pattern: /\bmethane leak detected\b/i },
  {
    id: "methane_detection",
    pattern:
      /\b(?:rgb|aerial|image|imagery|vegetation|discoloration|surface cues?)\b.{0,64}\b(?:proves?|shows?|confirms?|detects?|indicates?)\b.{0,48}\bmethane\b/i,
  },
  {
    id: "methane_detection",
    pattern:
      /\bmethane\b.{0,32}\b(?:leak|release|emissions?)\b.{0,32}\b(?:detected|shown|visible|confirmed)\b/i,
  },
  { id: "contamination_detection", pattern: /\bcontamination detected\b/i },
  { id: "safety_assurance", pattern: /\b(?:this is |the )?safe site\b/i },
  { id: "safety_assurance", pattern: /\bsite\s+is\s+safe\b/i },
  { id: "zero_risk", pattern: /\b(?:there is |has )?no risk\b/i },
  {
    id: "regulatory_approval",
    pattern:
      /\bregulatory approval\s+(?:is\s+)?(?:complete|granted|secured|confirmed)\b/i,
  },
  { id: "ai_dispatch_authority", pattern: /\bAI approved dispatch\b/i },
] as const;

const DECIMAL_COORDINATE_PAIR =
  /(?<![\d.])[+-]?\d{1,3}\.\d{4,}(?:\s*°(?:\s*[NS])?|\s*[NS])?\s*(?:,|;|\/)\s*[+-]?\d{1,3}\.\d{4,}(?:\s*°(?:\s*[EW])?|\s*[EW])?(?![\d.])/gi;

const LABELED_LAT_LON =
  /\b(?:lat(?:itude)?)\b\s*[:=]?\s*[+-]?\d{1,3}\.\d{4,}\s*°?[^\d+-]{1,32}\b(?:lon(?:gitude)?|lng|long)\b\s*[:=]?\s*[+-]?\d{1,3}\.\d{4,}(?:\s*°(?:\s*[EW])?|\s*[EW])?/gi;

const LABELED_LON_LAT =
  /\b(?:lon(?:gitude)?|lng|long)\b\s*[:=]?\s*[+-]?\d{1,3}\.\d{4,}\s*°?[^\d+-]{1,32}\b(?:lat(?:itude)?)\b\s*[:=]?\s*[+-]?\d{1,3}\.\d{4,}(?:\s*°(?:\s*[NS])?|\s*[NS])?/gi;

const DMS_COORDINATE_PAIR =
  /\d{1,3}\s*°\s*\d{1,2}\s*['′]\s*\d{1,2}(?:\.\d+)?\s*["″]?\s*[NS]\s*[,;/ ]+\s*\d{1,3}\s*°\s*\d{1,2}\s*['′]\s*\d{1,2}(?:\.\d+)?\s*["″]?\s*[EW]/gi;

const COORDINATE_PATTERNS = [
  LABELED_LAT_LON,
  LABELED_LON_LAT,
  DMS_COORDINATE_PAIR,
  DECIMAL_COORDINATE_PAIR,
] as const;

function hasExactCoordinate(text: string): boolean {
  return COORDINATE_PATTERNS.some((pattern) => {
    pattern.lastIndex = 0;
    return pattern.test(text);
  });
}

function redactCoordinatesInText(text: string): string {
  return COORDINATE_PATTERNS.reduce((redacted, pattern) => {
    pattern.lastIndex = 0;
    return redacted.replace(pattern, "[generalized location withheld]");
  }, text);
}

export function inspectPublicCopy(text: string): CopyInspection {
  const violations = new Set<string>();
  UNSAFE_ASSERTIONS.forEach(({ id, pattern }) => {
    if (pattern.test(text)) {
      violations.add(id);
    }
  });

  if (hasExactCoordinate(text)) {
    violations.add("exact_coordinates");
  }

  return { safe: violations.size === 0, violations: [...violations] };
}

export function assertSafePublicCopy(text: string): void {
  const inspection = inspectPublicCopy(text);
  if (!inspection.safe) {
    throw new Error(
      `Unsafe public copy blocked: ${inspection.violations.join(", ")}`,
    );
  }
}

const PRIVATE_LOCATION_KEYS = new Set([
  "latitude",
  "longitude",
  "lat",
  "lng",
  "lon",
  "coordinate",
  "coordinates",
  "candidatecoordinates",
  "exactcoordinates",
  "gpscoordinates",
  "candidatelat",
  "candidatelatitude",
  "candidatelng",
  "candidatelon",
  "candidatelongitude",
  "geopoint",
  "gps",
  "gpspoint",
  "bbox",
  "boundingbox",
  "bounds",
  "extent",
  "locationcoordinates",
  "pointcoordinates",
  "xcoordinate",
  "ycoordinate",
  "easting",
  "northing",
]);

function normalizedKey(key: string): string {
  return key.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function redactValue(value: unknown): unknown {
  if (typeof value === "string") {
    return redactCoordinatesInText(value);
  }

  if (Array.isArray(value)) {
    return value.map(redactValue);
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([key]) => !PRIVATE_LOCATION_KEYS.has(normalizedKey(key)))
        .map(([key, entry]) => [key, redactValue(entry)]),
    );
  }

  return value;
}

export function redactPublicOutput<T>(value: T): T {
  return redactValue(value) as T;
}

function inspectValue(value: unknown, visited: WeakSet<object>): void {
  if (typeof value === "string") {
    assertSafePublicCopy(value);
    return;
  }

  if (value === null || typeof value !== "object") {
    return;
  }

  if (visited.has(value)) {
    return;
  }
  visited.add(value);

  if (Array.isArray(value)) {
    value.forEach((entry) => inspectValue(entry, visited));
    return;
  }

  Object.values(value as Record<string, unknown>).forEach((entry) =>
    inspectValue(entry, visited),
  );
}

export function assertSafePublicOutput(value: unknown): void {
  inspectValue(value, new WeakSet<object>());
}

export function preparePublicOutput<T>(value: T): T {
  const redacted = redactPublicOutput(value);
  assertSafePublicOutput(redacted);
  return redacted;
}
