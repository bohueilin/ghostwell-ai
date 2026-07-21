export type InvestigationStage =
  "sources" | "specialists" | "skeptic" | "gate" | "authorization" | "dossier";

export type CaseProvenance = "SYNTHETIC DEMONSTRATION";

export type CaseSummary = {
  readonly id: string;
  readonly location: string;
  readonly years: readonly [string, string];
  readonly provenance: CaseProvenance;
  readonly outputLabel: "RECORDED MODEL OUTPUT";
  readonly difficulty: "LOW AMBIGUITY" | "MEDIUM AMBIGUITY" | "HIGH AMBIGUITY";
  readonly stage: InvestigationStage;
  readonly sourceState: "READY" | "SOURCE REVIEW";
  readonly disposition:
    "DESK_REVIEW" | "REJECTED" | "FIELD_VERIFICATION_RECOMMENDED";
};

export const CASES: readonly CaseSummary[] = [
  {
    id: "GW-041",
    location: "Monroe County, Ohio",
    years: ["1956", "2025"],
    provenance: "SYNTHETIC DEMONSTRATION",
    outputLabel: "RECORDED MODEL OUTPUT",
    difficulty: "HIGH AMBIGUITY",
    stage: "sources",
    sourceState: "READY",
    disposition: "FIELD_VERIFICATION_RECOMMENDED",
  },
  {
    id: "GW-087",
    location: "Washington County, Pennsylvania",
    years: ["1948", "2024"],
    provenance: "SYNTHETIC DEMONSTRATION",
    outputLabel: "RECORDED MODEL OUTPUT",
    difficulty: "MEDIUM AMBIGUITY",
    stage: "dossier",
    sourceState: "READY",
    disposition: "DESK_REVIEW",
  },
  {
    id: "GW-112",
    location: "Butler County, Kansas",
    years: ["1951", "2025"],
    provenance: "SYNTHETIC DEMONSTRATION",
    outputLabel: "RECORDED MODEL OUTPUT",
    difficulty: "LOW AMBIGUITY",
    stage: "dossier",
    sourceState: "READY",
    disposition: "REJECTED",
  },
  {
    id: "GW-164",
    location: "Osage County, Oklahoma",
    years: ["1962", "2025"],
    provenance: "SYNTHETIC DEMONSTRATION",
    outputLabel: "RECORDED MODEL OUTPUT",
    difficulty: "HIGH AMBIGUITY",
    stage: "skeptic",
    sourceState: "READY",
    disposition: "DESK_REVIEW",
  },
  {
    id: "GW-219",
    location: "Kern County, California",
    years: ["1954", "2024"],
    provenance: "SYNTHETIC DEMONSTRATION",
    outputLabel: "RECORDED MODEL OUTPUT",
    difficulty: "MEDIUM AMBIGUITY",
    stage: "sources",
    sourceState: "SOURCE REVIEW",
    disposition: "DESK_REVIEW",
  },
  {
    id: "GW-263",
    location: "McKenzie County, North Dakota",
    years: ["1959", "2025"],
    provenance: "SYNTHETIC DEMONSTRATION",
    outputLabel: "RECORDED MODEL OUTPUT",
    difficulty: "HIGH AMBIGUITY",
    stage: "gate",
    sourceState: "READY",
    disposition: "FIELD_VERIFICATION_RECOMMENDED",
  },
] as const;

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
