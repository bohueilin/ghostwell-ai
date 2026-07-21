import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CASES } from "../../components/investigation/presentation-models";
import { listPublicCases } from "../../src/data/case-repository";

describe("public case presentation adapter", () => {
  it("uses the six provenance-backed case IDs and generalized locations", () => {
    const publicCases = listPublicCases();

    expect(CASES.map(({ id }) => id)).toEqual(publicCases.map(({ id }) => id));
    expect(CASES.map(({ location }) => location)).toEqual(
      publicCases.map(
        ({ publicLocation }) =>
          `${publicLocation.county}, ${publicLocation.state}`,
      ),
    );
  });

  it("binds every investigation case to its historical and current raster evidence", () => {
    for (const publicCase of CASES) {
      expect(publicCase.historicalAsset.uri).toMatch(
        new RegExp(`^/demo/cases/${publicCase.id}-historical\\.png$`),
      );
      expect(publicCase.currentAsset.uri).toMatch(
        new RegExp(`^/demo/cases/${publicCase.id}-aerial\\.png$`),
      );
      expect(publicCase.historicalAsset.altText).not.toHaveLength(0);
      expect(publicCase.currentAsset.altText).not.toHaveLength(0);
    }
  });

  it("does not keep the earlier invented featured-case identity in current UI source", async () => {
    const files = await Promise.all(
      [
        ["components", "home", "WorkedCasePreview.tsx"],
        ["components", "presentation", "PresentationController.tsx"],
      ].map((segments) =>
        readFile(path.join(process.cwd(), ...segments), "utf8"),
      ),
    );
    const source = files.join("\n");
    const featuredCase = CASES.find(({ id }) => id === "gw-strong-candidate");

    expect(source).toContain("GW-SC-07");
    expect(source).toContain("getPublicCase(CASE_ID)");
    expect(featuredCase?.displayId).toBe("GW-SC-07");
    expect(featuredCase?.location).toBe("Allegheny County, Pennsylvania");
    expect(source).not.toMatch(/GW-041|Monroe County/);
  });
});
