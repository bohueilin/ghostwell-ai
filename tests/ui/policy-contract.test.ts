import { describe, expect, it } from "vitest";
import { POLICY_RULES } from "../../components/investigation/presentation-models";

describe("presentational policy ledger contract", () => {
  it("renders exactly the six authoritative evidence rules", () => {
    expect(POLICY_RULES.map((rule) => rule.id)).toEqual([
      "G-01",
      "G-02",
      "G-03",
      "G-04",
      "G-05",
      "G-06",
    ]);
    expect(POLICY_RULES.map((rule) => rule.rule)).toEqual([
      "Independent evidence sources",
      "Historical evidence score",
      "Registry relationship",
      "Modern visual score",
      "Skeptic verdict",
      "Coordinate quality",
    ]);
  });

  it("keeps human authorization out of evidence-gate rules", () => {
    expect(POLICY_RULES).toHaveLength(6);
    for (const rule of POLICY_RULES) {
      expect(`${rule.rule} ${rule.observed} ${rule.threshold}`).not.toMatch(
        /human|authoriz/i,
      );
    }
  });
});
