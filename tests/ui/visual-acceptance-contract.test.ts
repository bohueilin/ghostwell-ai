import { createHash } from "node:crypto";
import { access, readFile, stat } from "node:fs/promises";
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

const LOCKED_SOURCE_SHA =
  "f12485bba26a98ebf34c92970aac4bbe285838dd7d52c23f1d62f18e4e42f738";

const lockedDerivatives = [
  {
    file: "ghostwell-cinematic-hero-wide-v1.avif",
    sha: "9ff34de73aeb1f531ad09f36e4f80d67f3887bbd061006475106abc6f9174fdc",
    width: 1600,
    height: 900,
    maxBytes: 500_000,
  },
  {
    file: "ghostwell-cinematic-hero-wide-v1.webp",
    sha: "dff0f15fb17ce0a7251d9632c1346cab59f0624d50b3b79bbf62ee9916294463",
    width: 1600,
    height: 900,
    maxBytes: 800_000,
  },
  {
    file: "ghostwell-cinematic-hero-mobile-v1.avif",
    sha: "9abf62cc4b44bfba13fbf1b4025721a57e560d69f0841540a91848d1c0bcabbf",
    width: 1200,
    height: 900,
    maxBytes: 450_000,
  },
  {
    file: "ghostwell-cinematic-hero-mobile-v1.webp",
    sha: "5cc23eba4a654958008ba1d6e4ebdc4028921c1d891ed9cb97001a385c16e2f2",
    width: 1200,
    height: 900,
    maxBytes: 700_000,
  },
] as const;

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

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

  it("locks and decodes the owner source and PNG fallback", async () => {
    for (const file of [
      path.join(root, "visuals", "ghostwell-cinematic-hero-v1.png"),
      path.join(
        root,
        "public",
        "visuals",
        "ghostwell-cinematic-hero-fallback-v1.png",
      ),
    ]) {
      const bytes = await readFile(file);
      expect(sha256(bytes)).toBe(LOCKED_SOURCE_SHA);

      const decoded = await sharp(bytes)
        .raw()
        .toBuffer({ resolveWithObject: true });
      expect(decoded.info.width).toBe(1672);
      expect(decoded.info.height).toBe(941);
      expect(decoded.info.channels).toBe(3);
      expect(decoded.data.byteLength).toBe(1672 * 941 * 3);
    }
  });

  it("locks derivative bytes, dimensions, and budgets in assets and generator", async () => {
    const generator = await readSource(
      "scripts",
      "assets",
      "build-judge-hero.mjs",
    );

    for (const contract of lockedDerivatives) {
      const file = path.join(root, "public", "visuals", contract.file);
      const bytes = await readFile(file);
      const metadata = await sharp(bytes).metadata();

      expect(sha256(bytes)).toBe(contract.sha);
      expect(metadata.width).toBe(contract.width);
      expect(metadata.height).toBe(contract.height);
      expect((await stat(file)).size).toBeLessThanOrEqual(contract.maxBytes);
      expect(generator).toContain(contract.sha);
    }
  });

  it("keeps the complete focal ring inside the locked wide and mobile crops", async () => {
    const generator = await readSource(
      "scripts",
      "assets",
      "build-judge-hero.mjs",
    );
    const focalRing = { left: 800, top: 330, right: 1276, bottom: 706 };
    const crops = [
      { name: "wide", left: 0, top: 0, width: 1672, height: 941 },
      { name: "mobile", left: 330, top: 0, width: 1255, height: 941 },
    ] as const;

    expect(generator).toContain("FOCAL_RING_BOUNDS");
    expect(generator).toContain("MOBILE_CROP");
    for (const crop of crops) {
      expect(focalRing.left).toBeGreaterThanOrEqual(crop.left);
      expect(focalRing.top).toBeGreaterThanOrEqual(crop.top);
      expect(focalRing.right).toBeLessThanOrEqual(crop.left + crop.width);
      expect(focalRing.bottom).toBeLessThanOrEqual(crop.top + crop.height);

      const focalX =
        ((focalRing.left + focalRing.right) / 2 - crop.left) / crop.width;
      const focalY =
        ((focalRing.top + focalRing.bottom) / 2 - crop.top) / crop.height;
      expect(focalX * 100, crop.name).toBeCloseTo(
        crop.name === "wide" ? 62 : 56,
        0,
      );
      expect(focalY * 100, crop.name).toBeCloseTo(55, 0);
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

    const copyIndex = hero.indexOf('className="cinematic-hero__copy"');
    const mediaIndex = hero.indexOf('className="cinematic-hero__media"');
    expect(copyIndex).toBeGreaterThanOrEqual(0);
    expect(mediaIndex).toBeGreaterThanOrEqual(0);
    expect(copyIndex).toBeLessThan(mediaIndex);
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

  it("keeps the public presentation trace pending and independent from mission state", async () => {
    const [presentation, trace] = await Promise.all([
      readSource("components", "presentation", "PresentationController.tsx"),
      readSource("components", "investigation", "TraceLedger.tsx"),
    ]);

    expect(presentation).toContain("publicPreview");
    expect(presentation).toContain("NO APPROVAL RECORDED IN THIS TOUR");
    expect(presentation).not.toMatch(/<TraceLedger[^>]*approved(?:=|\s|\/)/);
    expect(presentation).not.toMatch(
      /missionId|authoritySource|approvalIdentity/,
    );
    expect(trace).toContain("AUTHORIZATION PENDING");
    expect(trace).toContain("POLICY TRACE COMPLETE");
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
