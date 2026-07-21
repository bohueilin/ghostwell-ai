import {
  getPublicCase,
  listPublicCases,
  type CaseArchetype,
} from "../../src/data/case-repository";

export type InvestigationStage =
  "sources" | "specialists" | "skeptic" | "gate" | "authorization" | "dossier";

export type CaseProvenance = "SYNTHETIC DEMONSTRATION";

export type CaseEvidenceAsset = {
  readonly uri: string;
  readonly altText: string;
  readonly provenanceLabel: "Synthetic demonstration";
};

export type CaseSummary = {
  readonly id: string;
  readonly displayId: string;
  readonly title: string;
  readonly summary: string;
  readonly location: string;
  readonly eras: readonly ["ARCHIVE", "CURRENT"];
  readonly provenance: CaseProvenance;
  readonly outputLabel: "RECORDED MODEL OUTPUT";
  readonly difficulty: "LOW AMBIGUITY" | "MEDIUM AMBIGUITY" | "HIGH AMBIGUITY";
  readonly sourceState: "READY" | "SOURCE REVIEW";
  readonly historicalAsset: CaseEvidenceAsset;
  readonly currentAsset: CaseEvidenceAsset;
  readonly disposition:
    "DESK_REVIEW" | "REJECTED" | "FIELD_VERIFICATION_RECOMMENDED";
};

const PRESENTATION_METADATA: Record<
  CaseArchetype,
  Pick<CaseSummary, "displayId" | "difficulty" | "sourceState">
> = {
  strong_candidate: {
    displayId: "GW-SC-07",
    difficulty: "HIGH AMBIGUITY",
    sourceState: "READY",
  },
  documented_duplicate: {
    displayId: "GW-RD-12",
    difficulty: "MEDIUM AMBIGUITY",
    sourceState: "READY",
  },
  aerial_confounder: {
    displayId: "GW-AC-04",
    difficulty: "LOW AMBIGUITY",
    sourceState: "READY",
  },
  poor_modern_imagery: {
    displayId: "GW-PI-09",
    difficulty: "HIGH AMBIGUITY",
    sourceState: "SOURCE REVIEW",
  },
  negative_control: {
    displayId: "GW-NC-02",
    difficulty: "LOW AMBIGUITY",
    sourceState: "READY",
  },
  disagreement: {
    displayId: "GW-DG-15",
    difficulty: "HIGH AMBIGUITY",
    sourceState: "READY",
  },
};

export const CASES: readonly CaseSummary[] = listPublicCases().map(
  (summary) => {
    const detail = getPublicCase(summary.id);
    const presentation = PRESENTATION_METADATA[summary.archetype];
    const historicalAsset = detail.assets.find(
      (asset) => asset.assetType === "historical_map",
    );
    const currentAsset = detail.assets.find(
      (asset) => asset.assetType === "aerial",
    );
    if (!historicalAsset || !currentAsset) {
      throw new Error(
        `Case ${summary.id} is missing a required evidence asset.`,
      );
    }
    return {
      id: summary.id,
      displayId: presentation.displayId,
      title: summary.title,
      summary: summary.summary,
      location: `${summary.publicLocation.county}, ${summary.publicLocation.state}`,
      eras: ["ARCHIVE", "CURRENT"],
      provenance: "SYNTHETIC DEMONSTRATION",
      outputLabel: "RECORDED MODEL OUTPUT",
      difficulty: presentation.difficulty,
      sourceState: presentation.sourceState,
      historicalAsset: {
        uri: historicalAsset.uri,
        altText: historicalAsset.altText,
        provenanceLabel: "Synthetic demonstration",
      },
      currentAsset: {
        uri: currentAsset.uri,
        altText: currentAsset.altText,
        provenanceLabel: "Synthetic demonstration",
      },
      disposition: detail.expectedDisposition,
    };
  },
);

export const STAGE_SEQUENCE: readonly InvestigationStage[] = [
  "sources",
  "specialists",
  "skeptic",
  "gate",
  "authorization",
  "dossier",
] as const;

export const STAGE_LABELS: Record<InvestigationStage, string> = {
  sources: "Sources aligned",
  specialists: "Independent inspection",
  skeptic: "Adversarial challenge",
  gate: "Policy evaluated",
  authorization: "Human boundary",
  dossier: "Trace complete",
};

export const SPECIALIST_FINDINGS = [
  {
    role: "Map Archaeologist",
    boundary: "HISTORICAL MAP ONLY",
    finding:
      "A circular survey notation is present near a crossed access line.",
    limitation:
      "The notation alone does not establish asset type or current condition.",
    state: "SCHEMA VALID",
  },
  {
    role: "Aerial Analyst",
    boundary: "CURRENT AERIAL ONLY",
    finding:
      "A bounded surface disturbance persists beside the modern access track.",
    limitation:
      "RGB imagery cannot establish material, hazard, or subsurface cause.",
    state: "SCHEMA VALID",
  },
  {
    role: "Registry Resolver",
    boundary: "DETERMINISTIC RECORDS",
    finding: "No documented match falls inside the configured review radius.",
    limitation: "Absence from a registry is not evidence of physical absence.",
    state: "TOOL VERIFIED",
  },
] as const;

export const POLICY_RULES = [
  {
    id: "G-01",
    rule: "Independent evidence sources",
    observed: "2 source types",
    threshold: "≥ 2",
    result: "PASS",
  },
  {
    id: "G-02",
    rule: "Historical evidence score",
    observed: "0.82",
    threshold: "≥ 0.75",
    result: "PASS",
  },
  {
    id: "G-03",
    rule: "Registry relationship",
    observed: "NO_MATCH",
    threshold: "No match / duplicate",
    result: "PASS",
  },
  {
    id: "G-04",
    rule: "Modern visual score",
    observed: "0.63",
    threshold: "≥ 0.55",
    result: "PASS",
  },
  {
    id: "G-05",
    rule: "Skeptic verdict",
    observed: "PLAUSIBLE_CANDIDATE",
    threshold: "≠ LIKELY_FALSE_POSITIVE",
    result: "PASS",
  },
  {
    id: "G-06",
    rule: "Coordinate quality",
    observed: "HIGH",
    threshold: "MEDIUM / HIGH",
    result: "PASS",
  },
] as const;

export const TRACE_STEPS = [
  "inspect",
  "validate",
  "challenge",
  "gate",
  "authorize",
  "dossier",
] as const;
