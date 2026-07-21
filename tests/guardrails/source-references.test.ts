import { describe, expect, it } from "vitest";

describe("source reference boundary", () => {
  it("accepts only source IDs from the server-owned case envelope", async () => {
    const guardrails = await import("../../src/guardrails/source-references");

    expect(() =>
      guardrails.assertKnownSourceReferences(
        [{ sourceId: "source-map" }, { sourceId: "source-aerial" }],
        ["source-map", "source-aerial", "source-registry"],
      ),
    ).not.toThrow();

    expect(() =>
      guardrails.assertKnownSourceReferences(
        [{ sourceId: "source-map" }, { sourceId: "source-invented-by-model" }],
        ["source-map", "source-aerial", "source-registry"],
      ),
    ).toThrow(/source-invented-by-model/);
  });

  it("rejects duplicate and empty server source envelopes", async () => {
    const guardrails = await import("../../src/guardrails/source-references");

    expect(() =>
      guardrails.assertKnownSourceReferences(
        [{ sourceId: "source-map" }],
        ["source-map", "source-map"],
      ),
    ).toThrow(/unique/);
    expect(() =>
      guardrails.assertKnownSourceReferences([{ sourceId: "source-map" }], []),
    ).toThrow(/empty/);
  });
});
