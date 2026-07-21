import { access, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";

const root = process.cwd();

const readSource = (...segments: string[]) =>
  readFile(path.join(root, ...segments), "utf8");

const heroOutputs = [
  "ghostwell-cinematic-hero-wide-v1.avif",
  "ghostwell-cinematic-hero-wide-v1.webp",
  "ghostwell-cinematic-hero-mobile-v1.avif",
  "ghostwell-cinematic-hero-mobile-v1.webp",
  "ghostwell-cinematic-hero-fallback-v1.png",
] as const;

describe("Round 1 visual acceptance contracts", () => {
  it("checks in every responsive cinematic hero output", async () => {
    const missing = (
      await Promise.all(
        heroOutputs.map(async (file) => {
          try {
            await access(path.join(root, "public", "visuals", file));
            return null;
          } catch {
            return file;
          }
        }),
      )
    ).filter((file): file is (typeof heroOutputs)[number] => file !== null);

    expect(missing).toEqual([]);
  });

  it("uses the locked wide and mobile dimensions for AVIF and WebP", async () => {
    const expectedDimensions = [
      ["ghostwell-cinematic-hero-wide-v1.avif", 1600, 900],
      ["ghostwell-cinematic-hero-wide-v1.webp", 1600, 900],
      ["ghostwell-cinematic-hero-mobile-v1.avif", 1200, 900],
      ["ghostwell-cinematic-hero-mobile-v1.webp", 1200, 900],
    ] as const;

    for (const [file, width, height] of expectedDimensions) {
      const metadata = await sharp(
        path.join(root, "public", "visuals", file),
      ).metadata();
      expect(metadata.width).toBe(width);
      expect(metadata.height).toBe(height);
    }
  });

  it("renders the responsive hero as a truthful conceptual picture without client state", async () => {
    const hero = await readSource(
      "components",
      "home",
      "CinematicHero.tsx",
    ).catch(() => "");

    expect(hero).toContain("<picture>");
    expect(hero).toContain("/visuals/ghostwell-cinematic-hero-wide-v1.avif");
    expect(hero).toContain("/visuals/ghostwell-cinematic-hero-wide-v1.webp");
    expect(hero).toContain("/visuals/ghostwell-cinematic-hero-mobile-v1.avif");
    expect(hero).toContain("/visuals/ghostwell-cinematic-hero-mobile-v1.webp");
    expect(hero).toContain("/visuals/ghostwell-cinematic-hero-fallback-v1.png");
    expect(hero).toContain(
      "Conceptual illustration transitioning from a historical map into an aerial landscape with a highlighted evidence-review ring; it is not site evidence.",
    );
    expect(hero).toContain('href="/present"');
    expect(hero).toContain('href="/case/gw-strong-candidate"');
    expect(hero).not.toContain('"use client"');
  });

  it("gives the initial recorded run the sole primary action and prevents next-stage precedence", async () => {
    const workspace = await readSource(
      "components",
      "investigation",
      "InvestigationWorkspace.tsx",
    );

    expect(workspace).toMatch(
      /className="control-primary"[\s\S]*?Run recorded investigation/,
    );
    expect(workspace).toMatch(
      /className="control-tertiary"[\s\S]*?disabled=\{[\s\S]*?!isRunning[\s\S]*?\}[\s\S]*?>[\s\S]*?Next stage/,
    );
    expect(workspace).toContain("Decision surfaces follow validated evidence");
  });

  it("states the queued specialist condition without dimming the role contract", async () => {
    const rail = await readSource(
      "components",
      "investigation",
      "AgentRail.tsx",
    );

    expect(rail).toContain("QUEUED — RUN NOT STARTED");
  });

  it("uses the complete registration-mark asset in presentation mode", async () => {
    const presentation = await readSource(
      "components",
      "presentation",
      "PresentationController.tsx",
    );

    expect(presentation).toContain(
      "/visuals/ghostwell-registration-mark-light.svg",
    );
  });

  it("shows all seven bounded workstreams, including the independent visual critic", async () => {
    const [buildPage, worktreeMap, styles] = await Promise.all([
      readSource("app", "build-with-codex", "page.tsx"),
      readSource("public", "visuals", "codex-worktree-map-v3.svg"),
      readSource("app", "globals.css"),
    ]);

    expect(buildPage).toContain('["G", "Visual critic"');
    expect(buildPage).toContain("Seven bounded workstreams");
    expect(buildPage).not.toContain("Six bounded agents");
    expect(worktreeMap).toContain("Seven isolated worktrees");
    expect(worktreeMap).toContain("AGENT G");
    expect(styles).toMatch(
      /\.worktree-ledger\s*\{[\s\S]*?grid-template-columns:\s*repeat\(7, 1fr\)/,
    );
  });
});
