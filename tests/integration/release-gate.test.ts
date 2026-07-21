import { describe, expect, it } from "vitest";

describe("release gate evidence report", () => {
  it("marks every unverified required check as a blocker", async () => {
    const releaseGate = await import("../../scripts/qa/release-gate.mjs");
    const report = releaseGate.buildReleaseGateReport({
      generatedAt: "2026-07-21T07:00:00.000Z",
      checks: [],
    });

    expect(report.overallStatus).toBe("FAIL — BLOCKER");
    expect(report.summary).toEqual({
      total: releaseGate.EXPECTED_RELEASE_CHECKS.length,
      passed: 0,
      blockers: releaseGate.EXPECTED_RELEASE_CHECKS.length,
      acceptedRisks: 0,
    });
    expect(
      report.checks.every(
        (check: { status: string; evidence: string[] }) =>
          check.status === "FAIL — BLOCKER" && check.evidence.length === 0,
      ),
    ).toBe(true);
  });

  it("downgrades an evidence-free PASS claim to a blocker", async () => {
    const releaseGate = await import("../../scripts/qa/release-gate.mjs");
    const report = releaseGate.buildReleaseGateReport({
      generatedAt: "2026-07-21T07:00:00.000Z",
      checks: [
        {
          id: "safety-policy-tests",
          status: "PASS",
          evidence: [],
        },
      ],
    });

    expect(
      report.checks.find(
        (check: { id: string }) => check.id === "safety-policy-tests",
      ),
    ).toMatchObject({
      status: "FAIL — BLOCKER",
      detail: "PASS was claimed without verification evidence.",
      evidence: [],
    });
  });

  it("requires owner, rationale, and fallback for an accepted deadline risk", async () => {
    const releaseGate = await import("../../scripts/qa/release-gate.mjs");
    const report = releaseGate.buildReleaseGateReport({
      generatedAt: "2026-07-21T07:00:00.000Z",
      checks: [
        {
          id: "visual-qa",
          status: "ACCEPTED DEADLINE RISK",
          owner: "release-owner",
          rationale: "Only two screenshot rounds completed.",
          evidence: ["docs/VISUAL_QA.md"],
        },
      ],
    });

    expect(
      report.checks.find((check: { id: string }) => check.id === "visual-qa"),
    ).toMatchObject({
      status: "FAIL — BLOCKER",
      detail: "Accepted risk is missing owner, rationale, or fallback.",
    });
  });

  it("emits machine-readable JSON and Markdown from explicit evidence", async () => {
    const releaseGate = await import("../../scripts/qa/release-gate.mjs");
    const checks = releaseGate.EXPECTED_RELEASE_CHECKS.map(
      (definition: { id: string }) => ({
        id: definition.id,
        status: "PASS",
        evidence: [`verified:${definition.id}`],
        detail: "Verified by the release owner.",
      }),
    );
    const report = releaseGate.buildReleaseGateReport({
      generatedAt: "2026-07-21T07:00:00.000Z",
      checks,
    });
    const json = releaseGate.renderReleaseGateJson(report);
    const markdown = releaseGate.renderReleaseGateMarkdown(report);

    expect(JSON.parse(json)).toEqual(report);
    expect(report.overallStatus).toBe("PASS");
    expect(markdown).toContain("# GhostWell Release Gate Report");
    expect(markdown).toContain("Overall status: **PASS**");
    expect(markdown).toContain("`verified:safety-policy-tests`");
    expect(markdown).not.toContain("undefined");
  });

  it("rejects duplicate or unknown check IDs instead of silently reporting them", async () => {
    const releaseGate = await import("../../scripts/qa/release-gate.mjs");

    expect(() =>
      releaseGate.buildReleaseGateReport({
        generatedAt: "2026-07-21T07:00:00.000Z",
        checks: [
          {
            id: "safety-policy-tests",
            status: "PASS",
            evidence: ["first"],
          },
          {
            id: "safety-policy-tests",
            status: "PASS",
            evidence: ["second"],
          },
        ],
      }),
    ).toThrow(/Duplicate release check/);

    expect(() =>
      releaseGate.buildReleaseGateReport({
        generatedAt: "2026-07-21T07:00:00.000Z",
        checks: [
          {
            id: "imaginary-check",
            status: "PASS",
            evidence: ["invented"],
          },
        ],
      }),
    ).toThrow(/Unknown release check/);
  });
});
