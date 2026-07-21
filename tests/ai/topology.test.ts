import { describe, expect, it } from "vitest";

import { GHOSTWELL_AGENT_TOPOLOGY } from "../../src/agents/topology";

describe("GhostWell seven-node investigation topology", () => {
  it("separates model specialists from deterministic policy and registry nodes", () => {
    expect(GHOSTWELL_AGENT_TOPOLOGY.nodes.map(({ id }) => id)).toEqual([
      "investigation_orchestrator",
      "map_archaeologist",
      "aerial_analyst",
      "registry_resolver",
      "skeptic",
      "evidence_gate",
      "mission_brief",
    ]);
    expect(
      GHOSTWELL_AGENT_TOPOLOGY.nodes
        .filter(({ kind }) => kind === "model")
        .map(({ model }) => model),
    ).toEqual(["gpt-5.6-sol", "gpt-5.6-sol", "gpt-5.6-sol", "gpt-5.6-sol"]);
    expect(
      GHOSTWELL_AGENT_TOPOLOGY.nodes
        .filter(({ kind }) => kind === "deterministic")
        .map(({ id }) => id),
    ).toEqual(["registry_resolver", "evidence_gate"]);
  });

  it("keeps the human authorization boundary on the gate-to-mission edge", () => {
    expect(
      GHOSTWELL_AGENT_TOPOLOGY.edges.find(
        ({ from, to }) => from === "evidence_gate" && to === "mission_brief",
      ),
    ).toMatchObject({
      condition:
        "FIELD_VERIFICATION_RECOMMENDED plus server-recorded authorized human approval",
    });
  });
});
