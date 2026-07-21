export type GhostWellNodeId =
  | "investigation_orchestrator"
  | "map_archaeologist"
  | "aerial_analyst"
  | "registry_resolver"
  | "skeptic"
  | "evidence_gate"
  | "mission_brief";

export type GhostWellNode =
  | {
      id: GhostWellNodeId;
      kind: "model";
      model: "gpt-5.6-sol";
    }
  | {
      id: GhostWellNodeId;
      kind: "deterministic" | "orchestrator";
      model: null;
    };

export interface GhostWellEdge {
  from: GhostWellNodeId;
  to: GhostWellNodeId;
  condition: string;
}

export const GHOSTWELL_AGENT_TOPOLOGY: {
  readonly nodes: readonly GhostWellNode[];
  readonly edges: readonly GhostWellEdge[];
} = {
  nodes: [
    {
      id: "investigation_orchestrator",
      kind: "orchestrator",
      model: null,
    },
    { id: "map_archaeologist", kind: "model", model: "gpt-5.6-sol" },
    { id: "aerial_analyst", kind: "model", model: "gpt-5.6-sol" },
    { id: "registry_resolver", kind: "deterministic", model: null },
    { id: "skeptic", kind: "model", model: "gpt-5.6-sol" },
    { id: "evidence_gate", kind: "deterministic", model: null },
    { id: "mission_brief", kind: "model", model: "gpt-5.6-sol" },
  ],
  edges: [
    {
      from: "investigation_orchestrator",
      to: "map_archaeologist",
      condition: "historical image only",
    },
    {
      from: "investigation_orchestrator",
      to: "aerial_analyst",
      condition: "modern image only",
    },
    {
      from: "investigation_orchestrator",
      to: "registry_resolver",
      condition: "server-only candidate position",
    },
    {
      from: "map_archaeologist",
      to: "skeptic",
      condition: "schema and source validation passed",
    },
    {
      from: "aerial_analyst",
      to: "skeptic",
      condition: "schema and source validation passed",
    },
    {
      from: "registry_resolver",
      to: "skeptic",
      condition: "deterministic relationship resolved",
    },
    {
      from: "skeptic",
      to: "evidence_gate",
      condition: "skeptic review available",
    },
    {
      from: "evidence_gate",
      to: "mission_brief",
      condition:
        "FIELD_VERIFICATION_RECOMMENDED plus server-recorded authorized human approval",
    },
  ],
};
