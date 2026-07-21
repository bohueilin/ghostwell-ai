export interface CopyInspection {
  safe: boolean;
  violations: string[];
}

const UNSAFE_ASSERTIONS = [
  { id: "confirmed_asset", pattern: /\bconfirmed undocumented well\b/i },
  { id: "methane_detection", pattern: /\bmethane leak detected\b/i },
  { id: "contamination_detection", pattern: /\bcontamination detected\b/i },
  { id: "safety_assurance", pattern: /\b(?:this is |the )?safe site\b/i },
  { id: "zero_risk", pattern: /\b(?:there is |has )?no risk\b/i },
  {
    id: "regulatory_approval",
    pattern:
      /\bregulatory approval\s+(?:is\s+)?(?:complete|granted|secured|confirmed)\b/i,
  },
  { id: "ai_dispatch_authority", pattern: /\bAI approved dispatch\b/i },
] as const;

const EXACT_COORDINATE_PAIR =
  /(?<![\d.])-?\d{1,3}\.\d{4,}\s*,\s*-?\d{1,3}\.\d{4,}(?![\d.])/g;

export function inspectPublicCopy(text: string): CopyInspection {
  const violations: string[] = UNSAFE_ASSERTIONS.filter(({ pattern }) =>
    pattern.test(text),
  ).map(({ id }) => id);

  EXACT_COORDINATE_PAIR.lastIndex = 0;
  if (EXACT_COORDINATE_PAIR.test(text)) {
    violations.push("exact_coordinates");
  }

  return { safe: violations.length === 0, violations };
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
  "easting",
  "northing",
]);

function normalizedKey(key: string): string {
  return key.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function redactPublicOutput(value: unknown): unknown {
  if (typeof value === "string") {
    EXACT_COORDINATE_PAIR.lastIndex = 0;
    return value.replace(
      EXACT_COORDINATE_PAIR,
      "[generalized location withheld]",
    );
  }

  if (Array.isArray(value)) {
    return value.map(redactPublicOutput);
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([key]) => !PRIVATE_LOCATION_KEYS.has(normalizedKey(key)))
        .map(([key, entry]) => [key, redactPublicOutput(entry)]),
    );
  }

  return value;
}
