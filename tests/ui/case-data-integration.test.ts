import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CASES } from "../../components/investigation/presentation-models";
import { PRODUCT_COPY } from "../../src/content/product-copy";
import { listPublicCases } from "../../src/data/case-repository";
import { loadRecordedInvestigation } from "../../src/server/recorded/provider";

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

  it("exposes the complete recorded proof while keeping mission authorization typed and server-bound", async () => {
    const [dossierSource, pageSource, traceSource, typeSource] =
      await Promise.all(
        [
          ["components", "case", "CaseDossier.tsx"],
          ["app", "case", "[id]", "page.tsx"],
          ["components", "case", "PublicTracePreview.tsx"],
          ["components", "case", "types.ts"],
        ].map((segments) =>
          readFile(path.join(process.cwd(), ...segments), "utf8"),
        ),
      );
    const caseSource = `${dossierSource}\n${pageSource}\n${traceSource}\n${typeSource}`;

    expect(PRODUCT_COPY.publicCaseLabel).toBe(
      "Synthetic, generalized demonstration",
    );
    expect(caseSource).toContain("PRODUCT_COPY.publicCaseLabel");
    expect(caseSource).toContain("Recorded evidence chain");
    expect(caseSource).toContain("Strongest alternative");
    expect(caseSource).toContain("Recorded policy disposition");
    expect(caseSource).toContain("Recommendation is not authorization");
    expect(caseSource).toContain("Trace preview");
    expect(caseSource).toContain("Run the governed investigation");
    expect(caseSource).toContain(
      "readonly authorizedMission: AuthorizedMissionView | null",
    );
    expect(caseSource).not.toContain("missionAuthorized?: boolean");
    expect(pageSource).toContain(
      "readAuthorizedMission({ runId, missionId, caseId: id })",
    );
    expect(pageSource).not.toMatch(
      /query\.(?:disposition|approvedBy|authoritySource|authorization)/,
    );
  });

  it("renders the recorded Skeptic fields through the validated fixture adapter", async () => {
    const dossierSource = await readFile(
      path.join(process.cwd(), "components", "case", "CaseDossier.tsx"),
      "utf8",
    );
    const skeptic = loadRecordedInvestigation(
      "gw-strong-candidate",
    ).skepticFinding;

    expect(skeptic.strongestNonWellAlternative).toBe(
      "Small vegetation or grading artifact",
    );
    expect(skeptic.missingEvidence).toEqual(["Authorized field observation"]);
    expect(skeptic.recommendedNextCheck).toBe(
      "Independent authorized field verification with appropriate safety controls",
    );
    expect(dossierSource).toContain("loadRecordedInvestigation(selected.id)");
    expect(dossierSource).toContain(
      "skepticFinding.strongestNonWellAlternative",
    );
    expect(dossierSource).toMatch(/skepticFinding\.missingEvidence\.map/);
    expect(dossierSource).toContain("skepticFinding.recommendedNextCheck");
    expect(dossierSource).not.toContain("Removed agricultural equipment");
    expect(dossierSource).not.toContain("Independent field instrument survey");
    expect(dossierSource).not.toContain(
      "Parcel-use history and authorized instrument inspection",
    );
  });

  it("limits the public trace preview to five non-authorizing events", async () => {
    const traceSource = await readFile(
      path.join(process.cwd(), "components", "case", "PublicTracePreview.tsx"),
      "utf8",
    );
    const safeLabels = [
      "Historical source inspected",
      "Aerial source inspected",
      "Registry relationship computed",
      "Skeptic challenge recorded",
      "Policy disposition recorded",
    ];

    for (const label of safeLabels) expect(traceSource).toContain(label);
    expect(traceSource.match(/label:/g)).toHaveLength(5);
    expect(traceSource).not.toMatch(
      /(?:Authorization recorded|Mission generated|approval identity|authority source)/i,
    );
  });
});
