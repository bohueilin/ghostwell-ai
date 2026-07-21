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
});
