import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

const routes = [
  ["/", "app/page.tsx"],
  ["/investigate", "app/investigate/page.tsx"],
  ["/case/[id]", "app/case/[id]/page.tsx"],
  ["/method", "app/method/page.tsx"],
  ["/impact", "app/impact/page.tsx"],
  ["/build-with-codex", "app/build-with-codex/page.tsx"],
  ["/present", "app/present/page.tsx"],
] as const;

describe("GhostWell App Router contract", () => {
  for (const [route, relativeFile] of routes) {
    it(`implements ${route}`, async () => {
      const routeFile = path.join(root, relativeFile);
      await expect(access(routeFile)).resolves.toBeUndefined();
      const source = await readFile(routeFile, "utf8");
      expect(source).toMatch(/export default (?:async )?function/);
    });
  }

  it("implements deterministic presentation controls without capturing editable targets", async () => {
    const controller = await readFile(
      path.join(root, "components/presentation/PresentationController.tsx"),
      "utf8",
    );

    expect(controller).toContain('"use client"');
    expect(controller).toMatch(/keydown/);
    expect(controller).toMatch(/event\.code === "Space"/);
    expect(controller).toMatch(/isInteractiveTarget/);
    expect(controller).toMatch(/ArrowLeft/);
    expect(controller).toMatch(/ArrowRight/);
    expect(controller).toMatch(/case "r"/);
    expect(controller).toMatch(/case "n"/);
    expect(controller).toMatch(/case "f"/);
    expect(controller).toMatch(/case "d"/);
    expect(controller).toMatch(/restart/i);
  });

  it("resolves authorized mission state on the server instead of accepting a boolean prop", async () => {
    const [page, dossier, types] = await Promise.all([
      readFile(path.join(root, "app/case/[id]/page.tsx"), "utf8"),
      readFile(path.join(root, "components/case/CaseDossier.tsx"), "utf8"),
      readFile(path.join(root, "components/case/types.ts"), "utf8"),
    ]);

    expect(types).toContain("export type AuthorizedMissionView");
    expect(types).toContain(
      'readonly disposition: "FIELD_VERIFICATION_RECOMMENDED"',
    );
    expect(types).toContain(
      'readonly authoritySource: "recorded_demo" | "authenticated_reviewer"',
    );
    expect(page).toContain(
      "readAuthorizedMission({ runId, missionId, caseId: id })",
    );
    expect(page).toContain("authorizedMission={authorizedMission}");
    expect(dossier).toContain(
      "readonly authorizedMission: AuthorizedMissionView | null",
    );
    expect(`${page}\n${dossier}`).not.toMatch(/missionAuthorized/);
  });
});
