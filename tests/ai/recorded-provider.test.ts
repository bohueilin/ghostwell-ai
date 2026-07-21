import { describe, expect, it } from "vitest";

import {
  AerialFindingSchema,
  MapFindingSchema,
  RegistryResultSchema,
  SkepticFindingSchema,
} from "../../src/domain/schemas";
import { getPublicCase, listPublicCases } from "../../src/data/case-repository";
import {
  RecordedAiProvider,
  loadRecordedInvestigation,
} from "../../src/server/recorded/provider";
import { createAiProvider } from "../../src/server/ai/provider-factory";

describe("recorded investigation adapter", () => {
  it("validates and adapts every Agent D fixture into Agent A domain outputs", () => {
    for (const { id } of listPublicCases()) {
      const first = loadRecordedInvestigation(id);
      const second = loadRecordedInvestigation(id);

      expect(MapFindingSchema.parse(first.mapFinding)).toEqual(
        first.mapFinding,
      );
      expect(AerialFindingSchema.parse(first.aerialFinding)).toEqual(
        first.aerialFinding,
      );
      expect(RegistryResultSchema.parse(first.registryResult)).toEqual(
        first.registryResult,
      );
      expect(SkepticFindingSchema.parse(first.skepticFinding)).toEqual(
        first.skepticFinding,
      );
      expect(first).toEqual(second);
      expect(first.caseId).toBe(id);
    }
  });

  it("rejects a case mismatch instead of returning another fixture", async () => {
    const provider = new RecordedAiProvider("gw-strong-candidate");
    const publicCase = getPublicCase("gw-documented-duplicate");
    const historical = publicCase.assets.find(
      ({ assetType }) => assetType === "historical_map",
    );
    const provenance = publicCase.provenance[0];

    expect(historical).toBeDefined();
    expect(provenance).toBeDefined();
    await expect(
      provider.analyzeMap({
        runId: "recorded:gw-documented-duplicate:v1",
        caseId: publicCase.id,
        asset: historical!,
        provenance: provenance!,
      }),
    ).rejects.toThrow(/case mismatch/i);
  });

  it("constructs recorded mode without touching any live provider factory", () => {
    let liveFactoryCalls = 0;

    const provider = createAiProvider(
      { mode: "recorded", caseId: "gw-strong-candidate" },
      {
        createLiveProvider: () => {
          liveFactoryCalls += 1;
          throw new Error("live path must be unreachable");
        },
      },
    );

    expect(provider.mode).toBe("recorded");
    expect(liveFactoryCalls).toBe(0);
  });
});
