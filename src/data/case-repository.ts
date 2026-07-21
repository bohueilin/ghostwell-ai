import aerialConfounder from "../../data/cases/aerial_confounder.json";
import disagreement from "../../data/cases/disagreement.json";
import documentedDuplicate from "../../data/cases/documented_duplicate.json";
import negativeControl from "../../data/cases/negative_control.json";
import poorModernImagery from "../../data/cases/poor_modern_imagery.json";
import strongCandidate from "../../data/cases/strong_candidate.json";

export const CASE_ARCHETYPES = [
  "strong_candidate",
  "documented_duplicate",
  "aerial_confounder",
  "poor_modern_imagery",
  "negative_control",
  "disagreement",
] as const;

export type CaseArchetype = (typeof CASE_ARCHETYPES)[number];

export const PROVENANCE_LABELS = [
  "Real public source",
  "Curated derivative",
  "Synthetic demonstration",
  "Recorded model output",
] as const;

export type ProvenanceLabel = (typeof PROVENANCE_LABELS)[number];

export type GateDisposition =
  "REJECTED" | "DESK_REVIEW" | "FIELD_VERIFICATION_RECOMMENDED";

export type PublicLocation = {
  county: string;
  state: string;
  country: "United States";
};

export type ProvenanceItem = {
  sourceId: string;
  sourceName: string;
  sourceUrl: string;
  acquisitionDate?: string;
  accessedAt: string;
  licenseOrUsageNote: string;
  assetType: "historical_map" | "aerial" | "registry" | "field" | "synthetic";
  provenanceLabel: ProvenanceLabel;
  disclosure?: string;
};

export type PublicAssetReference = {
  id: string;
  sourceId: string;
  assetType: "historical_map" | "aerial";
  uri: string;
  mediaType: "image/png" | "image/jpeg" | "image/webp" | "image/gif";
  altText: string;
  provenanceArtifactId: string;
  provenanceLabel: ProvenanceLabel;
};

export type RecordedOutputReference = {
  path: string;
  provenanceArtifactId: string;
  provenanceLabel: "Recorded model output";
  sourceId: string;
};

export type PublicCase = {
  schemaVersion: 1;
  id: string;
  archetype: CaseArchetype;
  title: string;
  summary: string;
  publicLocation: PublicLocation;
  provenance: ProvenanceItem[];
  assets: PublicAssetReference[];
  provenanceNotice: string;
  expectedDisposition: GateDisposition;
  recordedOutput: RecordedOutputReference;
  contextSourceIds: string[];
};

export type PublicCaseSummary = Pick<
  PublicCase,
  "id" | "archetype" | "title" | "summary" | "publicLocation"
>;

const PUBLIC_CASES: readonly PublicCase[] = [
  strongCandidate,
  documentedDuplicate,
  aerialConfounder,
  poorModernImagery,
  negativeControl,
  disagreement,
] as readonly PublicCase[];

const PUBLIC_CASES_BY_ID = new Map(
  PUBLIC_CASES.map((publicCase) => [publicCase.id, publicCase]),
);

function copyLocation(location: PublicLocation): PublicLocation {
  return { ...location };
}

function copyPublicCase(publicCase: PublicCase): PublicCase {
  return {
    ...publicCase,
    publicLocation: copyLocation(publicCase.publicLocation),
    provenance: publicCase.provenance.map((source) => ({ ...source })),
    assets: publicCase.assets.map((asset) => ({ ...asset })),
    recordedOutput: { ...publicCase.recordedOutput },
    contextSourceIds: [...publicCase.contextSourceIds],
  };
}

export function listPublicCases(): PublicCaseSummary[] {
  return PUBLIC_CASES.map(
    ({ id, archetype, title, summary, publicLocation }) => ({
      id,
      archetype,
      title,
      summary,
      publicLocation: copyLocation(publicLocation),
    }),
  );
}

export function getPublicCase(id: string): PublicCase {
  const publicCase = PUBLIC_CASES_BY_ID.get(id);

  if (!publicCase) {
    throw new RangeError(`Unknown GhostWell case id: ${id}`);
  }

  return copyPublicCase(publicCase);
}
